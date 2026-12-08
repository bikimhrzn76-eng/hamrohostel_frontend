import axios from "axios";

export class ApiError extends Error {
  constructor(message, status, fields = {}) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

const http = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? "/api/v1", withCredentials: true });

// The access token lives in memory only. The refresh token is an HttpOnly cookie.
let accessToken = null;
export const setAccessToken = (token) => { accessToken = token; };

http.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

let inflight = null;
/** Exchange the refresh cookie for a new access token. Concurrent calls share one request. */
export function refresh() {
  inflight ??= http.post("/auth/refresh/")
    .then((res) => { accessToken = res.data.access; return true; })
    .catch(() => { accessToken = null; return false; })
    .finally(() => { inflight = null; });
  return inflight;
}

http.interceptors.response.use(null, async (error) => {
  const { config, response } = error;
  if (response?.status === 401 && config && !config._retried && !config.url.startsWith("/auth/")) {
    config._retried = true;
    if (await refresh()) return http(config);
  }
  return Promise.reject(error);
});

function toApiError(error) {
  const fallback = "Something went wrong. Try again.";
  const code = error.response?.status;
  if (code === 502 || code === 503 || code === 504) return new ApiError("The server is waking up. Wait about a minute, then try again.", code);
  if (!error.response) return new ApiError("Can’t reach the server. Check your connection and try again.", 0);
  const { data, status } = error.response;
  if (!data || typeof data !== "object") return new ApiError(fallback, status);
  const { detail, ...rest } = data;
  const fields = {};
  for (const [key, value] of Object.entries(rest)) fields[key] = Array.isArray(value) ? String(value[0]) : String(value);
  const message = typeof detail === "string" ? detail : Object.keys(fields).length ? "Check the highlighted fields." : fallback;
  return new ApiError(message, status, fields);
}

const call = async (promise) => {
  try { return (await promise).data; } catch (error) { throw toApiError(error); }
};
export const api = {
  get: (path) => call(http.get(path)),
  post: (path, data) => call(http.post(path, data)),
  put: (path, data) => call(http.put(path, data)),
  patch: (path, data) => call(http.patch(path, data)),
  del: (path) => call(http.delete(path)),
};

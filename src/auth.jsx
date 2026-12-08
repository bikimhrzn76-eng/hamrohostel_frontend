import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, refresh, setAccessToken } from "./lib/api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Restore the session on page load from the refresh cookie.
  useEffect(() => {
    (async () => {
      if (await refresh()) setUser(await api.get("/auth/me/").catch(() => null));
      setReady(true);
    })();
  }, []);

  const value = useMemo(() => {
    const start = (session) => { setAccessToken(session.access); setUser(session.user); };
    return {
      user,
      ready,
      login: async (identifier, password, remember = false) =>
        start(await api.post("/auth/login/", { identifier, password, remember })),
      register: async (input) => start(await api.post("/auth/register/", input)),
      logout: async () => {
        await api.post("/auth/logout/").catch(() => {});
        setAccessToken(null);
        setUser(null);
      },
    };
  }, [user, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

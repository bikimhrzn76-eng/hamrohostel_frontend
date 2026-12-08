import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";

/** Loads `path` (skips when null). Returns { data, loading, error, reload }. */
export function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: Boolean(path), error: "" });
  const load = useCallback(() => {
    if (!path) {
      setState({ data: null, loading: false, error: "" });
      return undefined;
    }
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: "" }));
    api.get(path)
      .then((data) => alive && setState({ data, loading: false, error: "" }))
      .catch((e) => alive && setState({ data: null, loading: false, error: e.message }));
    return () => { alive = false; };
  }, [path]);
  useEffect(() => load(), [load]);
  return { ...state, reload: load };
}

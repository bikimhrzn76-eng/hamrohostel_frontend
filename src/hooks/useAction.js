import { useToast } from "../components/ui/Toast";

/** run(fn, successMessage): runs an API action and reports the result in a toast. */
export function useAction() {
  const toast = useToast();
  return async (fn, ok) => {
    try {
      await fn();
      if (ok) toast.success(ok);
      return true;
    } catch (e) {
      toast.error(e.message);
      return false;
    }
  };
}

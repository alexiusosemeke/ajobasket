import { useCallback, useState } from "react";
import { authErrorMessage } from "../services/authService.js";

export function useAuthAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = useCallback(async (action) => {
    setBusy(true);
    setError("");

    try {
      return await action();
    } catch (requestError) {
      setError(authErrorMessage(requestError));
      return null;
    } finally {
      setBusy(false);
    }
  }, []);

  return { busy, error, setError, run };
}

import { useCallback, useState } from "react";
import { authErrorMessage } from "../services/authService.js";
import { useAuthToast } from "./useAuthToast.js";

export function useAuthAction({ toastErrors = false } = {}) {
  const { showToast } = useAuthToast();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = useCallback(async (action) => {
    setBusy(true);
    setError("");

    try {
      return await action();
    } catch (requestError) {
      const message = authErrorMessage(requestError);
      setError(message);
      if (toastErrors) showToast({ title: "Something went wrong", description: message, tone: "error" });
      return null;
    } finally {
      setBusy(false);
    }
  }, [setError, showToast, toastErrors]);

  return { busy, error, setError, run };
}

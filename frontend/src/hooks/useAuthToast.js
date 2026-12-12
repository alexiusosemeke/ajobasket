import { useContext } from "react";
import { AuthToastContext } from "../contexts/authToastContext.js";

export function useAuthToast() {
  const context = useContext(AuthToastContext);
  if (!context) throw new Error("useAuthToast must be used within AuthToastProvider.");
  return context;
}

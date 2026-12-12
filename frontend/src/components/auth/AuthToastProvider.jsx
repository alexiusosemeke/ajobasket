import { useCallback, useMemo, useState } from "react";
import { AuthToastContext } from "../../contexts/authToastContext.js";
import { SwipeToast } from "./SwipeToast.jsx";

export function AuthToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const showToast = useCallback((message) => {
    setToast({ ...message, id: Date.now() + Math.random() });
  }, []);
  const closeToast = useCallback(() => setToast(null), []);
  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <AuthToastContext.Provider value={value}>
      {children}
      {toast && <div className="auth-toast-viewport"><SwipeToast key={toast.id} toast={toast} onClose={closeToast} /></div>}
    </AuthToastContext.Provider>
  );
}

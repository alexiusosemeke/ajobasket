import { useState, useCallback, useMemo } from "react";

import { createPortal } from "react-dom";
// import { SwipeToast } from "../components/common/SwipeToast";

import { AuthToastContext } from "./authToastContext";
import { SwipeToast } from "../components/auth/SwipeToast";

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback(
    ({ title, description, tone = "success", duration = 4200 }) => {
      setToast({
        id: crypto.randomUUID(),
        title,
        description,
        tone,
        duration,
      });
    },
    [],
  );

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  const success = useCallback(
    (title, description, duration = 4200) => {
      showToast({
        title,
        description,
        tone: "success",
        duration,
      });
    },
    [showToast],
  );

  const error = useCallback(
    (title, description, duration = 6000) => {
      showToast({
        title,
        description,
        tone: "error",
        duration,
      });
    },
    [showToast],
  );

  const value = useMemo(
    () => ({
      showToast,
      success,
      error,
      closeToast,
    }),
    [showToast, success, error, closeToast],
  );

  return (
    <AuthToastContext.Provider value={value}>
      {children}

      {toast &&
        createPortal(
          <div className="pointer-events-none fixed inset-x-0 top-5 z-[9999] flex justify-center px-4">
            <div className="pointer-events-auto w-full max-w-md">
              <SwipeToast key={toast.id} toast={toast} onClose={closeToast} />
            </div>
          </div>,
          document.body,
        )}
    </AuthToastContext.Provider>
  );
}

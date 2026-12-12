import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { AuthToastProvider } from "./auth/AuthToastProvider.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { router } from "../routes/AppRoutes.jsx";

export function SiteStartup() {
  const { loading } = useAuth();

  useEffect(() => {
    let active = true;
    let authTimeout;
    let resourceTimeout;
    const startedAt = Number(document.documentElement.dataset.loaderStartedAt);
    const minimumDuration = new Promise((resolve) => {
      window.setTimeout(resolve, Math.max(0, 850 - (Date.now() - startedAt)));
    });
    const pageResources = new Promise((resolve) => {
      if (document.readyState === "complete") {
        resolve();
        return;
      }
      window.addEventListener("load", resolve, { once: true });
      resourceTimeout = window.setTimeout(resolve, 5000);
    });
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const authReady = loading
      ? new Promise((resolve) => {
          authTimeout = window.setTimeout(resolve, 5000);
        })
      : Promise.resolve();

    Promise.all([minimumDuration, Promise.race([pageResources, new Promise((resolve) => window.setTimeout(resolve, 5000))]), Promise.race([fonts, new Promise((resolve) => window.setTimeout(resolve, 5000))]), authReady]).then(() => {
      if (!active) return;
      const loader = document.getElementById("site-preloader");
      if (!loader) return;
      loader.classList.add("is-hidden");
      window.setTimeout(() => loader.remove(), 420);
    });

    return () => {
      active = false;
      window.clearTimeout(authTimeout);
      window.clearTimeout(resourceTimeout);
    };
  }, [loading]);

  return (
    <AuthToastProvider>
      <RouterProvider router={router} />
    </AuthToastProvider>
  );
}

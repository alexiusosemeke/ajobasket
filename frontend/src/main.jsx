import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./ledger.css";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { SiteStartup } from "./components/SiteStartup.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ToastProvider from "./contexts/ToastProvider";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>
          <SiteStartup />
        </AuthProvider>
      </ToastProvider>
    </QueryClientProvider>
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./ledger.css";
import "./components/dashboard/dashboard.css";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { SiteStartup } from "./components/SiteStartup.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <SiteStartup />
    </AuthProvider>
  </StrictMode>,
);

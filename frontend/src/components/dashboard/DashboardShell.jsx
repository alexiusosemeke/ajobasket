import { useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import {
  isRouteErrorResponse,
  Outlet,
  useLoaderData,
  useLocation,
  useNavigate,
  useRouteError,
} from "react-router-dom";
import { authErrorMessage, authService } from "../../services/authService.js";
import { DashboardHeader, DashboardSidebar } from "./DashboardNavigation.jsx";
import { DashboardButton, DashboardCard } from "./DashboardPrimitives.jsx";

const navigationSections = [
  {
    label: "Your household",
    items: [
      { to: "/account", label: "Overview", icon: "dashboard", end: true },
      { to: "/account/plans", label: "My Food Plans", icon: "package" },
      { to: "/account/packages", label: "Explore Packages", icon: "basket" },
      { to: "/account/contributions", label: "Contributions", icon: "receipt" },
      { to: "/account/fulfilment", label: "Fulfilment", icon: "truck" },
    ],
  },
  {
    label: "Account",
    items: [
      { to: "/account/notifications", label: "Notifications", icon: "bell" },
      { to: "/account/profile", label: "Profile & Settings", icon: "user" },
      { to: "/account/help", label: "Help Centre", icon: "question" },
    ],
  },
];

export function CustomerDashboardLayout() {
  const { user } = useLoaderData();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleSignOut() {
    setLogoutError("");
    setSigningOut(true);
    try {
      await authService.signOut();
      navigate("/auth/login", { replace: true });
    } catch (error) {
      setLogoutError(authErrorMessage(error));
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen w-full bg-dashboard-cream font-dashboard-sans text-[15px] leading-relaxed text-dashboard-forest">
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-dashboard-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
          href="#dashboard-main"
        >
          Skip to content
        </a>

        <DashboardSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
          sections={navigationSections}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <DashboardHeader
            logoutError={logoutError}
            onSignOut={handleSignOut}
            sections={navigationSections}
            signingOut={signingOut}
            user={user}
          />

          <main className="flex-1" id="dashboard-main">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="w-full px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              key={pathname}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            >
              <Outlet context={{ user }} />
            </motion.div>
          </main>

          <footer className="w-full px-4 pb-8 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e3e1d4] pt-5 text-sm text-[#6b746a]">
              <p>AjoBasket: plan ahead, contribute over time, receive with ease.</p>
              <span className="text-xs">Plan. Contribute. Receive.</span>
            </div>
          </footer>
        </div>
      </div>
    </MotionConfig>
  );
}

export function DashboardRouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} — ${error.statusText || "This dashboard page could not be loaded."}`
    : "We couldn’t load your dashboard. Please try again.";

  return (
    <div className="min-h-screen bg-dashboard-cream font-dashboard-sans text-dashboard-forest">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <DashboardCard title="We couldn’t open your dashboard">
          <p className="text-sm text-dashboard-copy">{message}</p>
          <DashboardButton className="mt-4" to="/">
            Return to AjoBasket
          </DashboardButton>
        </DashboardCard>
      </div>
    </div>
  );
}

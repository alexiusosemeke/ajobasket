import { createBrowserRouter } from "react-router-dom";
import { SiteLayout, RouteErrorPage } from "../components/SiteLayout.jsx";
import { getFaqItems, getPackageCatalogue } from "../data/marketingContent.js";
import { AboutPage } from "../pages/AboutPage.jsx";
import { FaqPage } from "../pages/FaqPage.jsx";
import { HomePage } from "../pages/HomePage.jsx";
import { HowItWorksPage } from "../pages/HowItWorksPage.jsx";
import { NotFoundPage } from "../pages/NotFoundPage.jsx";
import { PackagesPage } from "../pages/PackagesPage.jsx";
import {
  CustomerDashboardLayout,
  DashboardOverviewPage,
  DashboardProfilePage,
  DashboardRouteError,
  DashboardSectionPage,
} from "../components/dashboard/DashboardShell.jsx";
import { requireCustomerSession } from "./dashboardLoader.js";
import { LoginPage } from "../pages/auth/LoginPage.jsx";
import { PasswordResetPage } from "../pages/auth/PasswordResetPage.jsx";
import { PasswordResetRequestPage } from "../pages/auth/PasswordResetRequestPage.jsx";
import { SignupPage } from "../pages/auth/SignupPage.jsx";
import { VerifyEmailPage } from "../pages/auth/VerifyEmailPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "how-it-works", element: <HowItWorksPage /> },
      {
        path: "packages",
        loader: getPackageCatalogue,
        element: <PackagesPage />,
      },
      { path: "about", element: <AboutPage /> },
      { path: "faq", loader: getFaqItems, element: <FaqPage /> },
      { path: "auth/login", element: <LoginPage /> },
      { path: "auth/signup", element: <SignupPage /> },
      { path: "auth/verify-email/:key", element: <VerifyEmailPage /> },
      { path: "auth/password/reset", element: <PasswordResetRequestPage /> },
      { path: "auth/password/reset/:key", element: <PasswordResetPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    path: "/account",
    loader: requireCustomerSession,
    element: <CustomerDashboardLayout />,
    errorElement: <DashboardRouteError />,
    children: [
      {
        index: true,
        element: <DashboardOverviewPage />,
        handle: { dashboardTitle: "Overview" },
      },
      {
        path: "plans",
        element: (
          <DashboardSectionPage
            description="Review the food packages your household has chosen."
            icon="package"
            title="My Food Plans"
          />
        ),
        handle: { dashboardTitle: "My Food Plans" },
      },
      {
        path: "contributions",
        element: (
          <DashboardSectionPage
            description="Keep track of contributions made towards your food plans."
            icon="receipt"
            title="Contributions"
          />
        ),
        handle: { dashboardTitle: "Contributions" },
      },
      {
        path: "fulfilment",
        element: (
          <DashboardSectionPage
            description="Follow delivery and collection updates for your provisions."
            icon="truck"
            title="Fulfilment"
          />
        ),
        handle: { dashboardTitle: "Fulfilment" },
      },
      {
        path: "notifications",
        element: (
          <DashboardSectionPage
            description="Important updates about your account and food plans will appear here."
            icon="bell"
            title="Notifications"
          />
        ),
        handle: { dashboardTitle: "Notifications" },
      },
      {
        path: "profile",
        element: <DashboardProfilePage />,
        handle: { dashboardTitle: "Profile & Settings" },
      },
    ],
  },
]);

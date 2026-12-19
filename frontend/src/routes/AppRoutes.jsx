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
  DashboardRouteError,
} from "../components/dashboard/DashboardShell.jsx";
import {
  MyFoodPlansPage,
  FoodPlanDetailsPage,
} from "../pages/dashboard/MyFoodPlansPage.jsx";
import { ExplorePackagesPage } from "../pages/dashboard/ExplorePackagesPage.jsx";
import {
  ContributionsPage,
  ContributionDetailsPage,
} from "../pages/dashboard/ContributionsPage.jsx";
import { FulfilmentPage } from "../pages/dashboard/FulfilmentPage.jsx";
import { ProfileSettingsPage } from "../pages/dashboard/ProfileSettingsPage.jsx";
import { NotificationsPage } from "../pages/dashboard/NotificationsPage.jsx";
import { HelpCentrePage } from "../pages/dashboard/HelpCentrePage.jsx";
import { requireCustomerSession } from "./dashboardLoader.js";
import { LoginPage } from "../pages/auth/LoginPage.jsx";
import { PasswordResetPage } from "../pages/auth/PasswordResetPage.jsx";
import { PasswordResetRequestPage } from "../pages/auth/PasswordResetRequestPage.jsx";
import { SignupPage } from "../pages/auth/SignupPage.jsx";
import { VerifyEmailPage } from "../pages/auth/VerifyEmailPage.jsx";
import { DashboardPage } from "../pages/dashboard/DashboardPage.jsx";
import PackageDetailPage from "../pages/dashboard/PackageDetailPage.jsx";
import PackageEnrollPage from "../pages/dashboard/PackageEnrollPage.jsx";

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
      { path: "auth/verify-email", element: <VerifyEmailPage /> },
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
        element: <DashboardPage />,
        handle: { dashboardTitle: "Overview" },
      },
      {
        path: "plans",
        element: <MyFoodPlansPage />,
        handle: { dashboardTitle: "My Food Plans" },
      },
      {
        path: "plans/:planId",
        element: <FoodPlanDetailsPage />,
        handle: { dashboardTitle: "Food Plan Details" },
      },
      {
        path: "packages",
        element: <ExplorePackagesPage />,
        handle: { dashboardTitle: "Explore Packages" },
      },
      {
        path: "packages/:packageId",
        element: <PackageDetailPage />,
        handle: { dashboardTitle: "Package Details" },
      },
      {
        path: "packages/:packageId/enroll/:cycleId",
        element: <PackageEnrollPage />,
        handle: { dashboardTitle: "Book your Slot" },
      },
      {
        path: "contributions",
        element: <ContributionsPage />,
        handle: { dashboardTitle: "Contributions" },
      },
      {
        path: "contributions/:contributionId",
        element: <ContributionDetailsPage />,
        handle: { dashboardTitle: "Contribution Details" },
      },
      {
        path: "fulfilment",
        element: <FulfilmentPage />,
        handle: { dashboardTitle: "Fulfilment" },
      },
      {
        path: "notifications",
        element: <NotificationsPage />,
        handle: { dashboardTitle: "Notifications" },
      },
      {
        path: "profile",
        element: <ProfileSettingsPage />,
        handle: { dashboardTitle: "Profile & Settings" },
      },
      {
        path: "help",
        element: <HelpCentrePage />,
        handle: { dashboardTitle: "Help Centre" },
      },
    ],
  },
]);

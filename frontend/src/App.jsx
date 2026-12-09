import { createBrowserRouter } from "react-router-dom";
import { SiteLayout, RouteErrorPage } from "./components/SiteLayout.jsx";
import {
  AboutPage,
  FaqPage,
  HomePage,
  HowItWorksPage,
  NotFoundPage,
  PackagesPage,
} from "./pages/MarketingPages.jsx";
import { getFaqItems, getPackageCatalogue } from "./data/marketingContent.js";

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
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

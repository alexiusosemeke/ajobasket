import { createBrowserRouter } from "react-router-dom";
import { SiteLayout, RouteErrorPage } from "./components/SiteLayout.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { FaqPage } from "./pages/FaqPage.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { HowItWorksPage } from "./pages/HowItWorksPage.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";
import { PackagesPage } from "./pages/PackagesPage.jsx";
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

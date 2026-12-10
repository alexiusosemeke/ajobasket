import { useEffect, useState } from "react";
import {
  isRouteErrorResponse,
  Link,
  NavLink,
  Outlet,
  useLocation,
  useRouteError,
} from "react-router-dom";
import { BrandMark, Icon } from "./Icon.jsx";
import { authService } from "../services/authService.js";

const navigation = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/packages", label: "Food packages" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQs" },
];

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let active = true;
    authService
      .getCurrentUser()
      .then((user) => {
        if (active) {
          setHasSession(Boolean(user));
        }
      })
      .catch(() => {
        if (active) {
          setHasSession(false);
        }
      });

    return () => {
      active = false;
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const targets = document.querySelectorAll(
      ".ledger-steps [data-scroll-reveal]",
    );
    if (!targets.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.12 },
    );

    document.documentElement.classList.add("has-scroll-reveal");
    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
    };
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="ledger-header">
        <div className="site-container ledger-header-inner">
          <Link className="ledger-brand" to="/" aria-label="AjoBasket home">
            <BrandMark />
            <span>
              Ajo<span>Basket</span>
            </span>
          </Link>

          <button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="ledger-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <Icon name={menuOpen ? "close" : "menu"} size={22} />
          </button>

          <nav
            aria-label="Main navigation"
            className={`ledger-navigation${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  `ledger-navigation-link${isActive ? " is-active" : ""}`
                }
                onClick={() => setMenuOpen(false)}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              className={({ isActive }) =>
                `ledger-navigation-link${isActive ? " is-active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
              to={hasSession ? "/account" : "/auth/login"}
            >
              {hasSession ? "Your account" : "Sign in"}
            </NavLink>
            <Link
              className="ledger-button ledger-header-cta"
              onClick={() => setMenuOpen(false)}
              to={hasSession ? "/packages" : "/auth/signup"}
            >
              {hasSession ? "Explore food packages" : "Create account"}
              <Icon name="arrow" size={16} />
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="ledger-footer">
        <div className="site-container ledger-footer-main">
          <div className="ledger-footer-brand">
            <Link className="ledger-brand" to="/" aria-label="AjoBasket home">
              <BrandMark />
              <span>
                Ajo<span>Basket</span>
              </span>
            </Link>
            <p>
              A clearer way to plan for essential food provisions.
            </p>
          </div>
          <div className="ledger-footer-links">
            <h2>Explore</h2>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/packages">Food packages</Link>
            <Link to="/about">About AjoBasket</Link>
            <Link to="/faq">Frequently asked questions</Link>
            <Link to="/#mobile-app">Mobile app</Link>
          </div>
          <div className="ledger-footer-note">
            <h2>Made for everyday planning</h2>
            <p>
              Package contents, prices, contribution schedules, and service
              areas will be shared when confirmed.
            </p>
          </div>
        </div>
        <div className="site-container ledger-footer-bottom">
          <span>© {new Date().getFullYear()} AjoBasket</span>
          <span>Plan for provisions. Contribute over time.</span>
        </div>
      </footer>
    </>
  );
}

export function RouteErrorPage() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} — ${error.statusText || "This page could not be loaded."}`
    : "Something went wrong while loading this page.";

  return (
    <section className="ledger-message site-container">
      <Icon name="question" size={32} />
      <h1>We couldn't open this page.</h1>
      <p>{message}</p>
      <Link className="ledger-button" to="/">
        Back to AjoBasket
        <Icon name="arrow" size={18} />
      </Link>
    </section>
  );
}

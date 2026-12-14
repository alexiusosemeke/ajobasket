import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { displayName, initials } from "../../utils/functions.js";
import { BrandMark, Icon } from "../Icon.jsx";

const EASE_OUT = [0.23, 1, 0.32, 1];

function mobileNavLinkClasses(isActive) {
  return [
    "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest",
    isActive
      ? "bg-dashboard-positive-soft font-semibold text-dashboard-forest"
      : "text-dashboard-copy hover:bg-dashboard-surface-muted hover:text-dashboard-forest",
  ].join(" ");
}

function DashboardProfileMenu({ user, onSignOut, signingOut, error }) {
  const [openPath, setOpenPath] = useState(null);
  const containerRef = useRef(null);
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const open = openPath === pathname;
  const name = displayName(user);

  useEffect(() => {
    if (!open) return undefined;

    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpenPath(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Profile options for ${name}`}
        className={[
          "flex min-h-11 items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest",
          open
            ? "bg-dashboard-surface-muted text-dashboard-forest"
            : "text-dashboard-forest hover:bg-dashboard-surface-muted",
        ].join(" ")}
        onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
        type="button"
      >
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#c8d3c1] bg-dashboard-positive-soft text-xs font-bold text-dashboard-forest"
        >
          {initials(name)}
        </span>
        <span className="hidden max-w-36 truncate text-sm font-semibold sm:inline">
          {name}
        </span>
        <Icon
          className={`hidden text-dashboard-copy transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] sm:block ${open ? "rotate-180" : ""}`}
          name="chevron-down"
          size={16}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            aria-label="Account menu"
            className="absolute right-0 top-full z-40 mt-2 w-72 max-w-[calc(100vw-2rem)] origin-top-right rounded-xl border border-dashboard-line bg-dashboard-surface p-2 shadow-dashboard-raised"
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -4 }}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -4 }}
            role="menu"
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            <div className="border-b border-dashboard-line px-3 py-2.5">
              <p className="truncate text-sm font-semibold text-dashboard-forest">
                {name}
              </p>
              <p className="truncate text-xs text-dashboard-copy">{user.email}</p>
            </div>

            <div className="mt-1 space-y-0.5">
              <Link
                className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-dashboard-forest transition-colors duration-150 hover:bg-dashboard-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
                onClick={() => setOpenPath(null)}
                role="menuitem"
                to="/account/profile"
              >
                <Icon className="text-dashboard-sage" name="user" size={17} />
                Profile &amp; Settings
              </Link>
              <Link
                className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-dashboard-forest transition-colors duration-150 hover:bg-dashboard-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
                onClick={() => setOpenPath(null)}
                role="menuitem"
                to="/account/help"
              >
                <Icon className="text-dashboard-sage" name="question" size={17} />
                Help Centre
              </Link>
              <button
                className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-dashboard-alert transition-[transform,background-color] duration-150 hover:bg-dashboard-alert-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
                disabled={signingOut}
                onClick={onSignOut}
                role="menuitem"
                type="button"
              >
                <Icon name="close" size={17} />
                {signingOut ? "Signing out…" : "Sign out"}
              </button>
            </div>

            {error && (
              <p className="mt-1 px-3 py-1.5 text-xs text-dashboard-alert" role="alert">
                {error}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DashboardSidebar({ sections, collapsed, onToggleCollapse }) {
  const reduceMotion = useReducedMotion();

  return (
    <aside
      aria-label="Customer dashboard navigation"
      className={[
        "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-dashboard-line bg-dashboard-cream transition-[width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] lg:flex",
        collapsed ? "w-20 px-2.5 py-4" : "w-64 px-4 py-4",
      ].join(" ")}
    >
      <div
        className={[
          "flex h-10 items-center",
          collapsed ? "justify-center" : "justify-between gap-2",
        ].join(" ")}
      >
        <Link
          aria-label="AjoBasket dashboard"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-lg px-1 py-1 text-lg font-extrabold tracking-[-0.05em] text-dashboard-forest transition-transform duration-150 active:scale-[0.98] [--color-accent:var(--color-dashboard-harvest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
          to="/account"
        >
          <BrandMark />
          {!collapsed && (
            <span>
              Ajo<span className="text-dashboard-green">Basket</span>
            </span>
          )}
        </Link>

        {!collapsed && (
          <button
            aria-expanded={!collapsed}
            aria-label="Collapse sidebar"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-dashboard-line bg-dashboard-surface text-dashboard-copy transition-[transform,colors] duration-150 hover:border-dashboard-sage hover:text-dashboard-forest active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
            onClick={onToggleCollapse}
            title="Collapse sidebar"
            type="button"
          >
            <Icon name="chevron-left" size={17} />
          </button>
        )}
      </div>

      {collapsed && (
        <button
          aria-expanded={!collapsed}
          aria-label="Expand sidebar"
          className="mt-3 grid h-9 w-full place-items-center rounded-lg border border-dashboard-line bg-dashboard-surface text-dashboard-copy transition-[transform,colors] duration-150 hover:border-dashboard-sage hover:text-dashboard-forest active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
          onClick={onToggleCollapse}
          title="Expand sidebar"
          type="button"
        >
          <Icon name="chevron-right" size={17} />
        </button>
      )}

      <nav aria-label="Sidebar navigation" className="mt-7 flex-1 space-y-6 overflow-y-auto">
        {sections.map((section) => (
          <section key={section.label}>
            {!collapsed && (
              <h2 className="mb-2 px-3 text-[11px] font-bold tracking-[0.08em] text-dashboard-copy uppercase">
                {section.label}
              </h2>
            )}
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    className={({ isActive }) =>
                      [
                        "relative flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-150",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest",
                        collapsed ? "justify-center px-2" : "",
                        isActive
                          ? "font-semibold text-dashboard-forest"
                          : "font-medium text-dashboard-copy hover:bg-dashboard-surface-muted/80 hover:text-dashboard-forest",
                      ].join(" ")
                    }
                    end={item.end ?? item.to === "/account"}
                    title={collapsed ? item.label : undefined}
                    to={item.to}
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg bg-dashboard-positive-soft"
                            layoutId="dashboard-sidebar-active"
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 460, damping: 36 }
                            }
                          />
                        )}
                        {isActive && !collapsed && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-2 left-0 z-10 w-[3px] rounded-r-sm bg-dashboard-green"
                          />
                        )}
                        <Icon
                          className={`relative z-10 shrink-0 ${isActive ? "text-dashboard-green" : "text-dashboard-sage"}`}
                          name={item.icon}
                          size={18}
                        />
                        {!collapsed && (
                          <span className="relative z-10 truncate">{item.label}</span>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>

      {!collapsed && (
        <div className="mt-4 rounded-xl border border-dashboard-line bg-dashboard-surface p-3.5">
          <p className="text-xs font-semibold text-dashboard-forest">
            Household planning
          </p>
          <p className="mt-1 text-xs leading-relaxed text-dashboard-copy">
            Choose a package, contribute over time, and receive with ease.
          </p>
          <Link
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-dashboard-green hover:text-dashboard-forest hover:underline hover:underline-offset-4"
            to="/how-it-works"
          >
            How AjoBasket works
            <Icon name="arrow" size={13} />
          </Link>
        </div>
      )}
    </aside>
  );
}

export function DashboardHeader({
  sections,
  user,
  onSignOut,
  signingOut,
  logoutError,
}) {
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const headerRef = useRef(null);
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const mobileMenuOpen = mobileMenuPath === pathname;

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuPath(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMobileMenuPath(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className="sticky top-0 z-30 border-b border-dashboard-line bg-dashboard-cream/95 backdrop-blur-sm"
      ref={headerRef}
    >
      <div className="flex h-16 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          aria-label="AjoBasket dashboard"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1 text-lg font-extrabold tracking-[-0.05em] text-dashboard-forest transition-transform duration-150 active:scale-[0.98] [--color-accent:var(--color-dashboard-harvest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest lg:hidden"
          to="/account"
        >
          <BrandMark />
          <span>
            Ajo<span className="text-dashboard-green">Basket</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2.5 lg:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-dashboard-line bg-dashboard-surface px-3 py-1 text-xs font-medium text-dashboard-copy">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-dashboard-sage" />
            Customer Portal
          </span>
          <span className="text-xs text-dashboard-copy">
            No active cycle · Ready to choose a package
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            className="hidden min-h-9 items-center gap-1.5 rounded-lg border border-[#cbd2c6] bg-dashboard-surface px-3 py-1.5 text-xs font-semibold text-dashboard-forest transition-[transform,background-color,border-color] duration-150 hover:border-dashboard-sage hover:bg-dashboard-positive-soft active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest lg:inline-flex"
            to="/account/packages"
          >
            <Icon className="text-dashboard-green" name="basket" size={15} />
            Browse packages
          </Link>

          <NavLink
            aria-label="Notifications"
            className={({ isActive }) =>
              [
                "grid h-11 w-11 shrink-0 place-items-center rounded-lg transition-[transform,background-color,color] duration-150 active:scale-[0.95]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest",
                isActive
                  ? "bg-dashboard-positive-soft text-dashboard-forest"
                  : "text-dashboard-copy hover:bg-dashboard-surface-muted hover:text-dashboard-forest",
              ].join(" ")
            }
            title="Notifications"
            to="/account/notifications"
          >
            <Icon name="bell" size={19} />
          </NavLink>

          <DashboardProfileMenu
            error={logoutError}
            onSignOut={onSignOut}
            signingOut={signingOut}
            user={user}
          />

          <button
            aria-controls="dashboard-mobile-menu"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-dashboard-line bg-dashboard-surface text-dashboard-forest transition-[transform,background-color] duration-150 hover:bg-dashboard-surface-muted active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest lg:hidden"
            onClick={() =>
              setMobileMenuPath((prev) => (prev === pathname ? null : pathname))
            }
            type="button"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            animate={{ opacity: 1, y: 0 }}
            aria-label="Mobile dashboard navigation"
            className="max-h-[75vh] overflow-y-auto border-t border-dashboard-line bg-dashboard-cream px-4 py-3 sm:px-6 lg:hidden"
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            id="dashboard-mobile-menu"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <div className="space-y-4">
              {sections.map((section) => (
                <div key={section.label}>
                  <p className="mb-1.5 px-3 text-[11px] font-bold tracking-[0.08em] text-dashboard-copy uppercase">
                    {section.label}
                  </p>
                  <ul className="space-y-1">
                    {section.items.map((item) => (
                      <li key={item.to}>
                        <NavLink
                          className={({ isActive }) => mobileNavLinkClasses(isActive)}
                          end={item.end ?? item.to === "/account"}
                          onClick={() => setMobileMenuPath(null)}
                          to={item.to}
                        >
                          {item.icon && (
                            <Icon
                              className="shrink-0 text-dashboard-sage"
                              name={item.icon}
                              size={18}
                            />
                          )}
                          <span>{item.label}</span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

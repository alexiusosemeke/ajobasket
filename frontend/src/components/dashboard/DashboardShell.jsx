import { useRef, useState } from "react";
import {
  isRouteErrorResponse,
  Link,
  Outlet,
  useLoaderData,
  useMatches,
  useNavigate,
  useOutletContext,
  useRouteError,
} from "react-router-dom";
import { DashboardSidebar, DashboardTopbar } from "./DashboardNavigation.jsx";
import {
  DashboardButton,
  DashboardCard,
  DashboardStatus,
} from "./DashboardPrimitives.jsx";
import { authErrorMessage, authService } from "../../services/authService.js";
import { Icon } from "../Icon.jsx";

function displayName(user) {
  const name = [user?.first_name, user?.last_name].filter(Boolean).join(" ").trim();
  return name || user?.email?.split("@")[0] || "there";
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function DashboardProfileMenu({ user, onSignOut, signingOut, error }) {
  const menuRef = useRef(null);
  const name = displayName(user);

  function closeMenu() {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }

  return (
    <details className="dashboard-user-menu" ref={menuRef}>
      <summary
        aria-label={`Profile options for ${name}`}
        className="dashboard-user-menu-trigger"
      >
        <span aria-hidden="true" className="dashboard-avatar">
          {initials(name)}
        </span>
        <span className="dashboard-user-menu-name">{name}</span>
        <Icon
          className="dashboard-user-menu-chevron"
          name="chevron-down"
          size={16}
        />
      </summary>
      <div className="dashboard-user-menu-panel">
        <div className="dashboard-user-menu-identity">
          <strong>{name}</strong>
          <span>{user.email}</span>
        </div>
        <Link
          className="dashboard-user-menu-link"
          onClick={closeMenu}
          to="/account/profile"
        >
          <Icon name="user" size={17} />
          Profile &amp; Settings
        </Link>
        <button
          className="dashboard-user-menu-logout"
          disabled={signingOut}
          onClick={onSignOut}
          type="button"
        >
          <Icon name="close" size={17} />
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
        {error && (
          <p className="dashboard-user-menu-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </details>
  );
}

function DashboardSidebarProfile({ user }) {
  const name = displayName(user);

  return (
    <Link
      aria-label={`Profile and settings for ${name}`}
      className="dashboard-sidebar-profile"
      title={name}
      to="/account/profile"
    >
      <span aria-hidden="true" className="dashboard-avatar">
        {initials(name)}
      </span>
      <span className="dashboard-sidebar-profile-copy">
        <strong>{name}</strong>
        <span>{user.email}</span>
      </span>
    </Link>
  );
}

const navigationSections = [
  {
    label: "Your household",
    items: [
      { to: "/account", label: "Overview", icon: "dashboard" },
      { to: "/account/plans", label: "My Food Plans", icon: "package" },
      { to: "/account/packages", label: "Explore Packages", icon: "basket" },
      { to: "/account/contributions", label: "Contributions", icon: "receipt" },
      { to: "/account/fulfilment", label: "Fulfilment", icon: "truck" },
    ],
  },
  {
    label: "Account",
    items: [
      {
        to: "/account/notifications",
        label: "Notifications",
        icon: "bell",
      },
      {
        to: "/account/profile",
        label: "Profile & Settings",
        icon: "user",
      },
      { to: "/account/help", label: "Help Centre", icon: "question" },
    ],
  },
];

export function CustomerDashboardLayout() {
  const { user } = useLoaderData();
  const matches = useMatches();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const pageTitle =
    [...matches].reverse().find((match) => match.handle?.dashboardTitle)?.handle
      .dashboardTitle ?? "Overview";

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
    <div
      className={`dashboard-system dashboard-app-shell${sidebarCollapsed ? " dashboard-app-shell--collapsed" : ""}`}
    >
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        footer={<DashboardSidebarProfile user={user} />}
        onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
        sections={navigationSections}
      />
      <div className="dashboard-main-column">
        <DashboardTopbar
          title={pageTitle}
          actions={
            <>
              <DashboardButton
                aria-label="Notifications"
                className="dashboard-notification-link"
                icon="bell"
                to="/account/notifications"
                variant="quiet"
              >
                <span className="dashboard-visually-hidden">Notifications</span>
              </DashboardButton>
              <DashboardProfileMenu
                error={logoutError}
                onSignOut={handleSignOut}
                signingOut={signingOut}
                user={user}
              />
            </>
          }
        />
        <main className="dashboard-main" id="dashboard-main">
          <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
}

export function DashboardOverviewPage() {
  const { user } = useOutletContext();
  const name = displayName(user).split(" ")[0];

  return (
    <div className="dashboard-page">
      <header className="dashboard-overview-heading">
        <div>
          <p className="dashboard-eyebrow">MY AJOBASKET</p>
          <h2>Welcome back, {name}</h2>
          <p>Your contributions, plan progress, and cohort at a glance.</p>
        </div>
        <DashboardButton icon="basket" to="/account/packages" variant="secondary">
          Explore packages
        </DashboardButton>
      </header>

      <section aria-label="Account summary" className="dashboard-finance-summary">
        <DashboardCard className="dashboard-finance-total" tone="forest">
          <div className="dashboard-finance-total-heading">
            <span>My contributions</span>
            <Icon name="receipt" size={19} />
          </div>
          <p className="dashboard-finance-total-value">—</p>
          <p className="dashboard-finance-total-caption">
            No contribution records have been added yet.
          </p>
          <Link className="dashboard-finance-total-link" to="/account/contributions">
            View contribution history <Icon name="arrow" size={15} />
          </Link>
        </DashboardCard>

        <DashboardCard className="dashboard-finance-cohort" title="Current cohort">
          <div className="dashboard-finance-stat-line">
            <strong>Not joined</strong>
            <DashboardStatus status="neutral">No active cohort</DashboardStatus>
          </div>
          <p className="dashboard-muted">
            Your cohort name and contribution period will appear here when one is
            available to join.
          </p>
          <Link className="dashboard-text-link" to="/account/packages">
            Explore food plans <Icon name="arrow" size={15} />
          </Link>
        </DashboardCard>

        <DashboardCard className="dashboard-finance-plan" title="Plan progress">
          <div className="dashboard-finance-stat-line">
            <strong>—</strong>
            <DashboardStatus status="neutral">No active plan</DashboardStatus>
          </div>
          <p className="dashboard-muted">
            Choose a confirmed package to see your target and progress.
          </p>
          <Link className="dashboard-text-link" to="/account/plans">
            My food plans <Icon name="arrow" size={15} />
          </Link>
        </DashboardCard>
      </section>

      <div className="dashboard-overview-grid dashboard-finance-lower">
        <DashboardCard
          className="dashboard-contribution-activity"
          description="A view of your contributions over time will appear when account records are available."
          title="Contribution activity"
        >
          <div aria-label="No contribution activity recorded" className="dashboard-empty-chart" role="img">
            <span className="dashboard-empty-chart-line" />
            <span className="dashboard-empty-chart-message">
              No contribution activity to chart yet
            </span>
          </div>
        </DashboardCard>

        <aside className="dashboard-overview-stack">
          <DashboardCard title="Next contribution">
            <p className="dashboard-finance-next-value">No schedule yet</p>
            <p className="dashboard-muted">
              Contribution dates will be shown once a plan and cohort are available.
            </p>
          </DashboardCard>
          <DashboardCard title="Fulfilment">
            <DashboardStatus status="neutral">No fulfilment updates</DashboardStatus>
            <p className="dashboard-muted">
              Confirmed delivery or collection information will appear here.
            </p>
            <Link className="dashboard-text-link" to="/account/fulfilment">
              View fulfilment <Icon name="arrow" size={15} />
            </Link>
          </DashboardCard>
        </aside>
      </div>
    </div>
  );
}

export function DashboardSectionPage({ title, description, icon = "package" }) {
  return (
    <div className="dashboard-page">
      <header className="dashboard-page-title-row">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </header>
      <DashboardCard className="dashboard-section-empty">
        <span aria-hidden="true" className="dashboard-empty-plan-icon">
          <Icon name={icon} size={22} />
        </span>
        <h3>This section is getting ready</h3>
        <p>
          This information will appear here when it is available for your
          account.
        </p>
        <DashboardStatus status="neutral">No account data available yet</DashboardStatus>
      </DashboardCard>
    </div>
  );
}

export function DashboardProfilePage() {
  const { user } = useOutletContext();
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ");

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-title-row">
        <div>
          <h2>Profile &amp; Settings</h2>
          <p>Your account details currently available to AjoBasket.</p>
        </div>
      </header>
      <DashboardCard title="Personal details">
        <dl className="dashboard-profile-list">
          <div>
            <dt className="dashboard-muted">Name</dt>
            <dd className="dashboard-profile-value">{name || "Not provided"}</dd>
          </div>
          <div>
            <dt className="dashboard-muted">Email address</dt>
            <dd className="dashboard-profile-value">{user.email}</dd>
          </div>
        </dl>
      </DashboardCard>
    </div>
  );
}

export function DashboardRouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} — ${error.statusText || "This dashboard page could not be loaded."}`
    : "We couldn’t load your dashboard. Please try again.";

  return (
    <div className="dashboard-system">
      <div className="dashboard-page">
        <DashboardCard title="We couldn’t open your dashboard">
          <p className="dashboard-muted">{message}</p>
          <DashboardButton className="dashboard-error-home" to="/">
            Return to AjoBasket
          </DashboardButton>
        </DashboardCard>
      </div>
    </div>
  );
}

import { DashboardButton, DashboardCard, DashboardStatus } from "./DashboardPrimitives.jsx";
import { Icon } from "../Icon.jsx";

export function DashboardPageHeading({ title, description, action }) {
  return (
    <header className="dashboard-page-title-row">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {action}
    </header>
  );
}

export function DashboardUnavailable({
  actionLabel,
  actionTo,
  description,
  icon = "info",
  status = "Not available yet",
  title,
}) {
  return (
    <DashboardCard className="dashboard-data-empty" tone="cream">
      <span aria-hidden="true" className="dashboard-empty-plan-icon">
        <Icon name={icon} size={22} />
      </span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <DashboardStatus status="neutral">{status}</DashboardStatus>
      {actionLabel && actionTo && (
        <DashboardButton to={actionTo} variant="secondary">
          {actionLabel}
        </DashboardButton>
      )}
    </DashboardCard>
  );
}

export function DashboardLoading({ label = "Loading account details…" }) {
  return (
    <p aria-live="polite" className="dashboard-muted" role="status">
      {label}
    </p>
  );
}

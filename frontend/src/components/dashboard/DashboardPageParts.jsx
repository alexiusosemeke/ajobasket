import { Icon } from "../Icon.jsx";
import { DashboardButton, DashboardCard, DashboardStatus } from "./DashboardPrimitives.jsx";

export function DashboardPageHeading({ title, description, action }) {
  return (
    <header className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-dashboard-forest sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-sm text-dashboard-copy sm:text-[15px]">
            {description}
          </p>
        )}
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
    <DashboardCard
      className="grid w-full content-start justify-items-start gap-3.5 p-6 sm:p-8"
      tone="cream"
    >
      <span
        aria-hidden="true"
        className="grid h-12 w-12 place-items-center rounded-full border border-[#d8dfd1] bg-dashboard-positive-soft text-dashboard-green"
      >
        <Icon name={icon} size={22} />
      </span>
      <div>
        <h2 className="text-base font-semibold text-dashboard-forest">{title}</h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-dashboard-copy">
          {description}
        </p>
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
    <p aria-live="polite" className="text-sm text-dashboard-copy" role="status">
      {label}
    </p>
  );
}

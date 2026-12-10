import { useId } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../Icon.jsx";

const statusClasses = {
  positive: "dashboard-status--positive",
  pending: "dashboard-status--pending",
  attention: "dashboard-status--attention",
  neutral: "dashboard-status--neutral",
};

export function DashboardButton({
  children,
  className = "",
  icon,
  size = "regular",
  to,
  type = "button",
  variant = "primary",
  ...props
}) {
  const Element = to ? Link : "button";
  const sizeClass = size === "small" ? "dashboard-button--small" : "";
  const classNames = [
    "dashboard-button",
    `dashboard-button--${variant}`,
    sizeClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Element
      className={classNames}
      {...(to ? { to } : { type })}
      {...props}
    >
      {icon && <Icon className="dashboard-button-icon" name={icon} size={17} />}
      {children}
    </Element>
  );
}

export function DashboardCard({
  action,
  as: Element = "section",
  children,
  className = "",
  description,
  headingLevel = 2,
  title,
  tone = "white",
  interactive = false,
  raised = false,
  ...props
}) {
  const headingId = useId();
  const Heading = `h${headingLevel}`;
  const classes = [
    "dashboard-card",
    tone === "cream" && "dashboard-card--cream",
    interactive && "dashboard-card--interactive",
    raised && "dashboard-card--raised",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Element
      aria-labelledby={title ? headingId : undefined}
      className={classes}
      {...props}
    >
      {(title || description || action) && (
        <header className="dashboard-card-header">
          <div>
            {title && <Heading id={headingId}>{title}</Heading>}
            {description && <p>{description}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </Element>
  );
}

function DashboardFieldShell({ id, label, hint, error, children }) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="dashboard-field">
      <label className="dashboard-field-label" htmlFor={id}>
        {label}
      </label>
      {children({
        "aria-describedby": describedBy || undefined,
        "aria-invalid": error ? "true" : undefined,
        id,
      })}
      {hint && (
        <span className="dashboard-field-hint" id={hintId}>
          {hint}
        </span>
      )}
      {error && (
        <span className="dashboard-field-error" id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export function DashboardInput({
  className = "",
  error,
  hint,
  id,
  label,
  ...props
}) {
  return (
    <DashboardFieldShell error={error} hint={hint} id={id} label={label}>
      {(fieldProps) => (
        <input
          className={`dashboard-input ${className}`.trim()}
          {...fieldProps}
          {...props}
        />
      )}
    </DashboardFieldShell>
  );
}

export function DashboardSelect({
  children,
  className = "",
  error,
  hint,
  id,
  label,
  ...props
}) {
  return (
    <DashboardFieldShell error={error} hint={hint} id={id} label={label}>
      {(fieldProps) => (
        <select
          className={`dashboard-select ${className}`.trim()}
          {...fieldProps}
          {...props}
        >
          {children}
        </select>
      )}
    </DashboardFieldShell>
  );
}

export function DashboardTextarea({
  className = "",
  error,
  hint,
  id,
  label,
  ...props
}) {
  return (
    <DashboardFieldShell error={error} hint={hint} id={id} label={label}>
      {(fieldProps) => (
        <textarea
          className={`dashboard-textarea ${className}`.trim()}
          {...fieldProps}
          {...props}
        />
      )}
    </DashboardFieldShell>
  );
}

export function DashboardStatus({ children, status = "neutral" }) {
  const toneClass = statusClasses[status] ?? statusClasses.neutral;
  return <span className={`dashboard-status ${toneClass}`}>{children}</span>;
}

export function DashboardProgress({
  label,
  max = 100,
  maxText,
  value,
  valueText,
}) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value)
    ? Math.min(Math.max(value, 0), safeMax)
    : 0;
  const percentage = Math.round((safeValue / safeMax) * 100);

  return (
    <div className="dashboard-progress">
      <progress
        aria-label={label}
        className="dashboard-progress-track"
        max={safeMax}
        value={safeValue}
      />
      <div className="dashboard-progress-meta">
        <strong>{valueText ?? `${percentage}% complete`}</strong>
        {maxText && <span>{maxText}</span>}
      </div>
    </div>
  );
}

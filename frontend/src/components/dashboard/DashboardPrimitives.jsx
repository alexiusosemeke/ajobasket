import { useId } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../Icon.jsx";

const buttonVariants = {
  primary:
    "border-transparent bg-dashboard-forest text-[#fffefa] hover:bg-dashboard-green",
  secondary:
    "border-[#cbd2c6] bg-transparent text-dashboard-forest hover:border-dashboard-sage hover:bg-dashboard-positive-soft",
  quiet:
    "border-transparent bg-transparent text-dashboard-green hover:bg-dashboard-positive-soft",
};

const buttonSizes = {
  regular: "min-h-11 px-4 py-2.5 text-sm",
  small: "min-h-9 px-3 py-1.5 text-[13px]",
};

const statusStyles = {
  positive: "bg-dashboard-positive-soft text-dashboard-positive",
  pending: "bg-dashboard-pending-soft text-dashboard-pending",
  attention: "bg-dashboard-alert-soft text-dashboard-alert",
  neutral: "bg-dashboard-surface-muted text-dashboard-copy",
};

const inputBaseClasses =
  "w-full min-h-11 rounded-lg border border-[#cbd2c6] bg-dashboard-surface px-3 py-2.5 text-sm text-dashboard-forest placeholder:text-[#7b877e] transition-[border-color,box-shadow] duration-150 focus:border-dashboard-sage focus:outline-none focus:ring-3 focus:ring-dashboard-sage/15 aria-[invalid=true]:border-dashboard-alert disabled:cursor-not-allowed disabled:opacity-60";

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
  const classes = [
    "group inline-flex items-center justify-center gap-2 rounded-lg border font-semibold leading-tight no-underline transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest",
    "disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100",
    buttonVariants[variant] ?? buttonVariants.primary,
    buttonSizes[size] ?? buttonSizes.regular,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Element className={classes} {...(to ? { to } : { type })} {...props}>
      {icon && <Icon name={icon} size={17} />}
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
    "min-w-0 rounded-2xl border border-[#e3e1d4] p-5 sm:p-6",
    tone === "cream" ? "bg-dashboard-cream" : "bg-dashboard-surface",
    raised ? "shadow-dashboard-raised" : "",
    interactive
      ? "transition-[border-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#b9c7b1] [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-dashboard-raised motion-reduce:hover:translate-y-0"
      : "",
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
        <header className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && (
              <Heading
                className="font-display text-lg font-semibold leading-snug tracking-tight text-dashboard-forest"
                id={headingId}
              >
                {title}
              </Heading>
            )}
            {description && (
              <p className="mt-1 text-[13px] text-dashboard-copy">
                {description}
              </p>
            )}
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
    <div className="grid gap-1.5">
      <label
        className="text-[13px] font-semibold text-dashboard-forest"
        htmlFor={id}
      >
        {label}
      </label>
      {children({
        "aria-describedby": describedBy || undefined,
        "aria-invalid": error ? "true" : undefined,
        id,
      })}
      {hint && (
        <span className="text-xs text-dashboard-copy" id={hintId}>
          {hint}
        </span>
      )}
      {error && (
        <span className="text-xs text-dashboard-alert" id={errorId} role="alert">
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
          className={`${inputBaseClasses} ${className}`.trim()}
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
          className={`${inputBaseClasses} ${className}`.trim()}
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
          className={`${inputBaseClasses} min-h-24 resize-y ${className}`.trim()}
          {...fieldProps}
          {...props}
        />
      )}
    </DashboardFieldShell>
  );
}

export function DashboardStatus({ children, status = "neutral" }) {
  const toneClass = statusStyles[status] ?? statusStyles.neutral;
  return (
    <span
      className={`inline-flex min-h-7 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold leading-tight ${toneClass}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
      {children}
    </span>
  );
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
    <div className="grid gap-2">
      <div
        aria-label={label}
        aria-valuemax={safeMax}
        aria-valuemin={0}
        aria-valuenow={safeValue}
        className="h-2.5 w-full overflow-hidden rounded-full bg-dashboard-surface-muted"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-dashboard-green transition-[width] duration-200 motion-reduce:transition-none"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex items-baseline justify-between gap-4 text-xs text-dashboard-copy">
        <strong className="text-sm font-bold text-dashboard-forest">
          {valueText ?? `${percentage}% complete`}
        </strong>
        {maxText && <span>{maxText}</span>}
      </div>
    </div>
  );
}

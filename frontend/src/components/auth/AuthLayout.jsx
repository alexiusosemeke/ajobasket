export function AuthLayout({ children }) {
  return (
    <section className="auth-page site-container">
      <div className="auth-story">
        <img alt="" src="/images/produce-market.webp" />
        <div>
          <p>Make room for what matters.</p>
          <h2>Good food starts with a plan.</h2>
          <span>
            Keep your AjoBasket account close as you plan for the provisions
            your household needs.
          </span>
        </div>
      </div>
      <div className="auth-content">{children}</div>
    </section>
  );
}

export function AuthHeading({ title, description }) {
  return (
    <header className="auth-heading">
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

export function AuthNotice({ children, error = false }) {
  if (!children) {
    return null;
  }

  return (
    <div
      className={`auth-notice${error ? " is-error" : ""}`}
      role={error ? "alert" : "status"}
    >
      {children}
    </div>
  );
}

export function AuthField({
  autoComplete,
  id,
  label,
  name,
  error,
  type = "text",
  ...props
}) {
  return (
    <label className="auth-field" htmlFor={id}>
      <span>{label}</span>
      <input
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? "true" : undefined}
        autoComplete={autoComplete}
        id={id}
        name={name}
        required
        type={type}
        {...props}
      />
      {error && (
        <span className="auth-field-error" id={`${id}-error`} role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

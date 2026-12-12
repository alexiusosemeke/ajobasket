import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  EyeIcon,
  EyeOffIcon,
  Leaf01Icon,
  ShoppingBasket01Icon,
} from "@hugeicons/core-free-icons";

/* =========================================
   AUTHENTICATION LAYOUT
========================================= */

export function AuthLayout({ children }) {
  return (
    <main className="min-h-screen bg-dashboard-cream p-0 lg:p-5">
      <section className="mx-auto grid min-h-screen max-w-[1600px] overflow-hidden bg-white lg:min-h-[calc(100vh-40px)] lg:grid-cols-2 lg:rounded-[28px] lg:shadow-[0_20px_80px_rgba(25,56,42,0.08)]">
        {/* LEFT: BRAND STORY */}

        <div className="relative hidden overflow-hidden bg-dashboard-forest lg:block lg:min-h-full">
          {/* Background image */}

          <img
            src="/images/produce-market.webp"
            alt="Fresh produce arranged at a food market"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Image overlays */}

          <div className="absolute inset-0 bg-linear-to-b from-[#19382A]/65 via-[#19382A]/20 to-[#10291D]/95" />

          <div className="absolute inset-0 bg-linear-to-r from-[#19382A]/30 to-transparent" />

          {/* Brand content */}

          <div className="relative z-10 flex h-full min-h-75 flex-col justify-between p-6 sm:p-10 lg:min-h-212.5 lg:p-14">
            {/* Brand */}

            <a href="/" className="flex w-fit items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dashboard-harvest text-dashboard-forest shadow-lg">
                <HugeiconsIcon
                  icon={ShoppingBasket01Icon}
                  size={25}
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  AjoBasket
                </h1>

                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/70">
                  Plan. Contribute. Receive.
                </p>
              </div>
            </a>

            {/* Main story */}

            <div className="my-12 max-w-xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                <HugeiconsIcon icon={Leaf01Icon} size={15} />A more thoughtful
                way to provision
              </div>

              <h2 className="max-w-lg text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Good food starts with a plan.
              </h2>

              <p className="mt-6 max-w-md text-base leading-7 text-white/80 sm:text-lg">
                Make room for what matters. Plan ahead for the provisions your
                household needs and contribute towards them over time.
              </p>

              {/* Three-stage process */}

              <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
                {[
                  {
                    number: "01",
                    title: "Choose",
                    description: "Your package",
                  },
                  {
                    number: "02",
                    title: "Contribute",
                    description: "Over time",
                  },
                  {
                    number: "03",
                    title: "Receive",
                    description: "Your provisions",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="border-t border-white/30 pt-4"
                  >
                    <span className="text-xs font-semibold text-dashboard-harvest">
                      {item.number}
                    </span>

                    <h3 className="mt-2 text-sm font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-white/65">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5">
              <p className="text-xs text-white/70">
                Thoughtfully planned. Meaningfully received.
              </p>

              <span className="text-xs font-medium text-dashboard-harvest">
                AjoBasket
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: AUTHENTICATION CONTENT */}

        <div className="flex min-h-screen items-center justify-center bg-dashboard-cream px-5 py-10 sm:px-10 lg:min-h-full lg:px-14 lg:py-16">
          <div className="w-full max-w-110">
            {/* Mobile brand */}

            <a href="/" className="mb-12 hidden w-fit items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-forest text-dashboard-harvest">
                <HugeiconsIcon icon={ShoppingBasket01Icon} size={21} />
              </div>

              <span className="text-xl font-bold text-dashboard-forest">
                AjoBasket
              </span>
            </a>

            {children}
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================
   AUTHENTICATION HEADING
========================================= */

export function AuthHeading({ title, description }) {
  return (
    <header className="mb-9">
      <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-dashboard-sage">
        <span className="h-2 w-2 rounded-full bg-dashboard-sage" />
        AjoBasket Account
      </div>

      <h1 className="text-3xl font-semibold tracking-tight text-dashboard-forest sm:text-4xl">
        {title}
      </h1>

      <p className="mt-3 text-sm leading-7 text-[#687469] sm:text-base">
        {description}
      </p>
    </header>
  );
}

/* =========================================
   AUTHENTICATION NOTICE
========================================= */

export function AuthNotice({ children, error = false }) {
  if (!children) {
    return null;
  }

  return (
    <div
      className={`
        mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6
        ${
          error
            ? "border-red-200 bg-red-50 text-red-700"
            : "border-[#DCE7D6] bg-[#F0F5EB] text-[#28563D]"
        }
      `}
      role={error ? "alert" : "status"}
      aria-live={error ? "assertive" : "polite"}
    >
      <span
        className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
          error ? "bg-red-500" : "bg-dashboard-sage"
        }`}
      />

      <div>{children}</div>
    </div>
  );
}

/* =========================================
   AUTHENTICATION FIELD
========================================= */

export function AuthField({
  autoComplete,
  id,
  label,
  name,
  error,
  type = "text",
  toggleVisibility = false,
  className = "",
  required = true,
  disabled = false,
  ...props
}) {
  const [visible, setVisible] = useState(false);

  const inputType =
    toggleVisibility && type === "password" && visible ? "text" : type;

  return (
    <div className="w-full">
      {/* Label */}

      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-dashboard-forest"
      >
        {label}

        {required && <span className="ml-1 text-[#B46A45]">*</span>}
      </label>

      {/* Input wrapper */}

      <div
        className={`
          relative flex items-center rounded-xl border bg-white
          transition-all duration-200
          ${
            error
              ? "border-red-400 focus-within:border-red-500 focus-within:ring-4 focus-within:ring-red-100"
              : "border-[#E1E5DC] hover:border-[#B8C8B1] focus-within:border-dashboard-sage focus-within:ring-4 focus-within:ring-[#5C8052]/10"
          }
          ${disabled ? "cursor-not-allowed opacity-60" : ""}
        `}
      >
        <input
          {...props}
          id={id}
          name={name}
          type={inputType}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`
            h-14 w-full rounded-xl bg-transparent px-4
            text-sm text-dashboard-forest outline-none
            placeholder:text-[#A0A99F]
            disabled:cursor-not-allowed
            ${toggleVisibility && type === "password" ? "pr-14" : ""}
            ${className}
          `}
        />

        {/* Password visibility */}

        {toggleVisibility && type === "password" && (
          <button
            type="button"
            disabled={disabled}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            onClick={() => setVisible((current) => !current)}
            className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-lg text-[#7A887A] transition-colors hover:bg-[#EFF3EB] hover:text-[#28563D] disabled:cursor-not-allowed"
          >
            <HugeiconsIcon
              icon={visible ? EyeOffIcon : EyeIcon}
              size={20}
              strokeWidth={1.8}
            />
          </button>
        )}
      </div>

      {/* Validation message */}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 flex items-center gap-2 text-xs font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

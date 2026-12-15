import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DashboardCard } from "../../components/dashboard/DashboardPrimitives.jsx";
import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts.jsx";
import {
  PLACEHOLDER_PACKAGES,
  getPlaceholderPackageById,
} from "../../data/packagesData.js";
import { usePackages } from "../../hooks/usePackages.js";

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

const FILTERS = [
  { value: "all", label: "All packages" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

const selectionSteps = [
  {
    title: "Review the contents",
    description: "See exactly what is in each basket and how much of it.",
  },
  {
    title: "Check the schedule",
    description: "Confirm the amount and how often you will contribute.",
  },
  {
    title: "Select a package",
    description: "Selection opens when plans are available to your account.",
  },
];

function periodWord(frequency, plural = false) {
  const base = frequency === "weekly" ? "week" : "month";
  return plural ? `${base}s` : base;
}

/* One slot per contribution. Reuses the basket motif from the dashboard. */
function SlotRow({ count, className = "" }) {
  const shown = Math.min(count, 12);
  return (
    <div aria-hidden="true" className={`flex items-end gap-1 ${className}`}>
      {Array.from({ length: shown }).map((_, i) => (
        <span
          key={i}
          className="h-7 flex-1 rounded-t-sm rounded-b-md border border-dashed border-dashboard-forest/25"
        />
      ))}
    </div>
  );
}

function SampleTag() {
  return (
    <span className="rounded-full bg-dashboard-harvest/25 px-2.5 py-1 text-xs font-medium text-dashboard-forest">
      Sample
    </span>
  );
}

function PackageCard({ pkg }) {
  return (
    <article className="flex flex-col rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-semibold text-dashboard-forest">
          {pkg.name}
        </h3>
        <SampleTag />
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-dashboard-copy">
        {pkg.tagline}
      </p>

      <div className="mt-5 flex items-baseline gap-2">
        <p className="font-display text-3xl font-semibold tracking-tight text-dashboard-forest">
          {naira.format(pkg.installmentAmount)}
        </p>
        <p className="text-sm text-dashboard-copy">
          every {periodWord(pkg.frequency)}
        </p>
      </div>
      <p className="mt-1 text-sm text-dashboard-copy">
        for {pkg.installments} {periodWord(pkg.frequency, true)} ·{" "}
        {naira.format(pkg.total)} total
      </p>

      <SlotRow className="mt-4" count={pkg.installments} />

      <ul className="mt-5 divide-y divide-[#eeede5] border-y border-[#eeede5] text-sm">
        {pkg.items.map((item) => (
          <li className="flex justify-between gap-4 py-2" key={item.name}>
            <span className="text-dashboard-forest">{item.name}</span>
            <span className="text-dashboard-copy">{item.quantity}</span>
          </li>
        ))}
      </ul>

      <Link
        className="mt-6 inline-flex items-center justify-center rounded-full bg-dashboard-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-dashboard-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-forest"
        to={`/account/packages/${pkg.id}`}
      >
        View details
      </Link>
    </article>
  );
}

export default function Packages() {
  const { data: packages, isPending, error, isError } = usePackages();
  if (isPending) return <>Loading Packages...</>;

  if (isError) return <>{error.message}</>;
  return (
    <div>
      {packages.map((item) => (
        <div key={item.id}>
          <h2>{item.name}</h2>
        </div>
      ))}
    </div>
  );
}

export function ExplorePackagesPage() {
  const [filter, setFilter] = useState("all");

  // TODO(backend): replace with data from the packages API.
  const packages = PLACEHOLDER_PACKAGES;
  const visible =
    filter === "all"
      ? packages
      : packages.filter((p) => p.frequency === filter);

  return (
    <div>
      <DashboardPageHeading
        description="Compare what is in each basket and how you pay for it."
        title="Explore packages"
      />

      {/* Sample-data notice with photo */}
      <section
        aria-label="About these packages"
        className="grid overflow-hidden rounded-2xl border border-[#e3e1d4] bg-dashboard-surface sm:grid-cols-[220px_1fr]"
      >
        <img
          alt="Dried beans displayed in wooden spoons"
          className="h-36 w-full object-cover sm:h-full"
          height="800"
          src="/images/beans.webp"
          width="1200"
        />
        <div className="flex flex-col justify-center gap-1.5 p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-dashboard-forest">
            These are sample packages
          </h2>
          <p className="max-w-[60ch] text-sm leading-relaxed text-dashboard-copy">
            Names, contents and prices are placeholders while the catalogue is
            being prepared. Nothing here can be bought yet. Photography is
            illustrative.
          </p>
        </div>
      </section>

      {/* Catalogue */}
      <section aria-labelledby="catalogue-heading" className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2
            className="font-display text-xl font-semibold text-dashboard-forest"
            id="catalogue-heading"
          >
            What’s available
          </h2>

          <div
            aria-label="Filter by contribution schedule"
            className="inline-flex rounded-full border border-[#e3e1d4] bg-dashboard-surface p-1"
            role="group"
          >
            {FILTERS.map((f) => (
              <button
                aria-pressed={filter === f.value}
                className={[
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-dashboard-forest",
                  filter === f.value
                    ? "bg-dashboard-forest text-white"
                    : "text-dashboard-copy hover:text-dashboard-forest",
                ].join(" ")}
                key={f.value}
                onClick={() => setFilter(f.value)}
                type="button"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <DashboardUnavailable
            description="Try another schedule to see more packages."
            icon="basket"
            status="No matches"
            title="No packages match this filter"
          />
        )}
      </section>

      {/* How it works */}
      <section aria-labelledby="selection-heading" className="mt-12">
        <h2
          className="font-display text-xl font-semibold text-dashboard-forest"
          id="selection-heading"
        >
          How choosing a package works
        </h2>
        <ol className="mt-4 grid divide-y divide-[#e3e1d4] border-y border-[#e3e1d4] md:grid-cols-3 md:divide-x md:divide-y-0">
          {selectionSteps.map((step, i) => (
            <li
              className="flex gap-3.5 py-5 md:px-6 md:first:pl-0"
              key={step.title}
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-dashboard-harvest/25 text-sm font-semibold text-dashboard-forest"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-dashboard-forest">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-dashboard-copy">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <DashboardCard className="mt-4" tone="cream">
          <p className="text-sm text-dashboard-copy">
            Selection and payment can’t be started from this page yet.{" "}
            <Link
              className="font-semibold text-dashboard-green underline-offset-4 hover:underline"
              to="/how-it-works"
            >
              See how AjoBasket works
            </Link>
          </p>
        </DashboardCard>
      </section>
    </div>
  );
}

export function PackageDetailsPage() {
  const { packageId } = useParams();

  // TODO(backend): fetch by packageId from the packages API.
  const pkg = getPlaceholderPackageById(packageId);

  if (!pkg) {
    return (
      <div>
        <DashboardPageHeading
          description="Review the contents, price and contribution terms."
          title="Package details"
        />
        <DashboardUnavailable
          actionLabel="Back to packages"
          actionTo="/account/packages"
          description="We couldn’t find this package. It may have been removed, or the link may be wrong."
          icon="basket"
          status="Package unavailable"
          title="This package isn’t available"
        />
      </div>
    );
  }

  return (
    <div>
      <DashboardPageHeading description={pkg.tagline} title={pkg.name} />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Contents */}
        <section
          aria-labelledby="contents-heading"
          className="rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-3">
            <h2
              className="font-display text-xl font-semibold text-dashboard-forest"
              id="contents-heading"
            >
              What’s in the basket
            </h2>
            <SampleTag />
          </div>
          <ul className="mt-4 divide-y divide-[#eeede5] border-y border-[#eeede5]">
            {pkg.items.map((item) => (
              <li
                className="flex justify-between gap-4 py-3 text-[15px]"
                key={item.name}
              >
                <span className="text-dashboard-forest">{item.name}</span>
                <span className="text-dashboard-copy">{item.quantity}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-dashboard-copy">
            Sample contents. Final items and quantities will be confirmed by
            AjoBasket.
          </p>
        </section>

        {/* Terms + action */}
        <aside className="h-fit rounded-2xl bg-dashboard-forest p-6 text-dashboard-cream sm:p-8">
          <p className="text-sm text-white/65">Contribution</p>
          <p className="font-display mt-1 text-4xl font-semibold tracking-tight">
            {naira.format(pkg.installmentAmount)}
          </p>
          <p className="mt-1 text-sm text-white/65">
            every {periodWord(pkg.frequency)} for {pkg.installments}{" "}
            {periodWord(pkg.frequency, true)}
          </p>

          <div aria-hidden="true" className="mt-6 flex items-end gap-1">
            {Array.from({ length: Math.min(pkg.installments, 12) }).map(
              (_, i) => (
                <span
                  className="h-9 flex-1 rounded-t-sm rounded-b-md border border-dashed border-white/25"
                  key={i}
                />
              ),
            )}
          </div>

          <dl className="mt-6 divide-y divide-white/15 border-y border-white/15 text-sm">
            <div className="flex justify-between py-3">
              <dt className="text-white/65">Total</dt>
              <dd className="font-semibold">{naira.format(pkg.total)}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-white/65">Schedule</dt>
              <dd className="font-semibold capitalize">{pkg.frequency}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-white/65">Payments</dt>
              <dd className="font-semibold">{pkg.installments}</dd>
            </div>
          </dl>

          {/* TODO(backend): wire to the enrolment endpoint, then enable. */}
          <button
            className="mt-6 w-full rounded-full bg-dashboard-harvest px-5 py-3 text-sm font-semibold text-dashboard-forest disabled:cursor-not-allowed disabled:opacity-50"
            disabled
            type="button"
          >
            Select this package
          </button>
          <p className="mt-3 text-xs leading-5 text-white/60">
            Selection isn’t open yet.
          </p>

          <Link
            className="mt-5 inline-block text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
            to="/account/packages"
          >
            Back to packages
          </Link>
        </aside>
      </div>
    </div>
  );
}

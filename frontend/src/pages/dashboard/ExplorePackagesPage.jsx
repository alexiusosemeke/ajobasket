import { useState } from "react";
import { Link } from "react-router-dom";
import { DashboardCard } from "../../components/dashboard/DashboardPrimitives.jsx";
import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts.jsx";
import { usePackages } from "../../hooks/usePackages.js";
import { Icon } from "../../components/Icon.jsx";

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

function SampleTag() {
  return (
    <span className="rounded-full bg-dashboard-harvest/25 px-2.5 py-1 text-xs font-medium text-dashboard-forest">
      Sample
    </span>
  );
}

export function ExplorePackagesPage() {
  const [filter, setFilter] = useState("all");
  const { data: packages = [], isPending, isError, error } = usePackages();
  if (isPending) return <>Loading Packages...</>;

  if (isError) return <>{error.message}</>;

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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {packages.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden border border-[#e5e2d7] bg-white transition-shadow duration-300 hover:shadow-md"
              >
                {/* PACKAGE IMAGE */}
                <div className="relative aspect-4/3 overflow-hidden bg-[#f1f0e8]">
                  {item.package_image ? (
                    <img
                      src={item.package_image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#92988f]">
                      Package image coming soon
                    </div>
                  )}

                  <div className="absolute right-4 top-4">
                    <SampleTag />
                  </div>
                </div>

                {/* PACKAGE DETAILS */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-xl font-semibold text-dashboard-forest">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#7b847a]">
                    Explore the food items, quantities and provisions included
                    in this package.
                  </p>

                  <div className="mt-auto border-t border-[#eeede5] pt-5">
                    <Link
                      to={`/account/packages/${item.id}`}
                      className="group flex w-full items-center justify-between bg-dashboard-forest px-5 py-3.5 text-sm font-semibold text-[#FAF8F1] transition-colors duration-200 hover:bg-[#28563D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19382A]"
                    >
                      <span>Explore this package</span>

                      <Icon
                        name="arrow-right"
                        size={18}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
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

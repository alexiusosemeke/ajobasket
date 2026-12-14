import { Link, useParams } from "react-router-dom";
import {
  DashboardCard,
  DashboardStatus,
} from "../../components/dashboard/DashboardPrimitives.jsx";
import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts.jsx";
import { getPackageCatalogue } from "../../data/marketingContent.js";

const selectionSteps = [
  {
    number: "01",
    title: "Review confirmed packages",
    description: "Compare contents and quantities published by AjoBasket.",
  },
  {
    number: "02",
    title: "Check the price and schedule",
    description: "Review the confirmed total and contribution terms before choosing.",
  },
  {
    number: "03",
    title: "Select a package",
    description: "Selection will open when package plans are available to your account.",
  },
];

export function ExplorePackagesPage() {
  const catalogue = getPackageCatalogue();

  return (
    <div>
      <DashboardPageHeading
        description="Browse confirmed package contents and choose a plan when the catalogue is open."
        title="Explore Packages"
      />

      <section
        aria-labelledby="dashboard-package-intro"
        className="group grid overflow-hidden rounded-2xl border border-[#e3e1d4] bg-dashboard-surface md:grid-cols-[1.05fr_0.95fr]"
      >
        <figure className="relative m-0 min-h-56 overflow-hidden bg-dashboard-surface-muted md:min-h-72">
          <img
            alt="Dried beans displayed in wooden spoons, shown as illustrative food photography"
            className="block h-full max-h-72 w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02] motion-reduce:transition-none md:max-h-none"
            height="800"
            src="/images/beans.webp"
            width="1200"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#14261b]/80 to-transparent px-5 py-4 text-xs text-[#fffefa]">
            Illustrative food photography · Not a confirmed package
          </figcaption>
        </figure>
        <div className="grid content-center justify-items-start gap-3.5 p-6 sm:p-9">
          <p className="text-[11px] font-bold tracking-[0.09em] text-dashboard-sage uppercase">
            THE AJOBASKET COLLECTION
          </p>
          <h2
            className="font-display max-w-[20ch] text-2xl font-semibold leading-tight text-dashboard-forest sm:text-3xl"
            id="dashboard-package-intro"
          >
            A considered plan for everyday food.
          </h2>
          <p className="max-w-[48ch] text-sm leading-relaxed text-dashboard-copy">
            Package options, quantities, and confirmed prices will appear here when
            they are available. We don’t list sample packages as purchasable items.
          </p>
          <DashboardStatus status="pending">{catalogue.title}</DashboardStatus>
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-dashboard-green hover:text-dashboard-forest hover:underline hover:underline-offset-4"
            to="/how-it-works"
          >
            See how AjoBasket works <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="package-catalogue-heading" className="mt-9">
        <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.09em] text-dashboard-sage uppercase">
              PACKAGE CATALOGUE
            </p>
            <h2
              className="mt-1 font-display text-xl font-semibold text-dashboard-forest"
              id="package-catalogue-heading"
            >
              What’s available
            </h2>
          </div>
          <span className="text-xs text-dashboard-copy">
            Updated when details are confirmed
          </span>
        </div>
        <DashboardUnavailable
          description="Package names, contents, quantities, and confirmed prices have not been published yet. Once confirmed by AjoBasket, packages will be ready to review and select here."
          icon="basket"
          status="No confirmed packages"
          title="The catalogue is being prepared"
        />
      </section>

      <section aria-labelledby="package-selection-heading" className="mt-9">
        <div className="mb-4">
          <p className="text-[11px] font-bold tracking-[0.09em] text-dashboard-sage uppercase">
            HOW SELECTION WILL WORK
          </p>
          <h2
            className="mt-1 font-display text-xl font-semibold text-dashboard-forest"
            id="package-selection-heading"
          >
            Choose with the full picture
          </h2>
        </div>
        <ol className="grid gap-3 md:grid-cols-3">
          {selectionSteps.map((step) => (
            <li
              className="flex min-w-0 items-start gap-3.5 rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-5"
              key={step.number}
            >
              <span
                aria-hidden="true"
                className="text-xs font-bold tracking-wider text-dashboard-sage"
              >
                {step.number}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-dashboard-forest">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-dashboard-copy">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <DashboardCard className="mt-3" tone="cream">
          <p className="text-[13px] text-dashboard-copy">
            Contribution schedules and prices will only be shown after AjoBasket
            confirms them. No selection or payment can be started from this page yet.
          </p>
        </DashboardCard>
      </section>
    </div>
  );
}

export function PackageDetailsPage() {
  const { packageId } = useParams();

  return (
    <div>
      <DashboardPageHeading
        description="Review the package contents, confirmed price, and contribution terms."
        title="Package details"
      />
      <DashboardUnavailable
        actionLabel="Back to packages"
        actionTo="/account/packages"
        description={`Package ${packageId} is not in the current catalogue. The package API has not supplied details or confirmed prices.`}
        icon="basket"
        status="Package unavailable"
        title="Package details aren’t available yet"
      />
    </div>
  );
}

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
    <div className="dashboard-page">
      <DashboardPageHeading
        description="Browse confirmed package contents and choose a plan when the catalogue is open."
        title="Explore Packages"
      />

      <section aria-labelledby="dashboard-package-intro" className="dashboard-package-intro">
        <figure className="dashboard-package-photo">
          <img
            alt="Dried beans displayed in wooden spoons, shown as illustrative food photography"
            decoding="async"
            height="800"
            loading="lazy"
            src="/images/beans.webp"
            width="1200"
          />
          <figcaption>Illustrative food photography · Not a confirmed package</figcaption>
        </figure>
        <div className="dashboard-package-intro-copy">
          <p className="dashboard-eyebrow">THE AJOBASKET COLLECTION</p>
          <h3 id="dashboard-package-intro">A considered plan for everyday food.</h3>
          <p>
            Package options, quantities, and confirmed prices will appear here when
            they are available. We don’t list sample packages as purchasable items.
          </p>
          <DashboardStatus status="pending">{catalogue.title}</DashboardStatus>
          <Link className="dashboard-text-link" to="/how-it-works">
            See how AjoBasket works <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="package-catalogue-heading" className="dashboard-section-block">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">PACKAGE CATALOGUE</p>
            <h3 id="package-catalogue-heading">What’s available</h3>
          </div>
          <span className="dashboard-muted">Updated when details are confirmed</span>
        </div>
        <DashboardUnavailable
          description="The catalogue API currently returns preparation status only. Package names, contents, quantities, and confirmed prices have not been supplied, so there are no packages to select or open yet."
          icon="basket"
          status="No confirmed packages"
          title="The catalogue is being prepared"
        />
      </section>

      <section aria-labelledby="package-selection-heading" className="dashboard-section-block">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">HOW SELECTION WILL WORK</p>
            <h3 id="package-selection-heading">Choose with the full picture</h3>
          </div>
        </div>
        <ol className="dashboard-selection-steps">
          {selectionSteps.map((step) => (
            <li key={step.number}>
              <span aria-hidden="true">{step.number}</span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <DashboardCard className="dashboard-selection-note" tone="cream">
          <p>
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
    <div className="dashboard-page">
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

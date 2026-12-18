import { useParams, useNavigate, Link } from "react-router-dom";
import { naira } from "../../utils/functions";
import { getPlaceholderPackageById } from "../../data/packagesData";
import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts";
import { SampleTag } from "../../components/SampleTag";
import { usePackageDetails } from "../../hooks/usePackages";

const PackageDetailPage = () => {
  //   const navigate = useNavigate();
  const { packageId } = useParams();
  //   const pkg = getPlaceholderPackageById(packageId);
  console.log(packageId);

  const {
    data: packageItem,
    isPending,
    isError,
    error,
  } = usePackageDetails(packageId);
  if (isPending) return <p>Loading Package...</p>;

  if (isError) return <>{error.message}</>;

  if (!packageItem) return <p>Package not found.</p>;

  function periodWord(frequency, plural = false) {
    const base = frequency === "weekly" ? "week" : "month";
    return plural ? `${base}s` : base;
  }

  const activeCycle = packageItem.cycles.find(
    (cycle) => cycle.is_enrollment_open,
  );

  if (!packageItem) {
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
    <div key={packageItem.id}>
      <DashboardPageHeading
        // description={pacjkage.tagline}
        title={packageItem.name}
      />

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
            {packageItem.items.map((item) => (
              <li
                className="flex justify-between gap-4 py-3 text-[15px]"
                key={item.id}
              >
                <span className="text-dashboard-forest">
                  {item.food_item.name}
                </span>
                <span className="text-dashboard-copy">
                  {item.quantity} {item.unit}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-dashboard-copy">
            Items and quantities may vary depending on availability. Your final
            basket details will be confirmed by AjoBasket.
          </p>
        </section>

        {/* Terms + action */}
        {activeCycle ? (
          <aside className="h-fit rounded-2xl bg-dashboard-forest p-6 text-dashboard-cream sm:p-8">
            <p className="text-sm text-white/65">Contribution</p>
            <p className="font-display mt-1 text-4xl font-semibold tracking-tight">
              {naira.format(activeCycle.price)}
            </p>
            <p className="mt-1 text-sm text-white/65">{activeCycle.name}</p>

            <div aria-hidden="true" className="mt-6 flex items-end gap-1">
              {Array.from({
                length: Math.min(activeCycle.monthly_contribution, 12),
              }).map((_, i) => (
                <span
                  className="h-9 flex-1 rounded-t-sm rounded-b-md border border-dashed border-white/25"
                  key={i}
                />
              ))}
            </div>

            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15 text-sm">
              <div className="flex justify-between py-3">
                <dt className="text-white/65">Total</dt>
                <dd className="font-semibold">
                  {naira.format(activeCycle.price)}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-white/65">Schedule</dt>
                <dd className="font-semibold capitalize">
                  {naira.format(activeCycle.monthly_contribution)}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-white/65">Duration</dt>
                <dd className="font-semibold">
                  {activeCycle.duration_in_months} Months
                </dd>
              </div>
            </dl>

            <button
              className="mt-6 w-full rounded-full bg-dashboard-harvest px-5 py-3 text-sm font-semibold text-dashboard-forest disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!activeCycle.is_enrollment_open}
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
        ) : (
          <>Package is not open for enrolments</>
        )}
      </div>
    </div>
  );
};

export default PackageDetailPage;

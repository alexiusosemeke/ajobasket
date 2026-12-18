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
    <div key={packageItem.id} className="space-y-6">
      <DashboardPageHeading
        title={packageItem.name}
        description="Explore your basket contents, contribution plan and available enrolment cycle."
      />

      <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Package contents */}
        <section
          aria-labelledby="contents-heading"
          className="overflow-hidden rounded-2xl border border-[#e3e1d4] bg-dashboard-surface"
        >
          {packageItem.package_image && (
            <img
              src={packageItem.package_image}
              alt={packageItem.name}
              className="h-56 w-full object-cover sm:h-72"
            />
          )}

          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2
                  id="contents-heading"
                  className="font-display text-2xl font-semibold text-dashboard-forest"
                >
                  What's in your basket
                </h2>

                <p className="mt-1 text-sm text-dashboard-copy">
                  Carefully selected essentials for your household.
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-dashboard-forest/5 px-3 py-1.5 text-xs font-medium text-dashboard-forest">
                {packageItem.items.length} items
              </span>
            </div>

            {packageItem.items.length > 0 ? (
              <ul className="mt-6 divide-y divide-[#eeede5]">
                {packageItem.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {item.food_item.image ? (
                        <img
                          src={item.food_item.image}
                          alt={item.food_item.name}
                          loading="lazy"
                          className="h-14 w-14 shrink-0 rounded-xl bg-[#f4f3ec] object-contain"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-dashboard-forest/5 font-semibold text-dashboard-forest">
                          {item.food_item.name.charAt(0)}
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="font-medium text-dashboard-forest">
                          {item.food_item.name}
                        </p>

                        <p className="mt-1 text-xs capitalize text-dashboard-copy">
                          {item.food_item.category}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg bg-[#f4f3ec] px-3 py-2 text-sm font-semibold text-dashboard-forest">
                      {Number(item.quantity)} {item.unit}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 rounded-xl bg-[#f4f3ec] p-6 text-center text-sm text-dashboard-copy">
                Basket contents will be available soon.
              </div>
            )}

            <div className="mt-6 rounded-xl bg-dashboard-forest/5 p-4">
              <p className="text-xs leading-relaxed text-dashboard-copy">
                Items and quantities are subject to availability. Your final
                basket contents will be confirmed by AjoBasket.
              </p>
            </div>
          </div>
        </section>

        {/* Contribution and enrolment */}
        <aside className="h-fit rounded-2xl bg-dashboard-forest p-6 text-dashboard-cream sm:p-8 lg:sticky lg:top-6">
          {activeCycle ? (
            <>
              {/* Cycle status */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium uppercase tracking-widest text-white/60">
                  Contribution plan
                </span>

                <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Enrolment open
                </span>
              </div>

              {/* Monthly contribution */}
              <div className="mt-6">
                <p className="text-sm text-white/65">Monthly contribution</p>

                <p className="font-display mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                  {naira.format(activeCycle.monthly_contribution)}
                </p>

                <p className="mt-2 text-sm text-white/65">
                  Every month for {activeCycle.duration_in_months}{" "}
                  {activeCycle.duration_in_months === 1 ? "month" : "months"}
                </p>
              </div>

              {/* Payment indicators */}
              <div className="mt-7">
                <div className="mb-3 flex justify-between text-xs text-white/60">
                  <span>Contribution journey</span>
                  <span>{activeCycle.duration_in_months} payments</span>
                </div>

                <div aria-hidden="true" className="flex items-end gap-1.5">
                  {Array.from({
                    length: Math.min(activeCycle.duration_in_months, 12),
                  }).map((_, i) => (
                    <span
                      key={i}
                      className="h-9 flex-1 rounded-md border border-dashed border-white/25 bg-white/5"
                    />
                  ))}
                </div>
              </div>

              {/* Cycle information */}
              <div className="mt-7 rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/60">Available cycle</p>

                <p className="mt-1 font-medium">{activeCycle.name}</p>
              </div>

              {/* Contribution breakdown */}
              <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm">
                <div className="flex justify-between gap-4 py-4">
                  <dt className="text-white/65">Total package value</dt>

                  <dd className="font-semibold">
                    {naira.format(activeCycle.price)}
                  </dd>
                </div>

                <div className="flex justify-between gap-4 py-4">
                  <dt className="text-white/65">Payment schedule</dt>

                  <dd className="font-semibold">Monthly</dd>
                </div>

                <div className="flex justify-between gap-4 py-4">
                  <dt className="text-white/65">Contribution duration</dt>

                  <dd className="font-semibold">
                    {activeCycle.duration_in_months}{" "}
                    {activeCycle.duration_in_months === 1 ? "month" : "months"}
                  </dd>
                </div>

                <div className="flex justify-between gap-4 py-4">
                  <dt className="text-white/65">Cycle begins</dt>

                  <dd className="font-semibold">
                    {new Date(activeCycle.start_date).toLocaleDateString(
                      "en-NG",
                      {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      },
                    )}
                  </dd>
                </div>

                <div className="flex justify-between gap-4 py-4">
                  <dt className="text-white/65">Cycle ends</dt>

                  <dd className="font-semibold">
                    {new Date(activeCycle.end_date).toLocaleDateString(
                      "en-NG",
                      {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      },
                    )}
                  </dd>
                </div>
              </dl>

              {/* Enrolment deadline */}
              <div className="mt-5 rounded-xl bg-white/5 p-4">
                <p className="text-xs text-white/60">Enrolment closes</p>

                <p className="mt-1 text-sm font-semibold">
                  {new Date(
                    activeCycle.enrollment_closes_at,
                  ).toLocaleDateString("en-NG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>

              {/* Primary action */}
              <button
                type="button"
                disabled={!activeCycle.is_enrollment_open}
                className="mt-6 w-full rounded-full bg-dashboard-harvest px-5 py-4 text-sm font-semibold text-dashboard-forest transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Select this package
              </button>

              <p className="mt-3 text-center text-xs leading-5 text-white/60">
                Review your contribution plan before completing your enrolment.
              </p>
            </>
          ) : (
            <>
              {/* Unavailable state */}
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Enrolment closed
              </span>

              <h2 className="font-display mt-6 text-3xl font-semibold">
                Not open just yet.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/65">
                This package currently has no open contribution cycle. Please
                check back when a new enrolment cycle becomes available.
              </p>

              <button
                type="button"
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-full bg-white/10 px-5 py-4 text-sm font-semibold text-white/40"
              >
                Enrolment unavailable
              </button>
            </>
          )}

          {/* Back navigation */}
          <Link
            to="/account/packages"
            className="mt-6 block text-center text-sm font-medium text-white/75 underline-offset-4 transition hover:text-white hover:underline"
          >
            &larr; Back to packages
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default PackageDetailPage;

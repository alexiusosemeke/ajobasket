import { Link, useOutletContext } from "react-router-dom";

import { Icon } from "../../components/Icon.jsx";
import { displayName } from "../../utils/functions.js";

export function DashboardPage() {
  const { user } = useOutletContext();
  const name = displayName(user).split(" ")[0];

  return (
    <main className="min-h-screen bg-dashboard-cream px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* PAGE HEADER */}
        <header className="flex flex-wrap items-end justify-between gap-5 border-b border-[#e8e7dd] pb-6">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789078]">
              MY ACCOUNT
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-dashboard-forest sm:text-[30px]">
              Good day, {name}.
            </h1>
            <p className="mt-2 text-sm text-[#777f75]">
              Here's an overview of your AjoBasket account.
            </p>
          </div>

          <Link
            to="/account/packages"
            className="inline-flex items-center gap-2 border-b border-[#28563D] pb-1.5 text-sm font-semibold text-[#28563D] transition hover:text-dashboard-forest"
          >
            Explore packages
            <Icon name="arrow" size={16} />
          </Link>
        </header>

        {/* ACCOUNT FINANCIAL OVERVIEW */}
        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
          {/* TOTAL CONTRIBUTIONS */}
          <div className="flex min-h-57.5 flex-col justify-between rounded-xl bg-dashboard-forest p-6 text-dashboard-cream sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/65">
                Total contributions
              </p>
              <Icon name="receipt" size={19} />
            </div>

            <div>
              <p className="text-4xl font-semibold tracking-tight sm:text-5xl">
                ₦—
              </p>
              <p className="mt-3 text-sm text-white/60">
                Your cumulative contributions will appear here.
              </p>
            </div>

            <Link
              to="/account/contributions"
              className="flex items-center justify-between border-t border-white/15 pt-4 text-sm font-medium text-white/85 hover:text-white"
            >
              View contribution history
              <Icon name="arrow" size={16} />
            </Link>
          </div>

          {/* CURRENT CYCLE */}
          <div className="flex min-h-57.5 flex-col justify-between border border-[#e7e5d9] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#7d897e]">
                Current cycle
              </p>
              <Icon name="calendar" size={19} color="#789078" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#c3c9bd]" />
                <span className="text-sm font-medium text-[#7d897e]">
                  Not enrolled
                </span>
              </div>

              <h2 className="mt-3 text-xl font-semibold text-dashboard-forest">
                No active cycle
              </h2>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[#858d83]">
                When you join a package cycle, its details and contribution
                period will appear here.
              </p>
            </div>

            <Link
              to="/account/packages"
              className="flex items-center justify-between border-t border-[#eeede5] pt-4 text-sm font-semibold text-[#28563D] hover:text-dashboard-forest"
            >
              Browse available cycles
              <Icon name="arrow" size={16} />
            </Link>
          </div>
        </section>

        {/* PLAN SUMMARY */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-dashboard-forest">
              Your plan overview
            </h2>
            <Link
              to="/account/plans"
              className="text-xs font-semibold text-[#527553] hover:text-dashboard-forest"
            >
              View all plans →
            </Link>
          </div>

          <div className="grid border border-[#e7e5d9] bg-white sm:grid-cols-3">
            <div className="border-b border-[#eeede5] p-5 sm:border-b-0 sm:border-r">
              <p className="text-xs text-[#879087]">Selected package</p>
              <p className="mt-3 text-lg font-semibold text-dashboard-forest">
                —
              </p>
              <p className="mt-1 text-xs text-[#92988f]">No package selected</p>
            </div>

            <div className="border-b border-[#eeede5] p-5 sm:border-b-0 sm:border-r">
              <p className="text-xs text-[#879087]">Plan progress</p>
              <p className="mt-3 text-lg font-semibold text-dashboard-forest">
                —
              </p>
              <p className="mt-1 text-xs text-[#92988f]">Awaiting enrolment</p>
            </div>

            <div className="p-5">
              <p className="text-xs text-[#879087]">Outstanding balance</p>
              <p className="mt-3 text-lg font-semibold text-dashboard-forest">
                ₦—
              </p>
              <p className="mt-1 text-xs text-[#92988f]">No active plan</p>
            </div>
          </div>
        </section>

        {/* CONTRIBUTIONS AND FULFILMENT */}
        <section className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          {/* CONTRIBUTION HISTORY */}
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-dashboard-forest">
                  Recent contributions
                </h2>
                <p className="mt-1 text-xs text-[#92988f]">
                  Your latest payment activity.
                </p>
              </div>

              <Link
                to="/account/contributions"
                className="text-xs font-semibold text-[#527553] hover:text-dashboard-forest"
              >
                See all
              </Link>
            </div>

            <div className="border-y border-[#e7e5d9] bg-white">
              <div className="grid grid-cols-3 border-b border-[#eeede5] px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#92988f] sm:grid-cols-4">
                <span>Date</span>
                <span>Reference</span>
                <span className="text-right">Amount</span>
                <span className="hidden text-right sm:block">Status</span>
              </div>

              <div className="flex min-h-45 flex-col items-center justify-center px-4 text-center">
                <Icon name="receipt" size={23} color="#9AA598" />
                <p className="mt-3 text-sm font-medium text-[#526354]">
                  No contributions yet
                </p>
                <p className="mt-1 max-w-xs text-xs leading-5 text-[#92988f]">
                  Your payment records will appear here once you start
                  contributing towards a package.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <aside className="space-y-7">
            {/* NEXT CONTRIBUTION */}
            <div>
              <h2 className="mb-4 text-base font-semibold text-dashboard-forest">
                Next contribution
              </h2>

              <div className="border-l-[3px] border-dashboard-harvest bg-white py-4 pl-5 pr-4">
                <p className="text-sm font-semibold text-dashboard-forest">
                  No upcoming payment
                </p>
                <p className="mt-2 text-xs leading-5 text-[#92988f]">
                  Your next payment amount and due date will appear once your
                  enrolment is confirmed.
                </p>
              </div>
            </div>

            {/* FULFILMENT */}
            <div>
              <h2 className="mb-4 text-base font-semibold text-dashboard-forest">
                Fulfilment updates
              </h2>

              <div className="border border-[#e7e5d9] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#526354]">
                    Delivery / Collection
                  </span>
                  <span className="text-[11px] text-[#92988f]">No updates</span>
                </div>

                <p className="mt-3 text-xs leading-5 text-[#92988f]">
                  Information about your food package collection or delivery
                  will be displayed here.
                </p>

                <Link
                  to="/account/fulfilment"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#527553] hover:text-dashboard-forest"
                >
                  View fulfilment details
                  <Icon name="arrow" size={14} />
                </Link>
              </div>
            </div>
          </aside>
        </section>

        {/* FOOTER NOTE */}
        <footer className="border-t border-[#e7e5d9] pt-5">
          <p className="text-xs text-[#92988f]">
            AjoBasket · Plan ahead. Contribute over time. Receive with ease.
          </p>
        </footer>
      </div>
    </main>
  );
}

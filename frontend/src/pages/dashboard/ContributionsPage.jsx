import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  DashboardButton,
  DashboardCard,
  DashboardInput,
  DashboardSelect,
  DashboardStatus,
} from "../../components/dashboard/DashboardPrimitives.jsx";
import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts.jsx";
import { Icon } from "../../components/Icon.jsx";

const contributionRecords = [];

export function ContributionsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const matchingRecords = useMemo(
    () =>
      contributionRecords.filter((record) => {
        const matchesQuery = `${record.reference} ${record.packageName} ${record.date}`
          .toLowerCase()
          .includes(query.trim().toLowerCase());
        const matchesStatus = status === "all" || record.status === status;
        return matchesQuery && matchesStatus;
      }),
    [query, status],
  );

  return (
    <div>
      <DashboardPageHeading
        description="Search and review the payments made toward your food plans."
        title="Contributions"
      />

      <DashboardCard title="Contribution history">
        <div className="mb-5 grid items-start gap-4 md:grid-cols-[minmax(14rem,1fr)_minmax(12rem,0.45fr)]">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <DashboardInput
                id="contribution-search"
                label="Search transactions"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search reference or package"
                type="search"
                value={query}
              />
            </div>
            {query && (
              <DashboardButton onClick={() => setQuery("")} variant="secondary">
                Clear
              </DashboardButton>
            )}
          </div>
          <DashboardSelect
            disabled
            hint="Status options will be provided with contribution records."
            id="contribution-status"
            label="Payment status"
            onChange={(event) => setStatus(event.target.value)}
            value={status}
          >
            <option value="all">All statuses</option>
          </DashboardSelect>
        </div>

        {matchingRecords.length > 0 ? (
          <div className="w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-dashboard-line text-xs font-semibold text-dashboard-copy">
                  <th className="py-3 pr-4" scope="col">Date</th>
                  <th className="py-3 pr-4" scope="col">Plan</th>
                  <th className="py-3 pr-4" scope="col">Amount</th>
                  <th className="py-3 pr-4" scope="col">Status</th>
                  <th className="py-3 pr-4" scope="col">Reference</th>
                  <th className="py-3" scope="col">
                    <span className="sr-only">Details</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashboard-line">
                {matchingRecords.map((record) => (
                  <tr key={record.id}>
                    <td className="py-3 pr-4">{record.date}</td>
                    <td className="py-3 pr-4">{record.packageName}</td>
                    <td className="py-3 pr-4 tabular-nums">{record.amount}</td>
                    <td className="py-3 pr-4">
                      <DashboardStatus status={record.statusTone}>
                        {record.statusLabel}
                      </DashboardStatus>
                    </td>
                    <td className="py-3 pr-4">{record.reference}</td>
                    <td className="py-3">
                      <Link
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-dashboard-green hover:text-dashboard-forest hover:underline hover:underline-offset-4"
                        to={`/account/contributions/${record.id}`}
                      >
                        Details <Icon name="arrow" size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div
            aria-live="polite"
            className="grid min-h-60 content-center justify-items-center gap-3.5 border-t border-dashboard-line px-4 pt-8 pb-4 text-center"
            role="status"
          >
            <span
              aria-hidden="true"
              className="grid h-12 w-12 place-items-center rounded-full border border-[#d8dfd1] bg-dashboard-positive-soft text-dashboard-green"
            >
              <Icon name="receipt" size={22} />
            </span>
            <h3 className="text-base font-semibold text-dashboard-forest">
              No contribution records to show
            </h3>
            <p className="max-w-lg text-[13px] leading-relaxed text-dashboard-copy">
              The account API does not currently provide contribution history,
              payment statuses, or transaction references. This page will show
              them when those records are available.
            </p>
          </div>
        )}
      </DashboardCard>
    </div>
  );
}

export function ContributionDetailsPage() {
  const { contributionId } = useParams();

  return (
    <div>
      <DashboardPageHeading
        description="Review the payment status and receipt details for a contribution."
        title="Contribution details"
      />
      <DashboardUnavailable
        actionLabel="Back to contributions"
        actionTo="/account/contributions"
        description={`Contribution ${contributionId} could not be loaded because the account API does not currently provide transaction records.`}
        icon="receipt"
        status="Transaction unavailable"
        title="Contribution details aren’t available yet"
      />
    </div>
  );
}

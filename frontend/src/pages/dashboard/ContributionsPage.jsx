import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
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
    <div className="dashboard-page">
      <DashboardPageHeading
        description="Search and review the payments made toward your food plans."
        title="Contributions"
      />

      <DashboardCard className="dashboard-history-card" title="Contribution history">
        <div className="dashboard-history-toolbar">
          <DashboardInput
            id="contribution-search"
            label="Search transactions"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search reference or package"
            type="search"
            value={query}
          />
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
          <div className="dashboard-table-scroll">
            <table className="dashboard-table dashboard-table--min-width">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Plan</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Status</th>
                  <th scope="col">Reference</th>
                  <th scope="col"><span className="dashboard-visually-hidden">Details</span></th>
                </tr>
              </thead>
              <tbody>
                {matchingRecords.map((record) => (
                  <tr key={record.id}>
                    <td>{record.date}</td>
                    <td>{record.packageName}</td>
                    <td>{record.amount}</td>
                    <td><DashboardStatus status={record.statusTone}>{record.statusLabel}</DashboardStatus></td>
                    <td>{record.reference}</td>
                    <td>
                      <Link className="dashboard-text-link" to={`/account/contributions/${record.id}`}>
                        Details <Icon name="arrow" size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div aria-live="polite" className="dashboard-history-empty" role="status">
            <span aria-hidden="true" className="dashboard-empty-plan-icon">
              <Icon name="receipt" size={22} />
            </span>
            <h3>No contribution records to show</h3>
            <p>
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
    <div className="dashboard-page">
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

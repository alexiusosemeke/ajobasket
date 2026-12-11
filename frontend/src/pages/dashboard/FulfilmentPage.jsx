import {
  DashboardCard,
  DashboardStatus,
} from "../../components/dashboard/DashboardPrimitives.jsx";
import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts.jsx";
import { Icon } from "../../components/Icon.jsx";

export function FulfilmentPage() {
  return (
    <div className="dashboard-page">
      <DashboardPageHeading
        description="See the confirmed delivery or collection details for your plans."
        title="Fulfilment"
      />

      <DashboardUnavailable
        description="There are no fulfilment records or confirmed delivery and collection details available from the account API yet."
        icon="truck"
        status="No fulfilment details"
        title="Delivery and collection updates will appear here"
      />

      <DashboardCard className="dashboard-fulfilment-guidance" title="What you’ll see here">
        <ul className="dashboard-fulfilment-list">
          <li>
            <Icon name="check" size={17} />
            <span>Confirmed delivery or collection information</span>
            <DashboardStatus status="neutral">When available</DashboardStatus>
          </li>
          <li>
            <Icon name="check" size={17} />
            <span>Relevant fulfilment status updates</span>
            <DashboardStatus status="neutral">When supported</DashboardStatus>
          </li>
        </ul>
        <p className="dashboard-muted">
          This page will display updates provided by AjoBasket. It does not offer
          live location tracking.
        </p>
      </DashboardCard>
    </div>
  );
}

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
    <div className="space-y-6">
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

      <DashboardCard title="What you’ll see here">
        <ul className="mb-4 divide-y divide-dashboard-line">
          <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3.5">
            <Icon className="text-dashboard-sage" name="check" size={17} />
            <span className="text-sm text-dashboard-forest">
              Confirmed delivery or collection information
            </span>
            <DashboardStatus status="neutral">When available</DashboardStatus>
          </li>
          <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3.5">
            <Icon className="text-dashboard-sage" name="check" size={17} />
            <span className="text-sm text-dashboard-forest">
              Relevant fulfilment status updates
            </span>
            <DashboardStatus status="neutral">When supported</DashboardStatus>
          </li>
        </ul>
        <p className="text-[13px] text-dashboard-copy">
          This page will display updates provided by AjoBasket. It does not offer
          live location tracking.
        </p>
      </DashboardCard>
    </div>
  );
}

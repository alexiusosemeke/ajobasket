import { DashboardCard } from "../../components/dashboard/DashboardPrimitives.jsx";
import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts.jsx";

export function NotificationsPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeading
        description="Keep up with account, contribution, and fulfilment updates."
        title="Notifications"
      />
      <DashboardUnavailable
        description="The current backend does not expose a customer notifications feed, so there are no read or unread updates to display here."
        icon="bell"
        status="Notifications unavailable"
        title="Your updates will appear here"
      />
      <DashboardCard title="Notification controls">
        <p className="text-sm text-dashboard-copy">
          Read states and mark-as-read actions will be available when the
          notifications API supports them.
        </p>
      </DashboardCard>
    </div>
  );
}

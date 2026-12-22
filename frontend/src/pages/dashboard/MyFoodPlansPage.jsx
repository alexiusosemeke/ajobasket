import { useParams } from "react-router-dom";
import {
  DashboardButton,
  DashboardCard,
} from "../../components/dashboard/DashboardPrimitives.jsx";
import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts.jsx";
import { naira, formatDate } from "../../utils/functions";
import {
  useEnrollmentDetails,
  useEnrollments,
} from "../../hooks/useEnrollments.js";

export function MyFoodPlansPage() {
  const { data, isPending, isError, error } = useEnrollments();
  console.log(data);
  return (
    <div className="space-y-6">
      <DashboardPageHeading
        action={
          <DashboardButton
            icon="basket"
            to="/account/packages"
            variant="secondary"
          >
            Explore packages
          </DashboardButton>
        }
        description="Review your package, contributions, and plan progress in one place."
        title="My Food Plans"
      />
      <DashboardUnavailable
        actionLabel="Explore packages"
        actionTo="/account/packages"
        description="There isn’t a food plan service connected to your account yet, so we can’t show package details, contribution progress, remaining contributions, or plan status."
        icon="package"
        status="Plan records unavailable"
        title="Your food plans will appear here"
      />
      <DashboardCard title="Plan details">
        <p className="max-w-3xl text-sm text-dashboard-copy">
          Once plan records are available, each plan can show its confirmed
          package contents, total price, contribution progress, remaining
          contributions, schedule, and current status.
        </p>
      </DashboardCard>
    </div>
  );
}

export function FoodPlanDetailsPage() {
  const { planId } = useParams();
  return (
    <div>
      <DashboardPageHeading
        description="A detailed view of your selected food plan."
        title="Food plan details"
      />
      <DashboardUnavailable
        actionLabel="Back to my food plans"
        actionTo="/account/plans"
        description={`Plan ${planId} could not be loaded because the account API does not currently provide food plan records.`}
        icon="package"
        status="Plan details unavailable"
        title="We can’t open this plan yet"
      />
    </div>
  );
}

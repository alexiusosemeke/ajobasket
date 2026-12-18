import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import { naira, formatDate } from "../../utils/functions";
import { usePackageDetails } from "../../hooks/usePackages";

import {
  DashboardPageHeading,
  DashboardUnavailable,
} from "../../components/dashboard/DashboardPageParts";

import { EnrollmentContent } from "../../components/enrollment/EnrollmentContent";

const PackageEnrollPage = () => {
  const { packageId, cycleId } = useParams();

  const {
    data: packageItem,
    isPending,
    isError,
  } = usePackageDetails(packageId);

  if (isPending) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-10 w-64 rounded-lg bg-[#e3e1d4]" />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="h-96 rounded-2xl bg-[#e3e1d4]" />
          <div className="h-96 rounded-2xl bg-[#e3e1d4]" />
        </div>
      </div>
    );
  }

  if (isError || !packageItem) {
    return (
      <DashboardUnavailable
        title="Package unavailable"
        description="We couldn't retrieve this package."
      />
    );
  }

  const selectedCycle = packageItem.cycles?.find(
    (cycle) => String(cycle.id) === String(cycleId),
  );

  if (!selectedCycle || !selectedCycle.is_enrollment_open) {
    return (
      <div className="space-y-5">
        <DashboardUnavailable
          title="Enrolment unavailable"
          description="This package cycle is no longer open for enrolment."
        />

        <Link
          to={`/account/packages/${packageId}`}
          className="text-sm font-semibold text-dashboard-forest underline"
        >
          Back to package details
        </Link>
      </div>
    );
  }

  return (
    <EnrollmentContent
      key={selectedCycle.id}
      packageItem={packageItem}
      selectedCycle={selectedCycle}
    />
  );
};

export default PackageEnrollPage;

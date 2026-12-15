import { useQuery } from "@tanstack/react-query";
import { getPackages, getPackageDetails } from "../api/packages";

export const usePackages = () => {
  return useQuery({
    queryKey: ["packages"],
    queryFn: getPackages,
  });
};

export const usePackageDetails = (id) => {
  return useQuery({
    queryKey: ["packages", id],
    queryFn: () => getPackageDetails(id),
    enabled: Boolean(id),
  });
};

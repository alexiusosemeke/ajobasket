import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createEnrollment,
  getEnrollments,
  getEnrollmentDetails,
} from "../api/enrollments";

// Fetch all user enrolments
export const useEnrollments = () => {
  return useQuery({
    queryKey: ["enrollments"],
    queryFn: getEnrollments,
  });
};

// Fetch a single enrolment
export const useEnrollmentDetails = (enrollmentId) => {
  return useQuery({
    queryKey: ["enrollments", enrollmentId],
    queryFn: () => getEnrollmentDetails(enrollmentId),
    enabled: !!enrollmentId,
  });
};

// Create an enrolment
export const useCreateEnrollment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEnrollment,
    retry: false,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["enrollments"],
      });
    },
  });
};

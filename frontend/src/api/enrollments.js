import api from "../services/axios";

export const createEnrollment = async (data) => {
  const response = await api.post("/food-plan/join/", data);
  return response.data;
};

export const getEnrollments = async () => {
  const response = await api.get("/subscriptions/");
  return response.data;
};

export const getEnrollmentDetails = async (enrollmentId) => {
  const response = await api.get(`/enrollments/${enrollmentId}/`);

  return response.data;
};

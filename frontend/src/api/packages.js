import api from "../services/axios";

export const getPackages = async () => {
  const { data } = await api.get("/api/package/");
  return data;
};

export const getPackageDetails = async (id) => {
  const { data } = await api.get(`/api/packages/${id}/`);
  return data;
};

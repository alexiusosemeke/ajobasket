import api from "../services/axios";

export const getPackages = async () => {
  const { data } = await api.get("/package/");
  return data;
};

export const getPackageDetails = async (id) => {
  const { data } = await api.get(`/package/${id}/`);
  console.log(data);
  return data;
};

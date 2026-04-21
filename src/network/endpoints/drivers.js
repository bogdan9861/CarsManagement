import { api } from "../api";

export const createDriver = async (data) => {
  return await api.post("/drivers/", data);
};

export const editDriver = async (data) => {
  return await api.put(`/drivers/${data.id}`, data);
};

export const removeDriver = async (id) => {
  return await api.delete(`/drivers/${id}`);
};

export const getMyCars = async () => {
  return await api.get(`/drivers/cars`);
};

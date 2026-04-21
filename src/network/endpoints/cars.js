import { api } from "../api";

export const createCar = async (data) => {
  return await api.post("/cars/", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const editCar = async (data) => {
  return await api.put(`/cars/${data?.id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const getCars = async () => {
  return await api.get("/cars");
};

export const removeCar = async (id) => {
  return await api.delete(`/cars/${id}`);
};

export const changeCarStatus = async ({ status, carId }) => {
  return await api.put(`/cars/change-status/${carId}`, { status });
};

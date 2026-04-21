import { api } from "../api";

export const login = async (data) => {
  return await api.post("/users/login", data);
};

export const register = async (data) => {
  return await api.post("/users/register/", data);
};

export const editUser = async (data) => {
  return await api.put(`/users/`, data);
};

export const current = async () => {
  return await api.get("/users/");
};

export const getDrivers = async () => {
  return await api.get("/users/drivers");
};

export const changePassword = async (data) => {
  return await api.put("/users/change-password", data);
};

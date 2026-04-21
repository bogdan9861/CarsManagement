import { api } from "../api";

export const createReport = async (data) => {
  return await api.post("/reports/", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const editReport = async (data, id) => {
  return await api.put(`/reports/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const getReports = async (isMy) => {
  return await api.get(`/reports/${isMy ? "my" : ""}`);
};

export const removeReport = async (id) => {
  return await api.delete(`/reports/${id}`);
};

import { api } from "../api";

export const getNotifications = async () => {
  return await api.get("/notifications/");
};

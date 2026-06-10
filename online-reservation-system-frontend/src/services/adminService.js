import axiosInstance from "../api/axiosConfig";

export const getAdminUsers = () => axiosInstance.get("/admin/users");
export const deleteAdminUser = (userId) => axiosInstance.delete(`/admin/users/${userId}`);
export const getAdminReservations = () => axiosInstance.get("/admin/reservations");
export const updateReservationStatus = (statusRequest) => axiosInstance.put("/admin/reservations/status", statusRequest);
export const getAdminTrains = () => axiosInstance.get("/admin/trains");
export const getAdminCancellations = () => axiosInstance.get("/admin/cancellations");
export const getDailyReports = () => axiosInstance.get("/admin/reports/daily");
export const getTrainStatistics = () => axiosInstance.get("/admin/reports/trains");

export default axiosInstance;

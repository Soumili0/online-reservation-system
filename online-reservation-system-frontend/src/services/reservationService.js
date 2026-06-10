import axiosInstance from "../api/axiosConfig";

export const getReservations = () => axiosInstance.get("/reservations");
export const createReservation = (reservation) => axiosInstance.post("/reservations", reservation);
export const cancelReservation = (pnr) => axiosInstance.put(`/reservations/cancel/${pnr}`);

export default axiosInstance;

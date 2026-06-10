import axiosInstance from "../api/axiosConfig";

export const getCurrentUser = () => axiosInstance.get("/auth/me");
export const updateProfile = (profile) => axiosInstance.put("/auth/profile", profile);

export default axiosInstance;

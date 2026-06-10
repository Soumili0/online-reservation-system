import axiosInstance from "../api/axiosConfig";

const authService = {
  forgotPassword: (email) => axiosInstance.post("/auth/forgot-password", { email }),
  resetPassword: (token, newPassword) => axiosInstance.post("/auth/reset-password", { token, newPassword }),
};

export default authService;

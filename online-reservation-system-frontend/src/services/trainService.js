import axiosInstance from "../api/axiosConfig";

export const getTrains = () => axiosInstance.get("/trains");
export const addTrain = (train) => axiosInstance.post("/trains", train);
export const searchTrains = (source, destination, classType) =>
  axiosInstance.get("/trains/search", {
    params: { source, destination, classType },
  });

export default axiosInstance;

// lib/api.ts
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { getToken } from "@/utils/token";
import { config } from "@/config/index";

const apiClient = axios.create({
  // Call API directly
  baseURL: `${config.NEXT_PUBLIC_API_URL}/api/v1`,
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.code === "ERR_NETWORK" || error.message.includes("CORS")) {
      console.error("CORS Error:", error);
      // You can handle CORS errors here
    }
    return Promise.reject(error);
  }
);

export default apiClient;

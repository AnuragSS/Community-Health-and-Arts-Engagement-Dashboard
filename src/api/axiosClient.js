import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
const TOKEN_KEY = "VITE_API_TOKEN";

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY) || import.meta.env.VITE_API_TOKEN;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      console.warn("🔒 Token expired, attempting refresh...");

      try {
        const oldToken = localStorage.getItem(TOKEN_KEY) || import.meta.env.VITE_API_TOKEN;
        const refreshResponse = await axios.post(`${API_BASE_URL}/api/auth/refresh`, { token: oldToken });

        const newToken = refreshResponse.data?.token;
        if (newToken) {
          toast.success("🔁 Session refreshed!");
          localStorage.setItem(TOKEN_KEY, newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosClient(originalRequest);
        }
      } catch (refreshError) {
        console.error("❌ Token refresh failed:", refreshError);
        localStorage.removeItem(TOKEN_KEY);
        toast.error("Session expired. Please log in again.");
        setTimeout(() => (window.location.href = "/login"), 1500);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
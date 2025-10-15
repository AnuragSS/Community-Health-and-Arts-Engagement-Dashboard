// ✅ Global API configuration file
// src/config.js

// 🔹 Ensure base URL is clean and consistent (adds /api prefix if missing)
const base =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") ||
  "http://localhost:4000/api";

export const API_BASE_URL = base.endsWith("/api") ? base : `${base}/api`;

// 🔹 Helper to fetch the stored JWT token
export const getAuthToken = () => {
  return localStorage.getItem("VITE_API_TOKEN") || "";
};

// 🔹 Default headers for authorized Axios requests
export const defaultHeaders = () => ({
  Authorization: `Bearer ${getAuthToken()}`,
  "Content-Type": "application/json",
});

// 🔹 Quick utility: make authorized GET requests easily (optional)
export const authorizedGet = async (endpoint, axiosInstance) => {
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return await axiosInstance.get(`${API_BASE_URL}${cleanEndpoint}`, {
    headers: defaultHeaders(),
  });
};

// 🔹 Quick utility: make authorized POST requests easily (optional)
export const authorizedPost = async (endpoint, data, axiosInstance) => {
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return await axiosInstance.post(`${API_BASE_URL}${cleanEndpoint}`, data, {
    headers: defaultHeaders(),
  });
};
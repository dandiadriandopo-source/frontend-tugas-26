import axios from "axios";

const axioxInstance = axios.create({
  baseUrl: import.meta.env.VITE_API_FRONTEND,
});

axioxInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axioxInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/temu-menu/login";
    }
    return Promise.reject(error);
  },
);

export default axioxInstance;

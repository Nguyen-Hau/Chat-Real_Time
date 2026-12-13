import axios from "axios";
import { API_BASE_URL } from "./config.js";

// 1. Quản lý Access Token trong RAM
let inMemoryToken = null;

export const setToken = (token) => {
  inMemoryToken = token;
};

export const getToken = () => inMemoryToken;

// 2. Promise dùng chung cho các request cần refresh
let refreshPromise = null;

// 3. Khởi tạo Axios Instance
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// 4. Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// 5. Response Interceptor
apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // Không có request config hoặc không phải lỗi 401
    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const isRefreshTokenApi = originalRequest.url?.includes(
      "/auth/refresh-token",
    );

    // Không refresh lại request refresh-token hoặc request đã retry
    if (isRefreshTokenApi || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // Chỉ tạo một request refresh cho nhiều request đang chờ
      if (!refreshPromise) {
        const storedRefreshToken = sessionStorage.getItem("refreshToken");
        refreshPromise = apiClient
          .post("/auth/refresh-token", { refreshToken: storedRefreshToken })
          .then((response) => {
            const newAccessToken = response.data?.accessToken;

            if (!newAccessToken) {
              throw new Error("Không nhận được Access Token mới");
            }

            setToken(newAccessToken);

            return newAccessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      // Các request khác cùng chờ Promise này
      const newAccessToken = await refreshPromise;

      originalRequest.headers = originalRequest.headers || {};
      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      // Gửi lại request ban đầu
      return apiClient(originalRequest);
    } catch (refreshError) {
      setToken(null);
      sessionStorage.removeItem("currentUser");
      sessionStorage.removeItem("refreshToken");
      window.location.href = "/login";

      return Promise.reject(refreshError);
    }
  },
);

export const uploadService = {
  uploadFile: async (file, folder = "messages") => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);
    const res = await apiClient.post("/user/upload", formData);
    return res.data; // { url, publicId, resourceType }
  },
};

export default apiClient;

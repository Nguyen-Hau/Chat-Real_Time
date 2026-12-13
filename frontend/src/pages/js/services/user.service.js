import apiClient from "../axios.js";

export const userService = {
  getProfile: async () => {
    return await apiClient.get("/user/profile");
  },
  getUser: async () => {
    return await apiClient.get("/user/user");
  },
  getUserId: async () => {
    return await apiClient.delete("/user/:id");
  },
  updateProfile: async (data) => {
    return await apiClient.put("/user/profile", data);
  },
  updateAvatar: async (avatarUrl, avatar) => {
    return await apiClient.put("/user/avatar", { avatarUrl, avatar });
  },
  changePassword: async (currentPassword, newPassword) => {
    return await apiClient.put("/user/change-password", {
      currentPassword,
      newPassword,
    });
  },
};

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
};

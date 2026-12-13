import apiClient from "../axios.js";

export const adminService = {
  getAllUsers: async () => {
    return await apiClient.get("/admin/users");
  },
  toggleUserStatus: async (userId) => {
    return await apiClient.patch(`/admin/users/${userId}/status`);
  },
  getAllConversations: async () => {
    return await apiClient.get("/admin/conversations");
  },
  getConversationMessagesAdmin: async (conversationId) => {
    return await apiClient.get(
      `/admin/conversations/${conversationId}/messages`,
    );
  },
};

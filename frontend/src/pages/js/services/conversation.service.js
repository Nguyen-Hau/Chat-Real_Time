import apiClient from "../axios.js";

export const conversationService = {
  /** Danh sách cuộc trò chuyện*/
  getConversations: async () => {
    return await apiClient.get("/conversations");
  },
  /** Tạo cuộ trò chuyện*/
  createConversation: async (type, name, memberIds) => {
    return await apiClient.post("/conversations", {
      type,
      name,
      memberIds,
    });
  },
  removeConversation: async (conversationId) => {
    return apiClient.delete(`/conversations/${conversationId}`);
  },
  deleteConversation: async (conversationId) => {
    return apiClient.delete("/conversations");
  },
  /** lấy tin nhắn*/
  getMessages: async (conversationId) => {
    return await apiClient.post(`/conversations/${conversationId}/message`);
  },
  /** đánh dấu đã đọc */
  markAsSeen: async (conversationId) => {
    return await apiClient.post(`/conversations/${conversationId}/seen`);
  },
  /** đổi ảnh đại diện nhóm */
  updateGroupAvatar: async (conversationId, groupIMG, groupAvatarId) => {
    return await apiClient.put(`/conversations/${conversationId}/avatar`, {
      groupIMG,
      groupAvatarId,
    });
  },
};

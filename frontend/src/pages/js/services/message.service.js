import apiClient from "../axios.js";

export const messageService = {
  /** Chat 1-1 */
  sendDirectMessage: async (recipientId, payload, conversationId) => {
    const body = typeof payload === "string" ? { content: payload } : payload;
    return await apiClient.post("/messages/direct", {
      recipientId,
      conversationId,
      ...body,
    });
  },
  /** Tạo nhóm chat */
  sendGroupMessage: async (conversationId, payload) => {
    const body = typeof payload === "string" ? { content: payload } : payload;
    return await apiClient.post("/messages/group", {
      conversationId,
      ...body,
    });
  },
  /** Xóa cuộc hội thoại */
  removeMessage: async (messageId) => {
    return await apiClient.delete(`/messages/${messageId}`);
  },
};

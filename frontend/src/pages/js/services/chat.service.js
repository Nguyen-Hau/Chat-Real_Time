import apiClient from "../axios.js";

export const chatService = {
  getProfile: async () => apiClient.get("/user/profile"),
  getFriends: async () => apiClient.get("/friends"),
  getFriendRequests: async () => apiClient.get("/friends/request"),
  sendFriendRequest: async (to, message = "") =>
    apiClient.post("/friends/request", { to, message }),
  acceptFriendRequest: async (requestId) =>
    apiClient.post(`/friends/request/${requestId}/accept`),
  declineFriendRequest: async (requestId) =>
    apiClient.post(`/friends/request/${requestId}/decline`),
  getConversations: async () => apiClient.get("/conversations"),
  createConversation: async (type, name, memberIds) =>
    apiClient.post("/conversations", { type, name, memberIds }),
  getMessages: async (conversationId) =>
    apiClient.post(`/conversations/${conversationId}/message`),
  sendDirectMessage: async (recipientId, content, conversationId) =>
    apiClient.post("/messages/direct", {
      recipientId,
      content,
      conversationId,
    }),
  sendGroupMessage: async (conversationId, content) =>
    apiClient.post("/messages/group", { conversationId, content }),
};

import apiClient from "../axios.js";

export const friendService = {
  // Lấy danh sách bạn bè
  getAllFriends: async () => {
    return await apiClient.get("/friends");
  },
  //Lấy danh sách yêu cầu kết bạn
  getFriendRequests: async () => {
    return await apiClient.get("/friends/request");
  },
  // Chấp nhận lời mời
  sendFriendRequest: async (to, message = "") => {
    return await apiClient.post("/friends/request", {
      to,
      message,
    });
  },
  // Xử lý chấp nhận(accept) lời mời
  acceptFriendRequest: async (requestId) => {
    return await apiClient.post(`/friends/request/${requestId}/accept`);
  },
  // Xử lý từ chối(decline) lời mời
  declineFriendRequest: async (requestId) => {
    return await apiClient.post(`/friends/request/${requestId}/decline`);
  },
  unFriend: async (friendId) => {
    return await apiClient.delete(`/friends/${friendId}/unfriend`);
  },
};

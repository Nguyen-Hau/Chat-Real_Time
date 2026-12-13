import { io } from "socket.io-client";
import { getToken } from "../axios.js";
import { API_BASE_URL } from "../config.js";

const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL || API_BASE_URL.replace(/\/api\/?$/, "");

let socket = null;

export function connectSocket() {
  const token = getToken();
  if (!token) return null;

  if (socket?.connected) return socket;

  socket = io(SOCKET_URL, {
    auth: { token },
    withCredentials: true,
  });

  socket.on("connect", () => {
    console.log("Đã kết nối Socket.IO:", socket.id);
  });

  socket.on("connect_error", (err) => {
    console.error("Lỗi kết nối Socket.IO:", err.message);
  });

  // Nhận tin nhắn mới từ Back-End -> phát sự kiện cho chat-box.js & chat-menu.js
  socket.on("new-message", (data) => {
    document.dispatchEvent(
      new CustomEvent("socket:new-message", { detail: data }),
    );
  });

  socket.on("online-users", (userIds) => {
    document.dispatchEvent(
      new CustomEvent("socket:online-users", { detail: userIds }),
    );
  });

  socket.on("message-deleted", (data) => {
    document.dispatchEvent(
      new CustomEvent("socket:message-deleted", { detail: data }),
    );
  });

  [
    "typing",
    "stop-typing",
    "conversation-seen",
    "friend-request",
    "friend-accepted",
    "group-avatar-updated",
  ].forEach((eventName) => {
    socket.on(eventName, (data) => {
      document.dispatchEvent(
        new CustomEvent(`socket:${eventName}`, { detail: data }),
      );
    });
  });

  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function getSocket() {
  return socket;
}

//gửi trạng thái soạn tin:
export function emitTyping(conversationId, recipientIds) {
  socket?.emit("typing", { conversationId, recipientIds });
}

export function emitStopTyping(conversationId, recipientIds) {
  socket?.emit("stop-typing", { conversationId, recipientIds });
}

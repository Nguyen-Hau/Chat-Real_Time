import "dotenv/config";
import { Server } from "socket.io";
import http from "http";
import express from "express";
import jwt from "jsonwebtoken";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
  },
});

const onlineUser = new Map();

// 1. Middleware xác thực AccessToken khi client kết nối Socket
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) {
    return next(new Error("Thiếu token xác thực Socket!"));
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    socket.userId = String(decoded.userId);
    next();
  } catch (error) {
    next(new Error("Token Socket không hợp lệ hoặc đã hết hạn!"));
  }
});

// 2. Nắng nghe sự kiện kết nối
io.on("connection", async (socket) => {
  // Kết nối
  const userId = socket.userId;
  console.log(`socket connected: ${socket.id} (user: ${userId})`);

  socket.join(userId);

  if (!onlineUser.has(userId)) {
    onlineUser.set(userId, new Set());
  }
  onlineUser.get(userId).add(socket.id);
  io.emit("online-users", Array.from(onlineUser.keys()));

  // Báo đang soạn tin
  socket.on("typing", ({ conversationId, recipientIds = [] }) => {
    recipientIds.forEach((id) => {
      if (String(id) !== userId) {
        io.to(String(id)).emit("typing", { conversationId, userId });
      }
    });
  });

  // ngừng soạn tin tới các thành viên còn lại
  socket.on("stop-typing", ({ conversationId, recipientIds = [] }) => {
    recipientIds.forEach((id) => {
      if (String(id) !== userId) {
        io.to(String(id)).emit("stop-typing", { conversationId, userId });
      }
    });
  });

  // Ngắt kết nối
  socket.on("disconnect", () => {
    console.log(`socket disconnect: ${socket.id} (user: ${userId})`);

    const sockets = onlineUser.get(userId);
    if (sockets) {
      sockets.delete(socket.id);
      if (sockets.size === 0) {
        onlineUser.delete(userId);
      }
    }
    io.emit("online-users", Array.from(onlineUser.keys()));
  });
});

export { io, app, server };

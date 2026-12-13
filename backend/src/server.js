// Library
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { v2 as cloudinary } from "cloudinary";

// Connect Database
import { connectionDB } from "./config/mongodb.js";
import { authMiddleware } from "./middleware/auth.middleware.js";
import { app, server } from "./utils/socket.js";

// Router
import adminRouter from "./routers/admin.Router.js";
import authRoute from "./routers/auth.Routes.js";
import userRouter from "./routers/user.Router.js";
import friendRoute from "./routers/friend.Routes.js";
import messageRouter from "./routers/message.Router.js";
import conversationRouter from "./routers/conversation.Routes.js";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Cấu hình Middleware
// Cấu hình Middleware
app.set("etag", false);

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

// Public Router
app.use("/api/auth", authRoute);

// Private Router
app.use(authMiddleware);
app.use("/api/admin", adminRouter);
app.use("/api/user", userRouter);
app.use("/api/friends", friendRoute);
app.use("/api/messages", messageRouter);
app.use("/api/conversations", conversationRouter);

// Port
const PORT = process.env.PORT || 5001;

// Kết nối Database trước khi khởi động Server
await connectionDB();
server.listen(PORT, async () => {
  console.log("===================================");
  console.log(`Server bắt đầu trên cổng: ${PORT}`);
  console.log(`Link chạy thử:http://localhost:${PORT}`);
  console.log("===================================");
});

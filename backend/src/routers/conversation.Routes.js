import express from "express";
import {
  createConversation,
  deleteConversation,
  getConversations,
  getMessage,
  removeConversation,
  markAsSeen,
  updateGroupAvatar,
} from "../controllers/conversation.Controller.js";

const router = express.Router();

// Tạo cuộc trò chuyện
router.post("/", createConversation);
// Xóa cuộc trò chuyện
router.delete("/", deleteConversation);
// lấy thông tin cuộc trò chuyện
router.get("/", getConversations);
router.delete("/:conversationId", removeConversation);
// Lấy toàn bộ tin nhắn trong cuộc hội thoại
router.post("/:conversationId/message", getMessage);
// Đánh dấu đã đọc cuộc trò chuyện
router.post("/:conversationId/seen", markAsSeen);
// Đổi ảnh đại diện nhóm
router.put("/:conversationId/avatar", updateGroupAvatar);

export default router;

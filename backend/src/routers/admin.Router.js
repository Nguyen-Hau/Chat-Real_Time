import express from "express";
import { isAdmin } from "../middleware/admin.middleware.js";
import {
  getAllUsers,
  toggleUserStatus,
  getAllConversations,
  getConversationMessagesAdmin,
} from "../controllers/admin.Controller.js";

const router = express.Router();

router.use(isAdmin);

router.get("/users", getAllUsers);
router.patch("/users/:userId/status", toggleUserStatus);
router.get("/conversations", getAllConversations);
router.get(
  "/conversations/:conversationId/messages",
  getConversationMessagesAdmin,
);

export default router;

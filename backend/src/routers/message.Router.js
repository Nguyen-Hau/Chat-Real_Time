import express from "express";

import {
  sendDirectMessage,
  sendGroupMessage,
  removeMessage,
} from "../controllers/message.Controller.js";
import {
  checkFriendship,
  checkGroupMembership,
} from "../middleware/friend.middleware.js";

const router = express.Router();

router.post("/direct", checkFriendship, sendDirectMessage);
router.post("/group", checkGroupMembership, sendGroupMessage);
router.delete("/:messageId", removeMessage);

export default router;

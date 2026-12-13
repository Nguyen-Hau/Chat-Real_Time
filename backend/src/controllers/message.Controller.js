import { io } from "../utils/socket.js";
import Conversation from "../models/conversation.Model.js";
import Message from "../models/message.Model.js";
import { updateConversationAfterCreateMessage } from "../utils/messageHelper.js";

// Thiết kế giao tiếp 1-1
export const sendDirectMessage = async (req, res) => {
  try {
    const { recipientId, content, imgUrl, fileUrl, fileName, conversationId } =
      req.body;
    const senderId = req.user._id; // ID người gửi

    let conversation; // tạo biến hội thoại

    if (!content && !imgUrl && !fileUrl) {
      return res.status(400).json({ message: "Thiếu nội dung!" });
    }

    // Tìm cuộc hội thoại với Id trong Cơ sở Dữ liệu
    if (conversationId) {
      conversation = await Conversation.findById({ _id: conversationId });
    }

    // Nếu khôg có, tạo 1 cuộc hội thoại
    if (!conversation) {
      conversation = await Conversation.create({
        type: "direct", //
        participants: [
          { userId: senderId, joinedAt: new Date() },
          { userId: recipientId, joinedAt: new Date() },
        ],
        lastMessageAt: new Date(),
        unreadCounts: new Map(), // Số lượng tin nhắn chưa đọc
      });
    }

    // Tạo tin nhắn
    const message = await Message.create({
      conversationId: conversation._id,
      senderId,
      content,
      imgUrl,
      fileUrl,
      fileName,
    });

    updateConversationAfterCreateMessage(conversation, message, senderId);

    // lưu cuộc hội thoại
    await conversation.save();

    conversation.participants.forEach((p) => {
      const memberId = p.userId.toString();
      if (memberId !== senderId.toString()) {
        io.to(memberId).emit("new-message", {
          conversationId: conversation._id.toString(),
          message,
        });
      }
    });

    return res.status(200).json({ message });
  } catch (error) {
    console.error("Lỗi xảy ra khi gửi tin nhắn trực tiếp:", error);
    return res.status(500).json({ message: "Lỗi hệ thống:" + error.message });
  }
};

// Thiết kế giao tiếp nhóm
export const sendGroupMessage = async (req, res) => {
  try {
    const { recipientId, content, imgUrl, fileUrl, fileName, conversationId } =
      req.body;
    const senderId = req.user._id;
    const conversation = req.conversation;

    if (!content && !imgUrl && !fileUrl) {
      return res.status(400).json({ message: "Thiếu nội dung!" });
    }

    const message = await Message.create({
      conversationId: conversation._id,
      senderId,
      content,
      imgUrl,
      fileUrl,
      fileName,
    });

    updateConversationAfterCreateMessage(conversation, message, senderId);

    await conversation.save();

    conversation.participants.forEach((p) => {
      const memberId = p.userId.toString();
      if (memberId !== senderId.toString()) {
        io.to(memberId).emit("new-message", {
          conversationId: conversation._id.toString(),
          message,
        });
      }
    });

    return res.status(201).json({ message });
  } catch (error) {
    console.error("Lỗi xảy ra khi gửi tin nhắn nhóm: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

// Xóa tin nhắn
export const removeMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user._id;

    const msg = await Message.findById(messageId);
    if (!msg) {
      return res.status(404).json({
        message: "Không tìm thấy tin nhắn!",
      });
    }

    if (msg.senderId.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "Bạn chỉ có thể xóa tin nhắn của chính mình!",
      });
    }

    msg.isDeleted = true;
    msg.content = "Tin nhắn đã được thu hồi";
    msg.imgUrl = "";
    msg.fileUrl = "";
    msg.fileName = "";
    await msg.save();

    //
    const conversation = await Conversation.findById(msg.conversationId);
    if (conversation) {
      if (String(conversation.lastMessage?._id) === String(msg._id)) {
        conversation.lastMessage.content = msg.content;
        await conversation.save();
      }

      conversation.participants.forEach((p) => {
        const memberId = p.userId.toString();
        if (memberId !== userId.toString) {
          io.to(memberId).emit("message-deleted", {
            conversationId: conversation._id.toString(),
            messageId: msg._id.toString(),
            content: msg.content,
          });
        }
      });
    }

    return res.status(200).json({
      message: "Đã thu hồi tin nhắn!",
      data: msg,
    });
  } catch (error) {
    console.error("Lỗi xảy ra khi gửi tin nhắn nhóm: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

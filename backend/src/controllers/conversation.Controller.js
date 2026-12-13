import Conversation from "../models/conversation.Model.js";
import Message from "../models/message.Model.js";
import { io } from "../utils/socket.js";
import cloudinary from "../utils/cloudinary.js";

import { softDeleteOne } from "../utils/conversationHelper.js";

// tạo cuộc trò chuyện
export const createConversation = async (req, res) => {
  try {
    const { type, name, memberIds } = req.body;
    const userId = req.user._id;

    // ktra dữ liệu đầu vào
    if (
      !type ||
      (type == "group" && !name) ||
      !memberIds ||
      !Array.isArray(memberIds) ||
      memberIds.length === 0
    ) {
      return res.status(400).json({
        message: "Tên nhóm và danh sach thành viên là bắc buộc!",
      });
    }

    let conversation;

    //
    if (type === "direct") {
      const participantId = memberIds[0];

      conversation = await Conversation.findOne({
        type: "direct",
        "participants.userId": { $all: [userId, participantId] },
      });

      if (!conversation) {
        conversation = new Conversation({
          type: "direct",
          participants: [{ userId }, { userId: participantId }],
          lastMessagAt: new Date(),
        });
      }
      await conversation.save();
    }

    // Tạo nhóm chat
    if (type == "group") {
      conversation = new Conversation({
        type: "group",
        participants: [{ userId }, ...memberIds.map((id) => ({ userId: id }))],
        group: {
          name,
          createBy: userId,
        },
        lastMessagAt: new Date(),
      });
      await conversation.save();
    }

    if (!conversation) {
      return res.status(400).json({ message: "Conversation không hợp lệ!" });
    }

    await conversation.populate([
      { path: "participants.userId", select: "displayName avatarUrl" },
      { path: "seenBy", select: "displayName avatarUrl" },
      { path: "lastMessage.senderId", select: "displayName avatarUrl" },
    ]);

    return res.status(201).json({ conversation });
  } catch (error) {
    console.error("Lỗi khi tạo conversation", error);
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

// xóa cuộc trò chuyện
export const deleteConversation = async (req, res) => {
  try {
    const { conversationId } = req.body;
    const userId = req.userId._id;

    if (!Array.isArray(conversationId) || conversationId.length === 0) {
      return res.status(400).json({
        message: "Danh sách cuộc trò chuyện cần xóa không hợp lệ!",
      });
    }

    const results = await Promise.all(
      conversationIds.map((id) => softDeleteOne(id, userId)),
    );
    const count = results.filter(Boolean).length;

    return res.status(200).json({
      message: `Đã xóa ${count} cuộc trò chuyện!`,
    });
  } catch (error) {
    console.error("Lỗi khi tạo conversation", error);
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

// lấy cuộc trò chuyện
export const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;

    const conversations = await Conversation.find({
      "participants.userId": userId,
    })
      .sort({ lastMessageAt: -1, updatedAt: -1 })
      .populate({
        path: "participants.userId",
        select: "displayName username email phone bio avatarUrl",
      })
      .populate({
        path: "lastMessage.senderId",
        select: "displayName avatarUrl",
      })
      .populate({ path: "seenBy", select: "displayName avatarUrl" });

    const visibleConversations = conversations.filter((convo) => {
      const delEntry = (convo.deleteBy || []).find(
        (d) => d.userId?.toString() === userId.toString(),
      );

      if (!delEntry) return true;

      const lastTime = convo.lastMessageAt || convo.updatedAt;

      return lastTime && new Date(lastTime) > new Date(delEntry.deletedAt);
    });

    const formatted = visibleConversations.map((convo) => {
      const participants = (convo.participants || []).map((p) => ({
        _id: p.userId?._id,
        displayName: p.userId?.displayName,
        avatarUrl: p.userId?.avatarUrl ?? null,
        joinedAt: p.joinedAt,
        username: p.userId?.username,
        email: p.userId?.email,
        phone: p.userId?.phone,
        bio: p.userId?.bio,
      }));

      return {
        ...convo.toObject(),
        unreadCounts: convo.unreadCounts || {},
        participants,
      };
    });

    return res.status(200).json({ conversations: formatted });
  } catch (error) {
    console.error("Lỗi khi tạo conversation", error);
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

// Rời nhóm hoặc ẩn/xóa cuộc hội thoại.
export const removeConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user._id;

    const ok = await softDeleteOne(conversationId, userId);
    if (!ok) {
      return res.status(404).json({
        message: "Không tìm thấy cuộc trò chuyện hoặc bạn không có quyền xóa!",
      });
    }

    return res.status(200).json({
      message: "Đã xóa cuộc trò chuyện!",
    });
  } catch (error) {
    console.error("Lỗi khi tạo conversation", error);
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

// lấy tin nhắn
export const getMessage = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { limit = 50, cursor } = req.query;

    const userId = req.user._id;
    const conv = await Conversation.findById(conversationId)
      .select("deleteBy")
      .lean();

    const delEntry = (conv?.deleteBy || []).find(
      (d) => d.userId?.toString() === userId.toString(),
    );

    const query = { conversationId };
    if (delEntry?.deletedAt && cursor) {
      query.createdAt = {
        $gt: new Date(delEntry.deletedAt),
        $lt: new Date(cursor),
      };
    } else if (delEntry?.deletedAt) {
      query.createdAt = { $gt: new Date(delEntry.deletedAt) };
    } else if (cursor) {
      query.createdAt = { $lt: new Date(cursor) };
    }

    let message = await Message.find(query)
      .sort({ createdAt: -1 })
      .limit(Number(limit) + 1);

    let nextCursor = null;

    if (message.length > Number(limit)) {
      const nextMessage = message[message.length - 1];
      nextCursor = nextMessage.createdAt.toISOString();
      message.pop();
    }

    message = message.reverse();

    return res.status(200).json({ message, nextCursor });
  } catch (error) {
    console.error("Lỗi khi tạo conversation", error);
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

// Đánh dấu đã đọc cuộc trò chuyện (reset unreadCounts & cập nhật seenBy)
export const markAsSeen = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user._id;

    const conv = await Conversation.findOne({
      _id: conversationId,
      "participants.userId": userId,
    });
    if (!conv) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy cuộc trò chuyện!" });
    }

    conv.unreadCounts.set(userId.toString(), 0);
    const alreadySeen = conv.seenBy.some(
      (id) => id.toString() === userId.toString(),
    );
    if (!alreadySeen) {
      conv.seenBy.push(userId);
    }
    await conv.save();

    // Báo cho các thành viên khác biết người này đã xem
    conv.participants.forEach((p) => {
      const memberId = p.userId.toString();
      if (memberId !== userId.toString()) {
        io.to(memberId).emit("conversation-seen", {
          conversationId: conv._id.toString(),
          seenByUserId: userId.toString(),
        });
      }
    });

    return res.status(200).json({ message: "Đã đánh dấu đã đọc!" });
  } catch (error) {
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

// Đổi ảnh đại diện nhóm
export const updateGroupAvatar = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { groupIMG, groupAvatarId } = req.body;
    const userId = req.user._id;

    if (!groupIMG || !groupIMG.startsWith("http")) {
      return res.status(400).json({ message: "Link ảnh nhóm không hợp lệ!" });
    }

    const conv = await Conversation.findOne({
      _id: conversationId,
      type: "group",
      "participants.userId": userId,
    });
    if (!conv) {
      return res.status(404).json({ message: "Không tìm thấy nhóm chat!" });
    }

    if (
      conv.group?.groupAvatarId &&
      conv.group.groupAvatarId !== groupAvatarId
    ) {
      await cloudinary.uploader
        .destroy(conv.group.groupAvatarId)
        .catch(() => {});
    }

    conv.group.groupIMG = groupIMG;
    conv.group.groupAvatarId = groupAvatarId || "";
    await conv.save();

    conv.participants.forEach((p) => {
      const memberId = p.userId.toString();
      if (memberId !== userId.toString()) {
        io.to(memberId).emit("group-avatar-updated", {
          conversationId: conv._id.toString(),
          groupIMG,
        });
      }
    });

    return res.status(200).json({
      message: "Đổi ảnh nhóm thành công!",
      groupIMG,
    });
  } catch (error) {
    console.error("Lỗi khi đổi ảnh nhóm:", error);
    return res.status(500).json({ message: "Lỗi hệ thống: " + error.message });
  }
};

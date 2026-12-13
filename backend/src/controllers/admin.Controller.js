import User from "../models/user.Model.js";
import Conversation from "../models/conversation.Model.js";
import Message from "../models/message.Model.js";

// 1. Lấy danh sách toàn bộ người dùng
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi hệ thống: " + error.message,
    });
  }
};

// 2. Khóa / Mở khóa tài khoản người dùng
export const toggleUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;

    if (String(userId) === String(req.user._id)) {
      return res.status(400).json({ message: "Không thể tự khóa chính mình!" });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(400).json({ message: "Không tìm thấy người dùng!" });
    }

    user.isActive = !user.isActive;
    await user.save();

    return res.status(200).json({
      message: user.isActive ? "Đã mở khóa tài khoản!" : "Đã khóa tài khoản!",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi hệ thống: " + error.message,
    });
  }
};

//3. Lấy danh sách toàn bộ cuộc hội thoại
export const getAllConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find()
      .sort({ lastMessageAt: -1, updatedAt: -1 })
      .populate("participants.userId", "displayName username avatarUrl")
      .populate("lastMessage.senderId", "displayName username")
      .lean();

    return res.status(200).json({ conversations });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi hệ thống: " + error.message,
    });
  }
};

//// 4. Xem lịch sử tin nhắn của bất kỳ cuộc hội thoại nào
export const getConversationMessagesAdmin = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const messages = await Message.find({ conversationId })
      .populate("senderId", "displayName username avatarUrl")
      .sort({ createdAt: 1 })
      .lean();

    return res.status(200).json({ messages });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi hệ thống: " + error.message,
    });
  }
};

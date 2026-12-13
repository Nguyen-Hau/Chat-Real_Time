import Conversation from "../models/conversation.Model.js";
import Message from "../models/message.Model.js";

export const softDeleteOne = async (conversationId, userId) => {
  const conv = await Conversation.findOne({
    _id: conversationId,
    "participants.userId": userId,
  });
  if (!conv) return false;

  // Nếu là Nhóm: rút user ra khỏi participants
  if (conv.type === "group") {
    conv.participants = conv.participants.filter(
      (p) => p.userId.toString() !== userId.toString(),
    );

    if (conv.participants.length === 0) {
      await Promise.all([
        Conversation.findByIdAndDelete(conv._id),
        Message.deleteMany({ conversationId: conv._id }),
      ]);
    } else {
      await conv.save();
    }
    return true;
  }

  // Nếu là 1-1 (direct): chỉ đánh dấu đã xóa cho riêng userId này
  const existing = conv.deleteBy.find(
    (d) => d.userId?.toString() === userId.toString(),
  );
  if (existing) {
    existing.deletedAt = new Date();
  } else {
    conv.deleteBy.push({ userId, deletedAt: new Date() });
  }

  conv.unreadCounts?.set(userId.toString(), 0);
  await conv.save();
  return true;
};

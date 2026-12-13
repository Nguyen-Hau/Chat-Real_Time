import mongoose from "mongoose";

export const messageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true, // Bắt buộc phải có
      // index: true,  Tối ưu tốc độ truy vấn khi truyền tin nhắn
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      trim: true,
    },
    imgUrl: {
      type: String,
    },
    fileUrl: {
      type: String,
    },
    fileName: {
      type: String,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// 1 tăng dần , -1 giảm dần
// tạo ra 1 bảng tra cứu sx theo conversationID, createdAt
messageSchema.index({ conversationId: 1 }, { createdAt: -1 });

const Message = mongoose.model("Message", messageSchema);
export default Message;

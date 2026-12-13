import multer from "multer";
import { uploadBufferToCloudinary } from "../utils/cloudinary.js";

const uploadSingleFile = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // tối đa 5MB
}).single("file");

export const uploadFileMiddleware = (req, res) => {
  uploadSingleFile(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    try {
      if (!req.file) {
        return res.status(400).json({ message: "Chưa chọn tệp để tải lên!" });
      }

      const folder =
        req.body.folder === "avatars"
          ? "chat_app/avatars"
          : "chat_app/messages";

      const result = await uploadBufferToCloudinary(
        req.file.buffer,
        folder,
        req.file.originalname,
      );

      return res.status(200).json({
        url: result.secure_url,
        publicId: result.public_id,
        resourceType: result.resource_type,
      });
    } catch (error) {
      console.error("Lỗi upload Cloudinary:", error);
      return res.status(500).json({ message: "Tải tệp lên thất bại!" });
    }
  });
};

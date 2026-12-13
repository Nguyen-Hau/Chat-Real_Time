import User from "../models/user.Model.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.js";

// Get getfile
export const profile = async (req, res) => {
  try {
    const user = req.user;

    return res.status(200).json({
      message: "Lấy thông tin Profile thành công!",
      user,
    });
  } catch (error) {
    console.error("Lỗi khi gọi Profile: ", error);
    return res.status(500).json({
      message: "Lỗi lấy Profile:" + error.message,
    });
  }
};

// Lấy danh sách người dùng
export const idUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const users = await User.find({ _id: { $ne: userId } })
      .select(" _id username displayName avatarUrl")
      .lean();
    return res.status(200).json({ users });
  } catch (error) {
    console.error("Lỗi khi gọi Profile: ", error);
    return res.status(500).json({
      message: "Lỗi lấy Profile:" + error.message,
    });
  }
};

// Xóa người dùng
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { displayName, phone, bio, avatarUrl } = req.body;

    if (!displayName || !displayName.trim()) {
      return res.status(400).json({
        message: "Tên hiển thị không được để trống!",
      });
    }

    if (bio && bio.length > 500) {
      return res.status(400).json({
        message: "Giới thiệu không được vượt quá 500 ký tự!",
      });
    }

    const updateData = {
      displayName: displayName.trim(),
      phone: phone ? phone.trim() : "",
      bio: bio ? bio.trim() : "",
    };

    if (
      typeof avatarUrl === "string" &&
      (avatarUrl.startsWith("data:image/") || avatarUrl.startsWith("http"))
    ) {
      updateData.avatarUrl = avatarUrl;
    }

    const updateUser = await User.findByIdAndUpdate(userId, updateData, {
      returnDocument: "after",
      runValidators: true,
    }).select("-password");

    if (!updateUser) {
      return res.status(400).json({ message: "Không tìm thấy người dùng!" });
    }

    return res.status(200).json({
      message: "Cập nhật hồ sơ thành công!",
      user: updateUser,
    });
  } catch (error) {
    console.error("Lỗi khi cập nhật Profile: ", error);
    return res.status(500).json({
      message: "Lỗi cập nhật Profile: " + error.message,
    });
  }
};

// Sửa Người dùng
export const deleteUser = async (req, res) => {};

// Đổi mật khẩu
export const changePassword = async (req, res) => {
  try {
    const userId = req.user._id;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Vui lòng nhập đầy đủ mật khẩu hiện tại và mật khẩu mới!",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: "Mật khẩu mới phải có ít nhất 6 ký tự!",
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "Không tìm thấy người dùng!",
      });
    }

    const isMatch = await comparePassword(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Mật khẩu hiện tại không chính xác!",
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        message: "Mật khẩu mới không được trùng mật khẩu hiện tại!",
      });
    }

    user.password = await hashPassword(newPassword);
    await user.save();

    return res.status(200).json({
      message: "Đổi mật khẩu thành công!",
    });
  } catch (error) {
    console.error("Lỗi khi đổi mật khẩu: ", error);
    return res.status(500).json({
      message: "Lỗi đổi mật khẩu: " + error.message,
    });
  }
};

import express from "express";
import {
  profile,
  deleteUser,
  idUser,
  updateProfile,
  changePassword,
} from "../controllers/user.Controller.js";

const router = express.Router();

// userRouter
router.get("/profile", profile); // Lấy thông tin người dùng
router.put("/profile", updateProfile);
router.put("/change-password", changePassword);
router.get("/user", idUser); // Lấy danh sách người dùng
router.delete("/user/:id", deleteUser); // Xóa người dùng

export default router;

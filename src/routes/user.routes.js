import express from "express";
import {
  getUserProfile,
  updateUserProfile,
} from "../controllers/user/user.controller.js";

import { verifyTokenMiddleware } from "../middlewares/auth.middleware.js";
import {
  uploadProfileImage,
  uploadImageToS3,
} from "../middlewares/uploadImage.middleware.js";

const router = express.Router();

router.get("/me", verifyTokenMiddleware, getUserProfile);

router.put(
  "/update",
  verifyTokenMiddleware,
  uploadProfileImage,
  uploadImageToS3,
  updateUserProfile
);

export default router;

import express from "express";
import {
  createUserStory,
  getVisibleStories,
  deleteUserStory,
} from "../controllers/story/story.controller.js";

import { verifyTokenMiddleware } from "../middlewares/auth.middleware.js";
import {
  uploadStoryMedia,
  uploadImageToS3,
} from "../middlewares/uploadImage.middleware.js";

const router = express.Router();

// ✅ Create user story with media (requires approval)
router.post(
  "/user",
  verifyTokenMiddleware,
  uploadStoryMedia,
  uploadImageToS3,
  createUserStory
);

// ✅ Get stories visible to this user's role
router.get("/visible", verifyTokenMiddleware, getVisibleStories);

// ✅ Delete user's own story
router.delete("/:id", verifyTokenMiddleware, deleteUserStory);

export default router;

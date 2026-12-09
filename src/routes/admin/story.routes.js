import express from "express";
import {
  createAdminStory,
  approveStory,
  deleteAdminStory,
} from "../../controllers/story/story.controller.js";

import { verifyAdmin } from "../../middlewares/adminauth.middleware.js";
import {
  uploadStoryMedia,
  uploadImageToS3,
} from "../../middlewares/uploadImage.middleware.js";

const router = express.Router();

// ✅ Admin posts a story with image/video (auto-approved)
router.post(
  "/",
  verifyAdmin,
  uploadStoryMedia,
  uploadImageToS3,
  createAdminStory
);

// ✅ Admin approves a user-submitted story and assigns visibility
router.patch("/:id/approve", verifyAdmin, approveStory);

// ✅ Admin deletes any story (soft delete)
router.delete("/:id", verifyAdmin, deleteAdminStory);

export default router;

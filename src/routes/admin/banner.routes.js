import express from "express";
import {
  createBanner,
  toggleBannerStatus,
  deleteBanner,
} from "../../controllers/common/banner.controller.js";

import { verifyAdmin } from "../../middlewares/adminauth.middleware.js";
import {
  uploadBannerImage,
  uploadImageToS3,
} from "../../middlewares/uploadImage.middleware.js";

const router = express.Router();

router.post(
  "/banner",
  verifyAdmin,
  uploadBannerImage,
  uploadImageToS3,
  createBanner
);

router.patch("/banner/:id/toggle", verifyAdmin, toggleBannerStatus);
router.delete("/banner/:id", verifyAdmin, deleteBanner);

export default router;

import express from "express";
import { getActiveBanners } from "../controllers/common/banner.controller.js";

const router = express.Router();

router.get("/banners", getActiveBanners);

export default router;

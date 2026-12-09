import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.config.js";

import authRoutes from "./routes/auth.routes.js";
import bannerRoutes from "./routes/banner.routes.js";
import userRoutes from "./routes/user.routes.js";
import storyRoutes from "./routes/story.routes.js";

import adminRoutes from "./routes/admin/admin.routes.js";
import adminBannerRoutes from "./routes/admin/banner.routes.js";
import adminStoryRoutes from "./routes/admin/story.routes.js";

dotenv.config();
const app = express();
connectDB();

// ✅ Enable CORS
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);

app.use(express.json());

// ✅ Register API routes
app.use("/api/auth", authRoutes);
app.use("/api/user", bannerRoutes);
app.use("/api/user", userRoutes);
app.use("/api/story", storyRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin/banner", adminBannerRoutes);
app.use("/api/admin/story", adminStoryRoutes);

export default app;

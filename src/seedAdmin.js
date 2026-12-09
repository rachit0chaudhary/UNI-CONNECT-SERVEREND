// seedAdmin.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "./models/Admin/Admin.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    const existing = await Admin.findOne({ email: "admin@example.com" });
    if (existing) {
      console.log("Admin already exists");
    } else {
      await Admin.create({
        email: "admin@example.com",
        password: "securePassword123",
      });
      console.log("Admin created");
    }
    process.exit();
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

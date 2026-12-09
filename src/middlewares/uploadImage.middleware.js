import multer from "multer";
import fs from "fs";
import path from "path";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { fileURLToPath } from "url";
import { dirname } from "path";
import s3 from "../config/aws.config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Store in /uploads temp directory
const upload = multer({ dest: "uploads/" });

// ✅ Field-specific uploaders
export const uploadProfileImage = upload.single("profileImage");
export const uploadBannerImage = upload.single("banner_image");
export const uploadStoryMedia = upload.single("story_media"); // for story image/video

// ✅ Upload logic to S3
export const uploadImageToS3 = async (req, res, next) => {
  console.log("clcicked");
  if (!req.file) return next();

  try {
    const filePath = path.join(__dirname, "../../uploads", req.file.filename);
    const fileContent = fs.readFileSync(filePath);
    const ext = path.extname(req.file.originalname);
    const category = req.body.category || "general_uploads";
    const fileName = `${category}/${Date.now()}${ext}`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: fileName,
      Body: fileContent,
      ContentType: req.file.mimetype,
    });

    await s3.send(command);
    fs.unlinkSync(filePath);

    // ✅ Save final S3 URL to `req.body.contentUrl`
    req.body.contentUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;

    next();
  } catch (err) {
    console.error("S3 Upload Error:", err);
    return res
      .status(500)
      .json({ error: "Image upload failed", detail: err.message });
  }
};

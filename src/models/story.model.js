import mongoose from "mongoose";

const storySchema = new mongoose.Schema(
  {
    // Either a user OR an admin will post the story
    postedByUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    postedByAdmin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },

    contentUrl: { type: String, required: true },
    contentType: {
      type: String,
      enum: ["image", "video", "text"],
      required: true,
    },

    caption: { type: String, default: "" },

    // Roles who should see it
    visibleToRoles: {
      type: [String],
      enum: ["anonymous", "student", "alumni"],
      default: [],
    },

    isApproved: { type: Boolean, default: false },

    expiresAt: { type: Date, required: true },

    isArchived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Optional: auto-remove expired stories after 48h
storySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Story", storySchema);

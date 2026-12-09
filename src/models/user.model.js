import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // 🔹 Common for All Roles
    name: { type: String, trim: true, default: "" },
    phone: { type: String, required: true, unique: true, trim: true },
    dob: { type: Date, default: null },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      default: "other",
    },
    profileImage: { type: String, default: "" },
    bio: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
    deviceToken: { type: String, default: "" },

    // 🔹 Role Assignment
    role: {
      type: String,
      enum: ["anonymous", "student", "alumni"],
      default: "anonymous",
    },

    // 🔸 Student Fields (when role === "student")
    university: { type: String, default: "", trim: true },
    program: { type: String, default: "", trim: true },
    branch: { type: String, default: "", trim: true },
    state: { type: String, default: "", trim: true },
    district: { type: String, default: "", trim: true },

    // 🔸 Alumni Fields (when role === "alumni")
    passingYear: { type: Number, default: null },
    currentStatus: { type: String, default: "", trim: true },
    workingIn: { type: String, default: "", trim: true },
    linkedin: { type: String, default: "", trim: true },

    // 🔹 Optional Reference (for linking to detailed profiles)
    studentRef: { type: mongoose.Schema.Types.ObjectId, ref: "StudentInfo" },
    alumniRef: { type: mongoose.Schema.Types.ObjectId, ref: "AlumniInfo" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);

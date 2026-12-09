import User from "../../models/user.model.js";

/**
 * @desc    Get current user profile (role-based filtering)
 * @route   GET /api/user/me
 * @access  Private (token required)
 */
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-__v");
    if (!user) return res.status(404).json({ error: "User not found" });

    const baseData = {
      _id: user._id,
      name: user.name,
      phone: user.phone,
      dob: user.dob,
      gender: user.gender,
      profileImage: user.profileImage,
      bio: user.bio,
      role: user.role,
      isVerified: user.isVerified,
      deviceToken: user.deviceToken,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    let roleData = {};

    if (user.role === "student") {
      roleData = {
        university: user.university,
        program: user.program,
        branch: user.branch,
        state: user.state,
        district: user.district,
      };
    }

    if (user.role === "alumni") {
      roleData = {
        passingYear: user.passingYear,
        currentStatus: user.currentStatus,
        workingIn: user.workingIn,
        linkedin: user.linkedin,
      };
    }

    res.json({ ...baseData, ...roleData });
  } catch (err) {
    console.error("Get user error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @desc    Update user profile with optional image upload (folder based)
 * @route   PUT /api/user/update
 * @access  Private (token required)
 */

export const updateUserProfile = async (req, res) => {
  try {
    const {
      name,
      dob,
      gender,
      bio,
      role,
      university,
      program,
      branch,
      state,
      district,
      passingYear,
      currentStatus,
      workingIn,
      linkedin,
    } = req.body;

    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    // ✅ Only allow role change from anonymous
    if (user.role === "anonymous" && role && role !== "anonymous") {
      user.role = role;
    }

    // ✅ Base fields
    user.name = name || user.name;
    user.dob = dob || user.dob;
    user.gender = gender || user.gender;
    user.bio = bio || user.bio;

    // ✅ Inject profileImage from S3 middleware (if any)
    if (req.body.profileImage) {
      user.profileImage = req.body.profileImage;
    }

    // ✅ Role-based updates
    if (user.role === "student") {
      user.university = university || user.university;
      user.program = program || user.program;
      user.branch = branch || user.branch;
      user.state = state || user.state;
      user.district = district || user.district;
    } else if (user.role === "alumni") {
      user.passingYear = passingYear || user.passingYear;
      user.currentStatus = currentStatus || user.currentStatus;
      user.workingIn = workingIn || user.workingIn;
      user.linkedin = linkedin || user.linkedin;
    }

    // ✅ Save updated user
    const updated = await user.save();

    res.json({
      message: "Profile updated",
      user: updated,
    });
  } catch (err) {
    console.error("Update user error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

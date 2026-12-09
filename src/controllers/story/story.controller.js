import Story from "../../models/story.model.js";

/**
 * @route   POST /api/story/user
 * @desc    User creates a story (requires admin approval)
 */
export const createUserStory = async (req, res) => {
  try {
    const { contentUrl, contentType, caption } = req.body;

    if (!contentUrl || !contentType) {
      return res
        .status(400)
        .json({ error: "contentUrl and contentType are required" });
    }

    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000); // 48 hours

    const story = await Story.create({
      postedByUser: req.user.userId,
      contentUrl,
      contentType,
      caption,
      expiresAt,
      isApproved: false,
    });

    res.status(201).json({ message: "Story submitted for approval", story });
  } catch (err) {
    console.error("createUserStory error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @route   POST /api/story/admin
 * @desc    Admin creates a story (auto-approved)
 */
export const createAdminStory = async (req, res) => {
  try {
    const { contentUrl, contentType, caption, visibleToRoles } = req.body;

    if (!contentUrl || !contentType || !visibleToRoles?.length) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000);

    const story = await Story.create({
      postedByAdmin: req.admin.id,
      contentUrl,
      contentType,
      caption,
      visibleToRoles,
      expiresAt,
      isApproved: true,
    });

    res.status(201).json({ message: "Admin story published", story });
  } catch (err) {
    console.error("createAdminStory error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @route   PATCH /api/admin/story/:id/approve
 * @desc    Admin approves a user's story and sets visibility
 */
export const approveStory = async (req, res) => {
  try {
    const { visibleToRoles } = req.body;
    const story = await Story.findById(req.params.id);

    if (!story) return res.status(404).json({ error: "Story not found" });

    story.isApproved = true;
    story.visibleToRoles = visibleToRoles || [];
    await story.save();

    res.json({ message: "Story approved", story });
  } catch (err) {
    console.error("approveStory error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @route   GET /api/story/visible
 * @desc    Fetch stories visible to the logged-in user's role
 */
export const getVisibleStories = async (req, res) => {
  try {
    // Get role from token, fallback to 'anonymous'
    const userRole = req.user?.role || "anonymous";

    const stories = await Story.find({
      isApproved: true,
      isArchived: false,
      expiresAt: { $gt: new Date() },
      visibleToRoles: { $in: [userRole] }, // ✅ only show if user's role is allowed
    })
      .sort({ createdAt: -1 })
      .populate("postedByUser", "name profileImage")
      .populate("postedByAdmin", "email");

    res.json({ stories });
  } catch (err) {
    console.error("getVisibleStories error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @route   DELETE /api/story/:id
 * @desc    User deletes their own story
 */
export const deleteUserStory = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) return res.status(404).json({ error: "Story not found" });

    if (story.postedByUser?.toString() !== req.user.userId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    story.isArchived = true;
    await story.save();

    res.json({ message: "Story deleted" });
  } catch (err) {
    console.error("deleteUserStory error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @route   DELETE /api/admin/story/:id
 * @desc    Admin deletes any story
 */
export const deleteAdminStory = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) return res.status(404).json({ error: "Story not found" });

    story.isArchived = true;
    await story.save();

    res.json({ message: "Story deleted by admin" });
  } catch (err) {
    console.error("deleteAdminStory error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

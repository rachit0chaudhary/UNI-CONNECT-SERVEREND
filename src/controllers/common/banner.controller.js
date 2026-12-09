import Banner from "../../models/banner.model.js";

/**
 * Create a new banner
 * POST /api/admin/banner
 */

export const createBanner = async (req, res) => {
  try {
    const { title, link, position, category } = req.body;
    const image = req.body.profileImage; // S3 URL injected by middleware

    if (!title || !image) {
      return res.status(400).json({ error: "Title and image are required" });
    }

    // Optional: enforce category must be 'banner_images'
    if (category && category !== "banner_images") {
      return res.status(400).json({ error: "Invalid category" });
    }

    const banner = await Banner.create({
      title,
      image,
      link,
      position,
    });

    res.status(201).json({ message: "Banner created", banner });
  } catch (err) {
    console.error("Create banner error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * Get all active banners (for home screen)
 * GET /api/banners
 */
export const getActiveBanners = async (req, res) => {
  try {
    const banners = await Banner.find({ isActive: true })
      .sort({ position: 1 })
      .select("title image link");

    res.json({ banners });
  } catch (err) {
    console.error("Fetch banners error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * Toggle banner isActive status
 * PATCH /api/admin/banner/:id/toggle
 */
export const toggleBannerStatus = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ error: "Banner not found" });

    banner.isActive = !banner.isActive;
    await banner.save();

    res.json({ message: "Banner status updated", isActive: banner.isActive });
  } catch (err) {
    console.error("Toggle banner error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * Delete a banner
 * DELETE /api/admin/banner/:id
 */
export const deleteBanner = async (req, res) => {
  try {
    const deleted = await Banner.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Banner not found" });

    res.json({ message: "Banner deleted successfully" });
  } catch (err) {
    console.error("Delete banner error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

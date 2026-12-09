import { findUserByPhone } from "../../repositories/user.repository.js";
import {
  verifyOtp,
  deleteOtp,
  generateAndSaveOtp,
} from "../../repositories/otp.repository.js";
import { generateToken } from "../../middlewares/auth.middleware.js";

/**
 * Send OTP for login
 */
export const sendLoginOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    console.log(req.body, "hit");
    if (!phone) {
      return res.status(400).json({ message: "Phone number is required." });
    }

    const user = await findUserByPhone(phone);
    if (!user || !user.isVerified) {
      return res
        .status(404)
        .json({ message: "Account not found or not verified." });
    }

    const otp = await generateAndSaveOtp(phone);

    // TODO: Replace with actual SMS gateway logic
    console.log(`🔐 Login OTP for ${phone}: ${otp}`);

    return res.status(200).json({ message: "OTP sent for login." });
  } catch (err) {
    console.error("sendLoginOtp error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
};

/**
 * Verify OTP and login
 */
export const verifyLoginOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    console.log(req.body, "hit");

    if (!phone || !otp) {
      return res.status(400).json({ message: "Phone and OTP are required." });
    }

    const isValid = await verifyOtp(phone, otp);
    if (!isValid) {
      return res.status(401).json({ message: "Invalid or expired OTP." });
    }

    const user = await findUserByPhone(phone);
    if (!user || !user.isVerified) {
      return res
        .status(404)
        .json({ message: "Account not found or not verified." });
    }

    await deleteOtp(phone); // Optional: remove OTP

    const token = generateToken({ userId: user._id, role: user.role });

    return res.status(200).json({
      message: "Login successful via OTP.",
      token,
      user,
    });
  } catch (err) {
    console.error("verifyLoginOtp error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
};

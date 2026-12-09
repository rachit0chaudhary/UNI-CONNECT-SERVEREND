import {
  generateAndSaveOtp,
  verifyOtp,
  deleteOtp,
} from "../../repositories/otp.repository.js";
import {
  createUser,
  findUserByPhone,
} from "../../repositories/user.repository.js";
import { generateToken } from "../../config/jwt.config.js";

/**
 * Send OTP to phone number
 */
export const sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Phone number is required." });
    }

    const otp = await generateAndSaveOtp(phone);

    // TODO: Replace with real SMS service
    console.log(`OTP for ${phone}: ${otp}`);

    return res.status(200).json({
      message: "OTP sent successfully.",
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

/**
 * Verify OTP and register user
 */
export const verifyOtpAndRegister = async (req, res) => {
  try {
    const { phone, otp, name, dob, gender } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ message: "Phone and OTP are required." });
    }

    // Step 1: Verify OTP
    const isValid = await verifyOtp(phone, otp);
    if (!isValid) {
      return res.status(401).json({ message: "Invalid or expired OTP." });
    }

    // Step 2: Find user by phone
    let user = await findUserByPhone(phone);

    // Step 3: If already verified, return conflict
    if (user && user.isVerified) {
      return res
        .status(409)
        .json({ message: "Account already exists. Please login." });
    }

    // Step 4: If new user, create
    if (!user) {
      user = await createUser({
        phone,
        name: name || "",
        dob,
        gender,
        isVerified: true,
        role: "student",
      });
    }

    // Step 5: If user exists but not verified, update it
    if (user && !user.isVerified) {
      user.isVerified = true;
      await user.save();
    }

    // Step 6: Delete OTP
    await deleteOtp(phone);

    // Step 7: Generate JWT
    const token = generateToken({ userId: user._id, role: user.role });

    return res.status(200).json({
      message: "OTP verified successfully.",
      token,
      user,
    });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

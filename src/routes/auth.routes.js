import express from "express";

// Login controllers
import {
  sendLoginOtp, // POST /login
  verifyLoginOtp, // POST /verify-otp/login
} from "../controllers/auth/login.controller.js";

// Registration controllers
import {
  sendOtp, // POST /send-otp (for new user)
  verifyOtpAndRegister, // POST /verify-otp
} from "../controllers/auth/register.controller.js";

const router = express.Router();

/**
 * =====================
 * 🔐 Login Flow
 * =====================
 */

/**
 * @route   POST /api/auth/login
 * @desc    Send OTP for existing verified user (login)
 */
router.post("/login", sendLoginOtp);

/**
 * @route   POST /api/auth/verify-otp/login
 * @desc    Login user using phone + OTP
 */
router.post("/verify-otp/login", verifyLoginOtp);

/**
 * =====================
 * 📝 Registration Flow
 * =====================
 */

/**
 * @route   POST /api/auth/send-otp
 * @desc    Send OTP for new user registration
 */
router.post("/send-otp", sendOtp);

/**
 * @route   POST /api/auth/verify-otp
 * @desc    Register a new user using phone + OTP
 */
router.post("/verify-otp", verifyOtpAndRegister);

export default router;

import OTP from "../models/otp.model.js";
import crypto from "crypto";

export const generateAndSaveOtp = async (phone) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");
  await OTP.findOneAndUpdate(
    { phone },
    { otp: hashedOtp, createdAt: new Date() },
    { upsert: true }
  );
  return otp;
};

export const verifyOtp = async (phone, enteredOtp) => {
  const hashed = crypto.createHash("sha256").update(enteredOtp).digest("hex");
  return (await OTP.findOne({ phone, otp: hashed })) !== null;
};

export const deleteOtp = async (phone) => await OTP.deleteOne({ phone });

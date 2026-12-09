import jwt from "jsonwebtoken";

/**
 * Generate JWT Token
 * @param {Object} payload - userId, role, etc.
 * @param {String} expiresIn - token lifetime (default: 7d)
 * @returns {String} JWT token
 */
export const generateToken = (payload, expiresIn = "7d") => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
};

/**
 * Middleware: Verify JWT Token
 * Attach `req.user` if valid
 */
export const verifyTokenMiddleware = (req, res, next) => {
  console.log("clcicked");
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Authorization header missing or malformed." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { userId, role }
    next();
  } catch (err) {
    console.error("JWT Verification Failed:", err.message);
    return res.status(403).json({ message: "Invalid or expired token." });
  }
};

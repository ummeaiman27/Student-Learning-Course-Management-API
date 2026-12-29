
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check if token is provided
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided.",
      error: {
        code: "MISSING_TOKEN"
      }
    });
  }

  const token = authHeader.split(" ")[1];

  let decoded;

  // Verify JWT token
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
      error: {
        code: "INVALID_TOKEN"
      }
    });
  }

  try {
    // Find authenticated user
    const user = await User.findById(decoded.id).select("-passwordHash");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found.",
        error: {
          code: "USER_NOT_FOUND"
        }
      });
    }

    // Check account status
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account is inactive.",
        error: {
          code: "ACCOUNT_INACTIVE"
        }
      });
    }

    req.user = user;

    next();

  } catch (error) {
    next(error);
  }
};

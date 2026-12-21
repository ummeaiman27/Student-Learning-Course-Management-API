import mongoose from "mongoose";

export const validateObjectId = (paramName = "id") => {
  return (req, res, next) => {
    const id = req.params[paramName];

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${paramName} format`,
        error: {
          code: "INVALID_ID"
        }
      });
    }

    next();
  };
};
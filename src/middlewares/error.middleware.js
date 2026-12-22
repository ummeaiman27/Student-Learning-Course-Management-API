export const errorHandler = (err, req, res, next) => {
  // Duplicate key error
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate value already exists",
      error: {
        code: "DUPLICATE_KEY"
      }
    });
  }

  // Invalid MongoDB ObjectId / Cast error
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
      error: {
        code: "INVALID_ID"
      }
    });
  }

  
  const status = err.statusCode || 500;

  // Hide internal server error details
  if (status >= 500) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: {
        code: "INTERNAL_ERROR"
      }
    });
  }

  // Client errors (400, 401, 403, 404, etc.)
  return res.status(status).json({
    success: false,
    message: err.message || "Request failed",
    error: {
      code: err.code || "REQUEST_ERROR"
    }
  });
};
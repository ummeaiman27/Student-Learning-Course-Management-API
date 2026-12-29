
export const errorHandler = (err, req, res, next) => {

  // If response has already been sent
  if (res.headersSent) {
    return next(err);
  }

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

  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Database validation failed",
      error: {
        code: "VALIDATION_ERROR",
        details: Object.values(err.errors).map(
          (error) => error.message
        )
      }
    });
  }

  // Invalid JSON request body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON format",
      error: {
        code: "INVALID_JSON"
      }
    });
  }

  // Determine HTTP status
  const status = err.statusCode || err.status || 500;

  // Internal server errors
  if (status >= 500 || status < 400) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: {
        code: "INTERNAL_ERROR"
      }
    });
  }

  // Other client errors
  return res.status(status).json({
    success: false,
    message: err.message || "Request failed",
    error: {
      code: err.code || "REQUEST_ERROR"
    }
  });
};

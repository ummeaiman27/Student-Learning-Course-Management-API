
export const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;

  return res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error",
    error: { code: err.code || "INTERNAL_ERROR" }
  });
};

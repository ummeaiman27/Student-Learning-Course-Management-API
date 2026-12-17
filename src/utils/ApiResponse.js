
export const ApiResponse = (res, statusCode, message, data = null, pagination = null) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    pagination
  });
};


export const authorize = (...roles) => {
  return (req, res, next) => {

    // Check user role
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to perform this action.",
        error: {
          code: "FORBIDDEN"
        }
      });
    }

    next();
  };
};


export const validate = (schema, property = "body") => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      convert: true
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: {
          code: "VALIDATION_ERROR",
          details: error.details.map(
            (detail) => detail.message
          )
        }
      });
    }

    if (property === "body") {
      req.body = value;
    } else if (property === "query") {
      req.validatedQuery = value;
    }

    next();
  };
};

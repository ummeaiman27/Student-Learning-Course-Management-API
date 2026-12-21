import Joi from "joi";

export const createCourseValidation = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().min(10).required(),
  status: Joi.string().valid("draft", "published", "archived")
});

export const updateCourseValidation = Joi.object({
  title: Joi.string().min(3).max(100),
  description: Joi.string().min(10),
  isPublished: Joi.boolean(),
  status: Joi.string().valid("draft", "published", "archived")
}).min(1);

// Course listing query validation
export const getCoursesQueryValidation = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  search: Joi.string().trim().max(100).allow(""),
  instructorId: Joi.string().hex().length(24),
  isPublished: Joi.string().valid("true", "false"),
  sortBy: Joi.string().valid("createdAt", "updatedAt", "title").default("createdAt"),
  order: Joi.string().valid("asc", "desc").default("desc")
});
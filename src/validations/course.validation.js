
import Joi from "joi";

export const createCourseValidation = Joi.object({
  title: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required(),

  description: Joi.string()
    .trim()
    .min(10)
    .required(),

  status: Joi.string()
    .valid("draft", "published", "archived")
    .default("draft")
});

export const updateCourseValidation = Joi.object({
  title: Joi.string()
    .trim()
    .min(3)
    .max(100),

  description: Joi.string()
    .trim()
    .min(10),

  status: Joi.string()
    .valid("draft", "published", "archived")
}).min(1);

// Course listing query validation
export const getCoursesQueryValidation = Joi.object({
  page: Joi.number()
    .integer()
    .min(1)
    .default(1),

  limit: Joi.number()
    .integer()
    .min(1)
    .max(50)
    .default(10),

  search: Joi.string()
    .trim()
    .max(100)
    .allow(""),

  instructorId: Joi.string()
    .hex()
    .length(24),

  status: Joi.string()
    .valid("draft", "published", "archived"),

  sortBy: Joi.string()
    .valid("createdAt", "updatedAt", "title")
    .default("createdAt"),

  order: Joi.string()
    .valid("asc", "desc")
    .default("desc")
});

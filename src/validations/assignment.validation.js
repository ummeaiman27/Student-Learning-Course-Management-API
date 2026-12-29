
import Joi from "joi";

// Old API validation
export const createAssignmentValidation = Joi.object({
  courseId: Joi.string()
    .hex()
    .length(24)
    .required(),

  title: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required(),

  description: Joi.string()
    .trim()
    .min(5)
    .required(),

  maxMarks: Joi.number()
    .integer()
    .min(1)
    .required(),

  dueDate: Joi.date()
    .greater("now")
    .required()
});

// New API validation as per teacher's PDF
export const createCourseAssignmentValidation = Joi.object({
  title: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required(),

  description: Joi.string()
    .trim()
    .min(5)
    .required(),

  maxMarks: Joi.number()
    .integer()
    .min(1)
    .required(),

  dueDate: Joi.date()
    .greater("now")
    .required()
});

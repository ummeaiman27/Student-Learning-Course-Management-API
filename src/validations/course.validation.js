import Joi from "joi";

export const createCourseValidation = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().min(10).required()
});

export const updateCourseValidation = Joi.object({
  title: Joi.string().min(3).max(100),
  description: Joi.string().min(10),
  isPublished: Joi.boolean()
}).min(1);
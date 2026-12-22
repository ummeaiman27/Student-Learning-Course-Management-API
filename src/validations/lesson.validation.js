import Joi from "joi";

export const createLessonValidation = Joi.object({
  title: Joi.string().min(3).max(100).required(),

  content: Joi.string().min(5).required(),

  position: Joi.number().integer().min(1).required()
}); 

import Joi from "joi";

export const createLessonValidation = Joi.object({
  title: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required(),

  content: Joi.string()
    .trim()
    .min(5)
    .required(),

  position: Joi.number()
    .integer()
    .min(1)
    .required()
});

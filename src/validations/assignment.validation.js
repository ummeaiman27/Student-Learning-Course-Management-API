import Joi from "joi";

export const createAssignmentValidation = Joi.object({
  courseId: Joi.string().hex().length(24).required(),
  title: Joi.string().min(3).max(100).required(),
  dueDate: Joi.date().greater("now").required()
});
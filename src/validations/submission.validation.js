import Joi from "joi";

export const submitAssignmentValidation = Joi.object({
  assignmentId: Joi.string().hex().length(24).required(),
  content: Joi.string().min(5).required()
});

export const reviewSubmissionValidation = Joi.object({
  marks: Joi.number().min(0).max(100).required(),
  feedback: Joi.string().allow("").required()
});
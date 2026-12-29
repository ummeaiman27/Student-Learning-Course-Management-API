
import Joi from "joi";

// Existing API validation
export const submitAssignmentValidation = Joi.object({
  assignmentId: Joi.string()
    .hex()
    .length(24)
    .required(),

  content: Joi.string()
    .trim()
    .min(5)
    .required()
});

// PDF API validation
export const submitAssignmentByIdValidation = Joi.object({
  content: Joi.string()
    .trim()
    .min(5)
    .required()
});

export const reviewSubmissionValidation = Joi.object({
  marks: Joi.number()
    .min(0)
    .required(),

  feedback: Joi.string()
    .trim()
    .allow("")
    .required()
});

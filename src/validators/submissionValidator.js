const Joi = require('joi');

const objectIdSchema = Joi.string()
    .hex()
    .length(24)
    .required();

const createSubmissionSchema = Joi.object({
    content: Joi.string()
        .trim()
        .min(10)
        .required()
});

const assignmentIdParamSchema = Joi.object({
    assignmentId: objectIdSchema
});

const reviewSubmissionSchema = Joi.object({
    marks: Joi.number()
        .min(0)
        .required(),

    feedback: Joi.string()
        .trim()
        .allow('')
        .optional()
});

const submissionIdParamSchema = Joi.object({
    submissionId: objectIdSchema
});

module.exports = {
    createSubmissionSchema,
    assignmentIdParamSchema,
    reviewSubmissionSchema,
    submissionIdParamSchema
};
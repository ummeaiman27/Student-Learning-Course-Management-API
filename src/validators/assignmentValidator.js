const Joi = require('joi');

const objectIdSchema = Joi.string()
    .hex()
    .length(24)
    .required();

const createAssignmentSchema = Joi.object({
    courseId: objectIdSchema,

    lessonId: objectIdSchema,

    title: Joi.string()
        .trim()
        .min(3)
        .required(),

    description: Joi.string()
        .trim()
        .min(10)
        .required(),

    dueDate: Joi.date()
        .iso()
        .required(),

    totalMarks: Joi.number()
        .positive()
        .required()
});


const courseIdParamSchema = Joi.object({
    courseId: objectIdSchema
});

module.exports = {
    createAssignmentSchema,
    courseIdParamSchema
};
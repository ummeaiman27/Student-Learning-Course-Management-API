const Joi = require('joi');

const objectIdSchema = Joi.string()
    .hex()
    .length(24)
    .required();

const createLessonSchema = Joi.object({
    courseId: objectIdSchema,

    title: Joi.string()
        .trim()
        .min(3)
        .required(),

    content: Joi.string()
        .trim()
        .min(10)
        .required(),

    videoUrl: Joi.string()
        .trim()
        .uri()
        .allow(''),

    order: Joi.number()
        .integer()
        .min(1)
        .required()
});


const courseIdParamSchema = Joi.object({
    courseId: objectIdSchema
});

module.exports = {
    createLessonSchema,
    courseIdParamSchema
};
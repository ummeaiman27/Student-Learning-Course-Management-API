const Joi = require('joi');

const createCourseSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(3)
        .required(),

    description: Joi.string()
        .trim()
        .min(10)
        .required(),

    instructor: Joi.string()
        .trim()
        .required()
});

const updateCourseSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(3),

    description: Joi.string()
        .trim()
        .min(10),

    instructor: Joi.string()
        .trim()
})
    .min(1)
    .messages({
        'object.min': 'Please provide at least one field to update'
    });

const courseIdParamSchema = Joi.object({
    id: Joi.string()
        .hex()
        .length(24)
        .required()
});

module.exports = {
    createCourseSchema,
    updateCourseSchema,
    courseIdParamSchema
};
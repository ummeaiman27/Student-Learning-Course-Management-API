const Joi = require('joi');

const objectIdSchema = Joi.string()
    .hex()
    .length(24)
    .required();


const enrollInCourseSchema = Joi.object({
    courseId: objectIdSchema
});

const courseIdParamSchema = Joi.object({
    courseId: objectIdSchema
});

module.exports = {
    enrollInCourseSchema,
    courseIdParamSchema
};
const Joi = require('joi');

const objectIdSchema = Joi.string()
    .hex()
    .length(24)
    .required();

const progressParamsSchema = Joi.object({
    courseId: objectIdSchema,
    lessonId: objectIdSchema
});

module.exports = {
    progressParamsSchema
};
const Joi = require('joi');

const updateProfileSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2),

    email: Joi.string()
        .trim()
        .email()
}).min(1);

module.exports = {
    updateProfileSchema
};
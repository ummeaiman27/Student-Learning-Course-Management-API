
import Joi from "joi";

// Register validation
export const registerValidation = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required(),

  email: Joi.string()
    .trim()
    .email()
    .lowercase()
    .required(),

  password: Joi.string()
    .min(6)
    .max(128)
    .required()
});

// Login validation
export const loginValidation = Joi.object({
  email: Joi.string()
    .trim()
    .email()
    .lowercase()
    .required(),

  password: Joi.string()
    .required()
});

import Joi from "joi";

// Register validation
export const registerValidation = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

// Login validation
export const loginValidation = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});
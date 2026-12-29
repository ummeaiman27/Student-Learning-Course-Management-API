
import Joi from "joi";

// Admin creates a user
export const createUserValidation = Joi.object({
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
    .required(),

  role: Joi.string()
    .valid("student", "instructor", "admin")
    .default("student")
});

// Admin updates a user
export const updateUserValidation = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .max(50),

  email: Joi.string()
    .trim()
    .email()
    .lowercase(),

  password: Joi.string()
    .min(6)
    .max(128),

  role: Joi.string()
    .valid("student", "instructor", "admin"),

  isActive: Joi.boolean()
}).min(1);

// User updates their own profile
export const updateMyProfileValidation = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .max(50),

  email: Joi.string()
    .trim()
    .email()
    .lowercase()
}).min(1);

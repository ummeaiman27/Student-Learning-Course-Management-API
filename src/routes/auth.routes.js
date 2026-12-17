
import express from "express";

import {
  register,
  login,
  getMe
} from "../controllers/auth.controller.js";

import {
  registerValidation,
  loginValidation
} from "../validations/auth.validation.js";

import { validate } from "../middlewares/validate.middleware.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/register",
  validate(registerValidation),
  register
);

router.post(
  "/login",
  validate(loginValidation),
  login
);

router.get(
  "/me",
  protect,
  getMe
);

export default router;

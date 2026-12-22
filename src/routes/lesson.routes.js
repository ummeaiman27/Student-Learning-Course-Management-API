import express from "express";

import {
  createLessonController,
  getLessonsByCourseController
} from "../controllers/lesson.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";
import { validateObjectId } from "../middlewares/validateObjectId.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";

import { createLessonValidation } from "../validations/lesson.validation.js";

const router = express.Router();

router.use(protect);

// Create lesson
router.post(
  "/:courseId/lessons",
  authorize("instructor"),
  validateObjectId("courseId"),
  validate(createLessonValidation),
  createLessonController
);

// Get lessons
router.get(
  "/:courseId/lessons",
  validateObjectId("courseId"),
  getLessonsByCourseController
);

export default router;
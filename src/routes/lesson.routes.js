import express from "express";

import {
  createLessonController,
  getLessonsByCourseController
} from "../controllers/lesson.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";
import { validateObjectId } from "../middlewares/validateObjectId.middleware.js";

const router = express.Router();

router.use(protect);

router.post(
  "/:courseId/lessons",
  authorize("instructor"),
  validateObjectId("courseId"),
  createLessonController
);

router.get(
  "/:courseId/lessons",
  validateObjectId("courseId"),
  getLessonsByCourseController
);

export default router;
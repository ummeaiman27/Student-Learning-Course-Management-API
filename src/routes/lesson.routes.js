import express from "express";

import {
  createLessonController,
  getLessonsByCourseController
} from "../controllers/lesson.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

const router = express.Router();

router.use(protect);

router.post(
  "/:courseId/lessons",
  authorize("instructor"),
  createLessonController
);

router.get(
  "/:courseId/lessons",
  getLessonsByCourseController
);

export default router;
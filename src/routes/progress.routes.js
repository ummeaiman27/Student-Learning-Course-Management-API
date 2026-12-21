import express from "express";

import {
  getMyProgressController,
  getCourseProgressController,
  markLessonCompletedController
} from "../controllers/progress.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";
import { validateObjectId } from "../middlewares/validateObjectId.middleware.js";

const router = express.Router();

router.use(protect);
router.use(authorize("student"));

router.get("/my", getMyProgressController);

router.get(
  "/:courseId",
  validateObjectId("courseId"),
  getCourseProgressController
);

router.patch(
  "/:courseId/lessons/:lessonId/complete",
  validateObjectId("courseId"),
  validateObjectId("lessonId"),
  markLessonCompletedController
);

export default router;
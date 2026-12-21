import express from "express";

import {
  createCourseController,
  getAllCoursesController,
  getCourseByIdController,
  updateCourseController,
  deleteCourseController
} from "../controllers/course.controller.js";

import { enrollStudentController } from "../controllers/enrollment.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";
import { validateObjectId } from "../middlewares/validateObjectId.middleware.js";

import {
  createCourseValidation,
  updateCourseValidation,
  getCoursesQueryValidation
} from "../validations/course.validation.js";

import { validate } from "../middlewares/validate.middleware.js";

const router = express.Router();

router.use(protect);

router.post(
  "/",
  authorize("instructor"),
  validate(createCourseValidation),
  createCourseController
);

router.get(
  "/",
  validate(getCoursesQueryValidation, "query"),
  getAllCoursesController
);

router.get(
  "/:id",
  validateObjectId(),
  getCourseByIdController
);

router.post(
  "/:id/enroll",
  authorize("student"),
  validateObjectId(),
  enrollStudentController
);

router.patch(
  "/:id",
  authorize("instructor"),
  validateObjectId(),
  validate(updateCourseValidation),
  updateCourseController
);

router.delete(
  "/:id",
  authorize("instructor"),
  validateObjectId(),
  deleteCourseController
);

export default router;
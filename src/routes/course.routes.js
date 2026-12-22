import express from "express";

import {
  createCourseController,
  getAllCoursesController,
  getCourseByIdController,
  updateCourseController,
  deleteCourseController
} from "../controllers/course.controller.js";

import { enrollStudentController } from "../controllers/enrollment.controller.js";

import {
  createAssignmentController,
  getCourseAssignmentsController
} from "../controllers/assignment.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";
import { validateObjectId } from "../middlewares/validateObjectId.middleware.js";

import {
  createCourseValidation,
  updateCourseValidation,
  getCoursesQueryValidation
} from "../validations/course.validation.js";

import {
  createCourseAssignmentValidation
} from "../validations/assignment.validation.js";

import { validate } from "../middlewares/validate.middleware.js";

const router = express.Router();

router.use(protect);

// Create course
router.post(
  "/",
  authorize("instructor"),
  validate(createCourseValidation),
  createCourseController
);

// Get all courses
router.get(
  "/",
  validate(getCoursesQueryValidation, "query"),
  getAllCoursesController
);

// Create assignment for a course (PDF endpoint)
router.post(
  "/:id/assignments",
  authorize("instructor"),
  validateObjectId(),
  validate(createCourseAssignmentValidation),
  createAssignmentController
);

// Get course assignments (PDF endpoint)
router.get(
  "/:id/assignments",
  validateObjectId(),
  getCourseAssignmentsController
);

// Enroll student
router.post(
  "/:id/enroll",
  authorize("student"),
  validateObjectId(),
  enrollStudentController
);

// Get course by ID
router.get(
  "/:id",
  validateObjectId(),
  getCourseByIdController
);

// Update course
router.patch(
  "/:id",
  authorize("instructor"),
  validateObjectId(),
  validate(updateCourseValidation),
  updateCourseController
);

// Delete course
router.delete(
  "/:id",
  authorize("instructor"),
  validateObjectId(),
  deleteCourseController
);

export default router;
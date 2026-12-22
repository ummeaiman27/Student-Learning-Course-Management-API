import express from "express";

import {
  createAssignmentController,
  getAssignmentByIdController,
  getCourseAssignmentsController
} from "../controllers/assignment.controller.js";

import {
  submitAssignmentController,
  getAssignmentSubmissionsController
} from "../controllers/submission.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

import {
  createAssignmentValidation
} from "../validations/assignment.validation.js";

import {
  submitAssignmentByIdValidation
} from "../validations/submission.validation.js";

import { validate } from "../middlewares/validate.middleware.js";
import { validateObjectId } from "../middlewares/validateObjectId.middleware.js";

const router = express.Router();

router.use(protect);

// Create assignment (existing API)
router.post(
  "/",
  authorize("instructor"),
  validate(createAssignmentValidation),
  createAssignmentController
);

// PDF: Student submits assignment
router.post(
  "/:id/submissions",
  authorize("student"),
  validateObjectId(),
  validate(submitAssignmentByIdValidation),
  submitAssignmentController
);

// PDF: Instructor views assignment submissions
router.get(
  "/:id/submissions",
  authorize("instructor"),
  validateObjectId(),
  getAssignmentSubmissionsController
);

// Get assignments of a course (existing API)
router.get(
  "/course/:courseId",
  validateObjectId("courseId"),
  getCourseAssignmentsController
);

// Get assignment by ID
router.get(
  "/:id",
  validateObjectId(),
  getAssignmentByIdController
);

export default router;
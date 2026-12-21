
import express from "express";

import {
  submitAssignmentController,
  reviewSubmissionController,
  getAssignmentSubmissionsController,
  getMyResultsController
} from "../controllers/submission.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

import { validateObjectId } from "../middlewares/validateObjectId.middleware.js";


import {
  submitAssignmentValidation,
  reviewSubmissionValidation
} from "../validations/submission.validation.js";

import { validate } from "../middlewares/validate.middleware.js";

const router = express.Router();

router.use(protect);

// Student submits assignment
router.post(
  "/",
  authorize("student"),
  validate(submitAssignmentValidation),
  submitAssignmentController
);

// Instructor views assignment submissions
router.get(
  "/assignment/:assignmentId",
  authorize("instructor"),
  validateObjectId("assignmentId"),
  getAssignmentSubmissionsController
);

// Student views their own results
router.get(
  "/my-results",
  authorize("student"),
  getMyResultsController
);



// Instructor reviews submission
router.patch(
  "/:id/review",
  authorize("instructor"),
  validateObjectId(),
  validate(reviewSubmissionValidation),
  reviewSubmissionController
);

export default router;


import express from "express";

import {
  submitAssignmentController,
  reviewSubmissionController
} from "../controllers/submission.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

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

// Instructor reviews submission
router.patch(
  "/:id/review",
  authorize("instructor"),
  validate(reviewSubmissionValidation),
  reviewSubmissionController
);

export default router;


import express from "express";

import {
  createAssignmentController,
  getAssignmentByIdController
} from "../controllers/assignment.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

import { createAssignmentValidation } from "../validations/assignment.validation.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = express.Router();

router.use(protect);

// Only instructors can create assignments
router.post(
  "/",
  authorize("instructor"),
  validate(createAssignmentValidation),
  createAssignmentController
);

// Get assignment by ID
router.get(
  "/:id",
  getAssignmentByIdController
);

export default router;

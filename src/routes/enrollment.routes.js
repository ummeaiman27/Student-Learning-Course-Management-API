import express from "express";

import {
  getMyCoursesController
} from "../controllers/enrollment.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

const router = express.Router();

router.use(protect);

router.get(
  "/my-courses",
  authorize("student"),
  getMyCoursesController
);

export default router;
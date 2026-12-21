import express from "express";

import {
  createUserController,
  getAllUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
  getMyProfileController,
  updateMyProfileController
} from "../controllers/user.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";
import { validateObjectId } from "../middlewares/validateObjectId.middleware.js";

const router = express.Router();

router.use(protect);

router.get("/profile", getMyProfileController);
router.patch("/profile", updateMyProfileController);

router.use(authorize("admin"));

router.post("/", createUserController);
router.get("/", getAllUsersController);

router.get("/:id", validateObjectId(), getUserByIdController);
router.patch("/:id", validateObjectId(), updateUserController);
router.delete("/:id", validateObjectId(), deleteUserController);

export default router;

import express from "express";

import {
  createUserController,
  getAllUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController
} from "../controllers/user.controller.js";

const router = express.Router();

// Create user
router.post("/", createUserController);

// Get all users
router.get("/", getAllUsersController);

// Get user by ID
router.get("/:id", getUserByIdController);

// Update user
router.patch("/:id", updateUserController);

// Delete user
router.delete("/:id", deleteUserController);

export default router;

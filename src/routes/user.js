import { Router } from "express";

import {
  createUser,
  updateUserById,
  updateUserByEmail,
  getAllUsers,
  deleteUserById,
  deleteUserByEmail,
  deleteAllUsers,
} from "../controllers/user.js";

const router = Router();

// POST /users - Create a new user
router.post("/", createUser);

// PUT /users/:id - Update user by id
router.put("/:id", updateUserById);

// PUT /users/email/:email - Update user by email
router.put("/email/:email", updateUserByEmail);

// GET /users - Retrieve all users
router.get("/", getAllUsers);

// DELETE /users/:id - Delete user by id
router.delete("/:id", deleteUserById);

// DELETE /users/email/:email - Delete user by email
router.delete("/email/:email", deleteUserByEmail);

// DELETE /users - Delete all users
// NOTE: This MUST be placed last or before the parameter routes to avoid confusion
// If you call '/users/email' it might be mistaken for DELETE /users/:id
router.delete("/", deleteAllUsers);

export default router;

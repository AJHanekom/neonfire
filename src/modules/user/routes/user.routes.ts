import { Router } from "express";
import auth from "../../../middleware/authentication.interceptor.ts";

import {
  createUser,
  updateUserById,
  updateUserByEmail,
  getAllUsers,
  deleteUserById,
  deleteUserByEmail,
  deleteAllUsers,
} from "../controllers/user.controller.ts";

const router = Router();

// GET routes
router.get("/", getAllUsers);
// router.get("/", auth.protect, getAllUsers);

// POST routes
router.post("/", createUser);

// PUT routes
router.put("/email/:email", updateUserByEmail);
router.put("/:id", updateUserById);

// DELETE routes
router.delete("/", deleteAllUsers);
router.delete("/email/:email", deleteUserByEmail);
router.delete("/:id", deleteUserById);

export default router;

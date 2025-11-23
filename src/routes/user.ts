import { Router } from "express";
import auth from "../middlewares/auth.ts";

import {
  createUser,
  updateUserById,
  updateUserByEmail,
  getAllUsers,
  deleteUserById,
  deleteUserByEmail,
  deleteAllUsers,
} from "../controllers/user.ts";

const router = Router();

// GET routes
router.get("/", auth.protect, getAllUsers);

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

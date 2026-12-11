
import express from "express";

import {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../controllers/room.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

const router = express.Router();

// Public routes
router.get("/", getRooms);
router.get("/:id", getRoomById);

// Protected admin routes
router.post(
  "/",
  protect,
  authorizeRoles("admin", "superadmin"),
  createRoom
);

router.patch(
  "/:id",
  protect,
  authorizeRoles("admin", "superadmin"),
  updateRoom
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("superadmin"),
  deleteRoom
);

export default router;

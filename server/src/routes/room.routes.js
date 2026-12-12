
import express from "express";

import {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  getPublicRoomAvailability,
} from "../controllers/room.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createRoomSchema,
  updateRoomSchema,
  roomIdSchema,
} from "../validators/room.validator.js";

const router = express.Router();

// Public routes
router.get("/availability", getPublicRoomAvailability);
router.get("/", getRooms);
router.get("/:id", validate(roomIdSchema), getRoomById);

// Admin and Superadmin routes
router.post(
  "/",
  protect,
  authorizeRoles("admin", "superadmin"),
  validate(createRoomSchema),
  createRoom
);  

router.patch(
  "/:id",
  protect,
  authorizeRoles("admin", "superadmin"),
  validate(updateRoomSchema),
  updateRoom
);

// Superadmin only
router.delete(
  "/:id",
  protect,
  authorizeRoles("superadmin"),
  validate(roomIdSchema),
  deleteRoom
);

export default router;

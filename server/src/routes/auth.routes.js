
import express from "express";
import { z } from "zod";

import {
  login,
  logout,
  getMe,
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

const router = express.Router();

// Login validation
const loginSchema = z.object({
  body: z.object({
    email: z.email("Please enter a valid email address"),
    password: z.string().min(1, "Password is required"),
  }),
  params: z.object({}),
  query: z.object({}),
});

// Admin Login
router.post("/login", validate(loginSchema), login);

// Admin Logout
router.post("/logout", protect, logout);

// Get Logged-in Admin
router.get("/me", protect, getMe);

export default router;

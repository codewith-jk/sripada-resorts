
import express from "express";
import rateLimit from "express-rate-limit";

import {
  customerSignup,
  customerLogin,
  customerGoogleLogin,
  getCustomerMe,
  customerLogout,
  updateCustomerProfile,
  forgotPassword,
  resetPassword,
} from "../controllers/customer-auth.controller.js";

import { protectCustomer } from "../middleware/customer-auth.middleware.js";

const router = express.Router();

// Login: maximum 10 attempts per 15 minutes per IP.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});

// Signup: separate limiter.
const signupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many signup attempts. Please try again later.",
  },
});

// Google login: separate limiter.
const googleLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many Google login attempts. Please try again later.",
  },
});

// Forgot/reset password: separate limiter.
const passwordResetLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many password reset attempts. Please try again later.",
  },
});

// Profile update: separate limiter.
const profileLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many profile update requests. Please try again later.",
  },
});

router.post("/signup", signupLimiter, customerSignup);
router.post("/login", loginLimiter, customerLogin);
router.post("/google", googleLimiter, customerGoogleLogin);

router.post("/forgot-password", passwordResetLimiter, forgotPassword);
router.post("/reset-password/:token", passwordResetLimiter, resetPassword);

router.get("/me", protectCustomer, getCustomerMe);
router.patch("/profile", protectCustomer, profileLimiter, updateCustomerProfile);
router.post("/logout", protectCustomer, customerLogout);

export default router;

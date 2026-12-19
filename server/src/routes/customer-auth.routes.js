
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

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Please try again later.",
  },
});

router.post("/signup", authLimiter, customerSignup);
router.post("/login", authLimiter, customerLogin);
router.post("/google", authLimiter, customerGoogleLogin);

router.post("/forgot-password", authLimiter, forgotPassword);
router.post("/reset-password/:token", authLimiter, resetPassword);

router.get("/me", protectCustomer, getCustomerMe);
router.patch("/profile", protectCustomer, authLimiter, updateCustomerProfile);
router.post("/logout", protectCustomer, customerLogout);

export default router;

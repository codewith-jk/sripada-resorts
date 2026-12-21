
import express from "express";

import {
  createPaymentOrder,
  verifyPayment,
} from "../controllers/payment.controller.js";

import { protectCustomer } from "../middleware/customer-auth.middleware.js";

const router = express.Router();

router.post("/create-order", protectCustomer, createPaymentOrder);
router.post("/verify", protectCustomer, verifyPayment);

export default router;

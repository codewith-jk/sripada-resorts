
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import paymentRoutes from "./routes/payment.routes.js";

// Routes
import authRoutes from "./routes/auth.routes.js";
import roomRoutes from "./routes/room.routes.js";
import customerAuthRoutes from "./routes/customer-auth.routes.js";

// Error Middleware
import {
  notFound,
  errorHandler,
} from "./middleware/error.middleware.js";


const app = express();

// =====================================
// SECURITY MIDDLEWARE
// =====================================

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// =====================================
// BODY PARSERS
// =====================================

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// =====================================
// REQUEST LOGGER
// =====================================

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// =====================================
// API RATE LIMITER
// =====================================

app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  })
);

// =====================================
// HEALTH CHECK
// =====================================

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SRIPADA RESORTS API is running",
  });
});

// =====================================
// API ROUTES
// =====================================

// Admin Authentication APIs
app.use("/api/v1/auth", authRoutes);

// Accommodation / Room APIs
app.use("/api/v1/rooms", roomRoutes);

// Customer Authentication APIs
app.use("/api/v1/customer-auth", customerAuthRoutes);

// Payment APIs
app.use("/api/v1/payments", paymentRoutes);

// =====================================
// 404 NOT FOUND
// =====================================

app.use(notFound);

// =====================================
// GLOBAL ERROR HANDLER
// =====================================

app.use(errorHandler);

export default app;

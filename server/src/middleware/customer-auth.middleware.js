
import jwt from "jsonwebtoken";
import Customer from "../models/Customer.model.js";

export const protectCustomer = async (req, res, next) => {
  try {
    // 1. Check JWT secret
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error("JWT_SECRET is missing in server environment.");

      return res.status(500).json({
        success: false,
        message: "Authentication service is not configured.",
      });
    }

    // 2. Get token from cookie or Authorization header
    let token = req.cookies?.sripada_customer_token;

    if (
      !token &&
      req.headers.authorization?.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.slice(7);
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login to continue.",
      });
    }

    // 3. Verify JWT token
    const decoded = jwt.verify(token, jwtSecret);

    if (!decoded.id || decoded.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Customer access only.",
      });
    }

    // 4. Find active customer
    const customer = await Customer.findById(decoded.id);

    if (!customer || !customer.isActive) {
      return res.status(401).json({
        success: false,
        message: "Customer account not found or inactive.",
      });
    }

    // 5. Attach customer to request
    req.customer = customer;

    // 6. Continue to controller
    return next();

  } catch (error) {
    console.error("Customer authentication error:", error.message);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Session expired. Please login again.",
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid customer session.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Customer authentication failed.",
    });
  }
};

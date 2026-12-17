import jwt from "jsonwebtoken";
import Customer from "../models/Customer.model.js";

export const protectCustomer = async (req, res, next) => {
  try {
    let token = req.cookies?.sripada_customer_token;
    if (!token && req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.slice(7);
    }
    if (!token) return res.status(401).json({ success: false, message: "Please login to continue." });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "customer") {
      return res.status(403).json({ success: false, message: "Customer access only." });
    }

    const customer = await Customer.findById(decoded.id);
    if (!customer || !customer.isActive) {
      return res.status(401).json({ success: false, message: "Customer account not found or inactive." });
    }
    req.customer = customer;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.name === "TokenExpiredError" ? "Session expired. Please login again." : "Invalid customer session.",
    });
  }
};

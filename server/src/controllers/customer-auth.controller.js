import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import Customer from "../models/Customer.model.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const production = process.env.NODE_ENV === "production";
const cookieOptions = {
  httpOnly: true, secure: production, sameSite: production ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, path: "/",
};
const cleanEmail = (email) => String(email || "").trim().toLowerCase();
const safeCustomer = (customer) => ({
  id: customer._id, name: customer.name, email: customer.email,
  phone: customer.phone || "", authProviders: customer.authProviders || [],
});
const setCustomerCookie = (customer, res) => {
  const token = jwt.sign(
    { id: customer._id, role: "customer" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
  res.cookie("sripada_customer_token", token, cookieOptions);
};

export const customerSignup = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = cleanEmail(req.body.email);
    const phone = String(req.body.phone || "").trim();
    const password = String(req.body.password || "");

    if (name.length < 2) return res.status(400).json({ success: false, message: "Enter your full name." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ success: false, message: "Enter a valid email." });
    if (password.length < 8) return res.status(400).json({ success: false, message: "Password must be at least 8 characters." });
    if (phone && !/^[+\d][\d\s()-]{7,18}$/.test(phone)) return res.status(400).json({ success: false, message: "Enter a valid mobile number." });

    if (await Customer.findOne({ email })) {
      return res.status(409).json({ success: false, message: "This email already has an account. Please login." });
    }

    const customer = await Customer.create({
      name, email, phone, password: await bcrypt.hash(password, 12),
      authProviders: ["password"], lastLoginAt: new Date(),
    });
    setCustomerCookie(customer, res);
    return res.status(201).json({ success: true, message: "Account created.", customer: safeCustomer(customer) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "This email already has an account." });
    console.error("Customer signup:", error.message);
    return res.status(500).json({ success: false, message: "Unable to create account." });
  }
};

export const customerLogin = async (req, res) => {
  try {
    const email = cleanEmail(req.body.email);
    const password = String(req.body.password || "");
    const customer = await Customer.findOne({ email }).select("+password");

    if (!customer || !customer.password || !customer.authProviders.includes("password")) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }
    if (!customer.isActive) return res.status(403).json({ success: false, message: "Account inactive." });
    if (!(await bcrypt.compare(password, customer.password))) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }

    customer.lastLoginAt = new Date();
    await customer.save();
    setCustomerCookie(customer, res);
    return res.status(200).json({ success: true, message: "Login successful.", customer: safeCustomer(customer) });
  } catch (error) {
    console.error("Customer login:", error.message);
    return res.status(500).json({ success: false, message: "Unable to login." });
  }
};

export const customerGoogleLogin = async (req, res) => {
  try {
    const credential = req.body.credential;
    if (!credential) return res.status(400).json({ success: false, message: "Google credential is required." });
    if (!process.env.GOOGLE_CLIENT_ID) return res.status(500).json({ success: false, message: "Google login is not configured." });

    const ticket = await googleClient.verifyIdToken({
      idToken: credential, audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload?.sub || !payload.email || payload.email_verified !== true) {
      return res.status(401).json({ success: false, message: "Google email could not be verified." });
    }

    const email = cleanEmail(payload.email);
    let customer = await Customer.findOne({ email });

    if (customer) {
      if (!customer.isActive) return res.status(403).json({ success: false, message: "Account inactive." });
      if (customer.googleId && customer.googleId !== payload.sub) {
        return res.status(409).json({ success: false, message: "Email is linked to another Google account." });
      }
      customer.googleId = payload.sub;
      if (!customer.authProviders.includes("google")) customer.authProviders.push("google");
      customer.lastLoginAt = new Date();
      await customer.save();
    } else {
      customer = await Customer.create({
        name: payload.name || email.split("@")[0], email, googleId: payload.sub,
        authProviders: ["google"], lastLoginAt: new Date(),
      });
    }

    setCustomerCookie(customer, res);
    return res.status(200).json({ success: true, message: "Google login successful.", customer: safeCustomer(customer) });
  } catch (error) {
    console.error("Customer Google login:", error.message);
    return res.status(401).json({ success: false, message: "Google sign-in failed." });
  }
};

export const getCustomerMe = (req, res) => res.status(200).json({
  success: true, customer: safeCustomer(req.customer),
});

export const customerLogout = (req, res) => {
  res.clearCookie("sripada_customer_token", {
    httpOnly: true, secure: production, sameSite: production ? "none" : "lax", path: "/",
  });
  return res.status(200).json({ success: true, message: "Logged out." });
};

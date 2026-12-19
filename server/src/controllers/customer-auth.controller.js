
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { OAuth2Client } from "google-auth-library";

import Customer from "../models/Customer.model.js";
import { sendEmail } from "../services/email.service.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const production = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: production,
  sameSite: production ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
};

// Clean customer email
const cleanEmail = (email) =>
  String(email || "").trim().toLowerCase();

// Safe customer response
const safeCustomer = (customer) => ({
  id: customer._id,
  name: customer.name,
  email: customer.email,
  phone: customer.phone || "",
  authProviders: customer.authProviders || [],
});

// Set customer authentication cookie
const setCustomerCookie = (customer, res) => {
  const token = jwt.sign(
    {
      id: customer._id,
      role: "customer",
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );

  res.cookie("sripada_customer_token", token, cookieOptions);
};

// ==========================================
// CUSTOMER SIGNUP
// ==========================================

export const customerSignup = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = cleanEmail(req.body.email);
    const phone = String(req.body.phone || "").trim();
    const password = String(req.body.password || "");

    if (name.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Enter your full name.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters.",
      });
    }

    if (phone && !/^[+\d][\d\s()-]{7,18}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid mobile number.",
      });
    }

    const existingCustomer = await Customer.findOne({ email });

    if (existingCustomer) {
      return res.status(409).json({
        success: false,
        message: "This email already has an account. Please login.",
      });
    }

    const customer = await Customer.create({
      name,
      email,
      phone,
      password: await bcrypt.hash(password, 12),
      authProviders: ["password"],
      lastLoginAt: new Date(),
    });

    setCustomerCookie(customer, res);

    return res.status(201).json({
      success: true,
      message: "Account created.",
      customer: safeCustomer(customer),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email already has an account.",
      });
    }

    console.error("Customer signup:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create account.",
    });
  }
};

// ==========================================
// CUSTOMER LOGIN
// ==========================================

export const customerLogin = async (req, res) => {
  try {
    const email = cleanEmail(req.body.email);
    const password = String(req.body.password || "");

    const customer = await Customer.findOne({ email }).select("+password");

    if (
      !customer ||
      !customer.password ||
      !customer.authProviders.includes("password")
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (!customer.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account inactive.",
      });
    }

    if (!(await bcrypt.compare(password, customer.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    customer.lastLoginAt = new Date();
    await customer.save();

    setCustomerCookie(customer, res);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      customer: safeCustomer(customer),
    });
  } catch (error) {
    console.error("Customer login:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to login.",
    });
  }
};

// ==========================================
// CUSTOMER GOOGLE LOGIN
// ==========================================

export const customerGoogleLogin = async (req, res) => {
  try {
    const credential = req.body.credential;

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: "Google credential is required.",
      });
    }

    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(500).json({
        success: false,
        message: "Google login is not configured.",
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (
      !payload?.sub ||
      !payload.email ||
      payload.email_verified !== true
    ) {
      return res.status(401).json({
        success: false,
        message: "Google email could not be verified.",
      });
    }

    const email = cleanEmail(payload.email);

    let customer = await Customer.findOne({ email });

    if (customer) {
      if (!customer.isActive) {
        return res.status(403).json({
          success: false,
          message: "Account inactive.",
        });
      }

      if (customer.googleId && customer.googleId !== payload.sub) {
        return res.status(409).json({
          success: false,
          message: "Email is linked to another Google account.",
        });
      }

      customer.googleId = payload.sub;

      if (!customer.authProviders.includes("google")) {
        customer.authProviders.push("google");
      }

      customer.lastLoginAt = new Date();

      await customer.save();
    } else {
      customer = await Customer.create({
        name: payload.name || email.split("@")[0],
        email,
        googleId: payload.sub,
        authProviders: ["google"],
        lastLoginAt: new Date(),
      });
    }

    setCustomerCookie(customer, res);

    return res.status(200).json({
      success: true,
      message: "Google login successful.",
      customer: safeCustomer(customer),
    });
  } catch (error) {
    console.error("Customer Google login:", error.message);

    return res.status(401).json({
      success: false,
      message: "Google sign-in failed.",
    });
  }
};

// ==========================================
// GET CURRENT CUSTOMER
// ==========================================

export const getCustomerMe = (req, res) => {
  return res.status(200).json({
    success: true,
    customer: safeCustomer(req.customer),
  });
};

// ==========================================
// CUSTOMER LOGOUT
// ==========================================

export const customerLogout = (req, res) => {
  res.clearCookie("sripada_customer_token", {
    httpOnly: true,
    secure: production,
    sameSite: production ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out.",
  });
};

// ==========================================
// UPDATE CUSTOMER PROFILE
// ==========================================

export const updateCustomerProfile = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const phone = String(req.body.phone || "").trim();

    if (name.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid full name.",
      });
    }

    if (!/^[+\d][\d\s()-]{7,18}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid mobile number.",
      });
    }

    const customer = await Customer.findByIdAndUpdate(
      req.customer._id,
      {
        $set: {
          name,
          phone,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer account not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      customer: safeCustomer(customer),
    });
  } catch (error) {
    console.error("Customer profile update:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update profile.",
    });
  }
};

// ==========================================
// FORGOT PASSWORD
// ==========================================

export const forgotPassword = async (req, res) => {
  try {
    const email = cleanEmail(req.body.email);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const genericMessage =
      "If an account exists with this email, a password reset link will be sent.";

    const customer = await Customer.findOne({ email }).select("+password");

    // Avoid revealing whether an account exists.
    if (!customer || !customer.isActive) {
      return res.status(200).json({
        success: true,
        message: genericMessage,
      });
    }

    // Google-only customers should use Google login.
    if (
      !customer.password &&
      !customer.authProviders.includes("password")
    ) {
      return res.status(200).json({
        success: true,
        message: genericMessage,
      });
    }

    if (!customer.authProviders.includes("password") || !customer.password) {
      return res.status(200).json({
        success: true,
        message: genericMessage,
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    customer.resetPasswordToken = hashedToken;

    customer.resetPasswordExpires = new Date(
      Date.now() + 30 * 60 * 1000
    );

    await customer.save();

    const clientUrl = process.env.CLIENT_URL?.replace(/\/+$/, "");

    if (!clientUrl) {
      throw new Error("CLIENT_URL is not configured.");
    }

    const resetUrl = `${clientUrl}/reset-password/${resetToken}`;

    try {
      await sendEmail({
        to: customer.email,
        subject: "Reset Your Sripada Resorts Password",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; color: #333;">
            <h2 style="color: #173b35;">Reset Your Password</h2>

            <p>Hello ${String(customer.name).replace(/[&<>"']/g, (char) => ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[char])},</p>

            <p>We received a request to reset your Sripada Resorts account password.</p>

            <p>Click the button below to create a new password.</p>

            <a
              href="${resetUrl}"
              style="display: inline-block; padding: 12px 24px; background: #173b35; color: #fff; text-decoration: none; border-radius: 6px;"
            >
              Reset Password
            </a>

            <p>This link expires in 30 minutes.</p>

            <p>If you did not request this, please ignore this email.</p>

            <p>Regards,<br />Sripada Resorts Team</p>
          </div>
        `,
      });
    } catch (emailError) {
      customer.resetPasswordToken = undefined;
      customer.resetPasswordExpires = undefined;

      await customer.save();

      throw emailError;
    }

    return res.status(200).json({
      success: true,
      message: genericMessage,
    });
  } catch (error) {
    console.error("Forgot password:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to process your request. Please try again later.",
    });
  }
};

// ==========================================
// RESET PASSWORD
// ==========================================

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const password = String(req.body.password || "");

    if (!token || !/^[a-f0-9]{64}$/i.test(token)) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset link.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters.",
      });
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const customer = await Customer.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: {
        $gt: new Date(),
      },
      isActive: true,
    }).select(
      "+resetPasswordToken +resetPasswordExpires +password"
    );

    if (!customer) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset link. Please request a new one.",
      });
    }

    if (!customer.authProviders.includes("password")) {
      return res.status(400).json({
        success: false,
        message: "Please use Google login for this account.",
      });
    }

    customer.password = await bcrypt.hash(password, 12);

    // Clear reset token after successful password update.
    customer.resetPasswordToken = undefined;
    customer.resetPasswordExpires = undefined;

    await customer.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully. Please login with your new password.",
    });
  } catch (error) {
    console.error("Reset password:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to reset password. Please try again.",
    });
  }
};

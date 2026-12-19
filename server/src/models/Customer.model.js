
import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    // Customer basic details
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    // Password authentication
    password: {
      type: String,
      select: false,
      minlength: 8,
    },

    // Google authentication
    googleId: {
      type: String,
      unique: true,
      sparse: true,
      select: false,
    },

    authProviders: {
      type: [String],
      enum: ["google", "password"],
      default: [],
    },

    // Customer account role
    role: {
      type: String,
      enum: ["customer"],
      default: "customer",
      immutable: true,
    },

    // Account status
    isActive: {
      type: Boolean,
      default: true,
    },

    // Last login information
    lastLoginAt: {
      type: Date,
      default: null,
    },

    // Forgot Password functionality
    resetPasswordToken: {
      type: String,
      select: false,
    },

    resetPasswordExpires: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;

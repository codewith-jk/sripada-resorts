
import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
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

    password: {
      type: String,
      select: false,
      minlength: 8,
    },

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

    role: {
      type: String,
      enum: ["customer"],
      default: "customer",
      immutable: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Customer", customerSchema);

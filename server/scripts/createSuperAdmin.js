
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User.model.js";

const createSuperAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const name = process.env.SUPERADMIN_NAME;
    const email = process.env.SUPERADMIN_EMAIL?.toLowerCase().trim();
    const password = process.env.SUPERADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error("Superadmin environment variables are missing");
    }

    if (password.length < 12) {
      throw new Error("Superadmin password must be at least 12 characters");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("A user with this email already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "superadmin",
      isActive: true,
    });

    console.log("Superadmin created successfully!");
    console.log(`Email: ${email}`);
  } catch (error) {
    console.error("Superadmin creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createSuperAdmin();

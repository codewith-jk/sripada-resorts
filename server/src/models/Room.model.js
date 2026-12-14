
import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Accommodation name is required"],
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["standard", "premium", "luxury"],
      unique: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    // Inventory recorded in the project documentation
    listedInventoryCount: {
      type: Number,
      required: true,
      min: 0,
    },

    // Actual completed and guest-ready inventory
    guestReadyCount: {
      type: Number,
      min: 0,
      default: null,
    },
    vacantCount: {
      type: Number,
      min: 0,
      default: null,
    },

    areaSqFt: {
      type: Number,
      required: true,
      min: 0,
    },

    amenities: [{
      type: String,
      trim: true,
    }],

    airConditioningOptions: [{
      type: String,
      enum: ["AC", "Non-AC"],
    }],

    pricePerNight: {
      type: Number,
      min: 0,
      default: null,
    },

    weekdayPrice: {
      type: Number,
      min: 0,
      default: null,
    },

    weekendPrice: {
      type: Number,
      min: 0,
      default: null,
    },

    maxGuests: {
      type: Number,
      min: 1,
      default: null,
    },

    bedConfiguration: {
      type: String,
      trim: true,
      default: "",
    },

    images: [{
      type: String,
      trim: true,
    }],

    inventoryVerified: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: [
        "operational",
        "in-progress",
        "planned",
        "not-available",
      ],
      default: "in-progress",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;


import mongoose from "mongoose";

// Individual weekday/weekend tariff
const tariffPeriodSchema = new mongoose.Schema(
  {
    ac: {
      type: Number,
      min: 0,
      default: null,
    },

    nonAc: {
      type: Number,
      min: 0,
      default: null,
    },
  },
  {
    _id: false,
  }
);

// Complete room tariff structure
const roomTariffSchema = new mongoose.Schema(
  {
    weekday: {
      type: tariffPeriodSchema,
      default: () => ({}),
    },

    weekend: {
      type: tariffPeriodSchema,
      default: () => ({}),
    },
  },
  {
    _id: false,
  }
);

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

    // Total inventory recorded in project documentation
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

    // Admin-managed vacant inventory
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

    amenities: [
      {
        type: String,
        trim: true,
      },
    ],

    airConditioningOptions: [
      {
        type: String,
        enum: ["AC", "Non-AC"],
      },
    ],

    // New source of truth for accommodation pricing
    tariffs: {
      type: roomTariffSchema,
      default: () => ({}),
    },

    // Legacy pricing fields retained for backward compatibility.
    // New booking calculations must use tariffs.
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

    images: [
      {
        type: String,
        trim: true,
      },
    ],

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

// Useful query indexes
roomSchema.index({ isActive: 1, status: 1, sortOrder: 1 });

const Room = mongoose.model("Room", roomSchema);

export default Room;


import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import Room from "../src/models/Room.model.js";

const roomCategories = [
  {
    name: "Standard Rooms",
    slug: "standard-rooms",
    category: "standard",
    description:
      "Comfortable accommodation with essential in-room facilities for a relaxing stay at SRIPADA RESORTS.",
    listedInventoryCount: 4,
    areaSqFt: 200,
    amenities: ["TV"],
    airConditioningOptions: ["AC", "Non-AC"],
    images: [],
    inventoryVerified: false,
    status: "in-progress",
    sortOrder: 1,
  },
  {
    name: "Premium Cottages",
    slug: "premium-cottages",
    category: "premium",
    description:
      "Spacious cottages featuring selected in-room conveniences and a balcony.",
    listedInventoryCount: 10,
    areaSqFt: 450,
    amenities: ["TV", "Kettle", "Balcony"],
    airConditioningOptions: ["AC", "Non-AC"],
    images: [],
    inventoryVerified: false,
    status: "in-progress",
    sortOrder: 2,
  },
  {
    name: "Luxury Cottages",
    slug: "luxury-cottages",
    category: "luxury",
    description:
      "Spacious accommodation with selected conveniences and a balcony.",
    listedInventoryCount: 3,
    areaSqFt: 475,
    amenities: ["TV", "Kettle", "Mini-fridge", "Balcony"],
    airConditioningOptions: ["AC"],
    images: [],
    inventoryVerified: false,
    status: "in-progress",
    sortOrder: 3,
  },
];

const seedRooms = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    const operations = roomCategories.map((room) => ({
      updateOne: {
        filter: { category: room.category },
        update: {
          $setOnInsert: room,
        },
        upsert: true,
      },
    }));

    const result = await Room.bulkWrite(operations);

    console.log("Accommodation seed completed!");
    console.log(`Inserted: ${result.upsertedCount}`);
    console.log(`Already existing: ${result.matchedCount}`);
  } catch (error) {
    console.error("Room seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedRooms();

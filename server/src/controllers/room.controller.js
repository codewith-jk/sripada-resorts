
import Room from "../models/Room.model.js";

// Get all accommodation categories
export const getRooms = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.query.active !== undefined) {
      filter.isActive = req.query.active === "true";
    }

    const rooms = await Room.find(filter).sort({
      sortOrder: 1,
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    next(error);
  }
};

// Get single accommodation category
export const getRoomById = async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Accommodation not found",
      });
    }

    return res.status(200).json({
      success: true,
      room,
    });
  } catch (error) {
    next(error);
  }
};

// Create accommodation category
export const createRoom = async (req, res, next) => {
  try {
    const {
      name,
      slug,
      category,
      description,
      listedInventoryCount,
      guestReadyCount,
      areaSqFt,
      amenities,
      airConditioningOptions,
      pricePerNight,
      maxGuests,
      bedConfiguration,
      images,
      inventoryVerified,
      status,
      isActive,
      sortOrder,
    } = req.body;

    const room = await Room.create({
      name,
      slug,
      category,
      description,
      listedInventoryCount,
      guestReadyCount,
      areaSqFt,
      amenities,
      airConditioningOptions,
      pricePerNight,
      maxGuests,
      bedConfiguration,
      images,
      inventoryVerified,
      status,
      isActive,
      sortOrder,
    });

    return res.status(201).json({
      success: true,
      message: "Accommodation created successfully",
      room,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This accommodation category or slug already exists",
      });
    }

    next(error);
  }
};

// Update accommodation category
export const updateRoom = async (req, res, next) => {
  try {
    const allowedFields = [
      "name",
      "slug",
      "category",
      "description",
      "listedInventoryCount",
      "guestReadyCount",
      "areaSqFt",
      "amenities",
      "airConditioningOptions",
      "pricePerNight",
      "maxGuests",
      "bedConfiguration",
      "images",
      "inventoryVerified",
      "status",
      "isActive",
      "sortOrder",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update",
      });
    }

    const room = await Room.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Accommodation not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Accommodation updated successfully",
      room,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This accommodation category or slug already exists",
      });
    }

    next(error);
  }
};

// Delete accommodation category
export const deleteRoom = async (req, res, next) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Accommodation not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Accommodation deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

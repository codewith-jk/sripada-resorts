
import Room from "../models/Room.model.js";

// Validate room tariffs
const validateRoomTariffs = (airConditioningOptions = [], tariffs = {}) => {
  const options = airConditioningOptions;

  if (!options.length) {
    return "At least one AC/Non-AC option must be configured";
  }

  const periods = ["weekday", "weekend"];

  for (const period of periods) {
    const periodTariffs = tariffs?.[period];

    if (!periodTariffs) {
      return `${period} tariffs are required`;
    }

    for (const option of options) {
      const key = option === "AC" ? "ac" : "nonAc";
      const price = periodTariffs[key];

      if (
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price < 0
      ) {
        return `Valid ${option} ${period} tariff is required`;
      }
    }
  }

  return null;
};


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
      tariffs,
      pricePerNight,
      maxGuests,
      bedConfiguration,
      images,
      inventoryVerified,
      status,
      isActive,
      sortOrder,
    } = req.body;

    // Validate tariffs when provided
    if (tariffs) {
      const tariffError = validateRoomTariffs(
        airConditioningOptions || [],
        tariffs
      );

      if (tariffError) {
        return res.status(400).json({
          success: false,
          message: tariffError,
        });
      }
    }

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
      tariffs,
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
      "vacantCount",
      "areaSqFt",
      "amenities",
      "airConditioningOptions",
      "tariffs",
      "pricePerNight",
      "weekdayPrice",
      "weekendPrice",
      "maxGuests",
      "bedConfiguration",
      "images",
      "inventoryVerified",
      "status",
      "isActive",
      "sortOrder",
    ];

    const updates = {};

    // Fetch existing room once
    const existingRoom = await Room.findById(req.params.id);

    if (!existingRoom) {
      return res.status(404).json({
        success: false,
        message: "Accommodation not found",
      });
    }

    // Collect allowed updates
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    // Validate vacant room count
    if (updates.vacantCount !== undefined && updates.vacantCount !== null) {
      const totalRooms =
        updates.listedInventoryCount ?? existingRoom.listedInventoryCount;

      if (updates.vacantCount > totalRooms) {
        return res.status(400).json({
          success: false,
          message: `Vacant rooms cannot exceed total rooms (${totalRooms})`,
        });
      }

      if (updates.vacantCount > (existingRoom.guestReadyCount ?? totalRooms)) {
        return res.status(400).json({
          success: false,
          message: "Vacant rooms cannot exceed guest-ready rooms",
        });
      }
    }

    // Validate merged pricing
    const pricingIsBeingUpdated =
      updates.tariffs !== undefined ||
      updates.airConditioningOptions !== undefined;

    if (pricingIsBeingUpdated) {
      const mergedTariffs = {
        weekday: {
          ...existingRoom.tariffs?.weekday?.toObject?.(),
          ...existingRoom.tariffs?.weekday,
          ...updates.tariffs?.weekday,
        },
        weekend: {
          ...existingRoom.tariffs?.weekend?.toObject?.(),
          ...existingRoom.tariffs?.weekend,
          ...updates.tariffs?.weekend,
        },
      };

      const options =
        updates.airConditioningOptions ??
        existingRoom.airConditioningOptions;

      const tariffError = validateRoomTariffs(
        options,
        mergedTariffs
      );

      if (tariffError) {
        return res.status(400).json({
          success: false,
          message: tariffError,
        });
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


// Get public room availability
export const getPublicRoomAvailability = async (req, res, next) => {
  try {
    const rooms = await Room.find({
      isActive: true,
      status: "operational",
      vacantCount: { $ne: null },
    })
      .select("name category listedInventoryCount vacantCount updatedAt")
      .sort({ sortOrder: 1 });

    const availability = rooms.map((room) => ({
      name: room.name,
      category: room.category,
      totalRooms: room.listedInventoryCount,
      vacantRooms: room.vacantCount,
      lastUpdated: room.updatedAt,
    }));

    return res.status(200).json({
      success: true,
      count: availability.length,
      availability,
    });
  } catch (error) {
    next(error);
  }
};


// Update room availability (Admin / Superadmin)
export const updateRoomAvailability = async (req, res, next) => {
  try {
    const { vacantCount } = req.body;

    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Accommodation not found",
      });
    }

    if (vacantCount > room.listedInventoryCount) {
      return res.status(400).json({
        success: false,
        message: `Vacant rooms cannot exceed total rooms (${room.listedInventoryCount})`,
      });
    }

    if (
      room.guestReadyCount !== null &&
      room.guestReadyCount !== undefined &&
      vacantCount > room.guestReadyCount
    ) {
      return res.status(400).json({
        success: false,
        message: "Vacant rooms cannot exceed guest-ready rooms",
      });
    }

    room.vacantCount = vacantCount;
    await room.save();

    return res.status(200).json({
      success: true,
      message: "Room availability updated successfully",
      availability: {
        name: room.name,
        category: room.category,
        totalRooms: room.listedInventoryCount,
        vacantRooms: room.vacantCount,
        lastUpdated: room.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

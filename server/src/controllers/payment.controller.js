
import crypto from "crypto";
import mongoose from "mongoose";

import razorpay from "../config/razorpay.js";
import Booking from "../models/Booking.model.js";
import Room from "../models/Room.model.js";

// ============================================
// BOOKING PRICING CONFIGURATION
// ============================================

const TAX_RATE = 0.06;
const EXTRA_CHILD_RATE = 500;
const MATTRESS_RATE = 500;

// ============================================
// GET NUMBER OF NIGHTS
// ============================================

const getNights = (checkIn, checkOut) => {
  const start = new Date(`${checkIn}T00:00:00.000Z`);
  const end = new Date(`${checkOut}T00:00:00.000Z`);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end <= start
  ) {
    return 0;
  }

  return Math.round((end - start) / 86400000);
};

// ============================================
// SERVER-SIDE ROOM PRICE CALCULATION
// ============================================

const calculateRoomPrice = (selection, room) => {
  const nights = getNights(
    selection.checkIn,
    selection.checkOut
  );

  if (!nights) {
    throw new Error("Invalid room stay dates.");
  }

  const {
    adults,
    children,
    acType,
    extraMattress,
  } = selection;

  const category = room.category;

  if (!Number.isInteger(adults) || adults < 1) {
    throw new Error("Invalid adult count.");
  }

  if (!Number.isInteger(children) || children < 0) {
    throw new Error("Invalid child count.");
  }

  if (!room.airConditioningOptions?.includes(acType)) {
    throw new Error(
      `Invalid AC option for ${room.name}.`
    );
  }

  const totalGuests = adults + children;

  // Standard room capacity
  if (category === "standard") {
    if (
      totalGuests > 3 ||
      adults > 2 ||
      children > 1
    ) {
      throw new Error(
        "Standard room allows maximum 2 adults and 1 child."
      );
    }
  }

  // Premium and Luxury room capacity
  if (["premium", "luxury"].includes(category)) {
    if (totalGuests > 4) {
      throw new Error(
        "Maximum 4 guests allowed per premium/luxury room."
      );
    }

    const extraAdults = Math.max(0, adults - 2);
    const extraChildren = Math.max(0, children - 1);

    if (
      (extraAdults > 0 && extraChildren > 0) ||
      extraAdults > 1 ||
      extraChildren > 1
    ) {
      throw new Error(
        "Only one additional adult OR one additional child is allowed."
      );
    }
  }

  const tariffKey =
    acType === "AC" ? "ac" : "nonAc";

  let roomTotal = 0;

  for (let i = 0; i < nights; i++) {
    const date = new Date(
      `${selection.checkIn}T00:00:00.000Z`
    );

    date.setUTCDate(date.getUTCDate() + i);

    const day = date.getUTCDay();

    // Friday, Saturday and Sunday
    const period = [0, 5, 6].includes(day)
      ? "weekend"
      : "weekday";

    const price =
      room.tariffs?.[period]?.[tariffKey];

    if (
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      throw new Error(
        `Tariff unavailable for ${room.name}.`
      );
    }

    roomTotal += price;
  }

  const extraAdultCount = Math.max(0, adults - 2);
  const extraChildCount = Math.max(0, children - 1);

  const extraAdultRate =
    category === "luxury"
      ? 1500
      : category === "premium"
        ? 1000
        : 0;

  const extraAdultTotal =
    extraAdultCount * extraAdultRate * nights;

  const extraChildTotal =
    extraChildCount * EXTRA_CHILD_RATE * nights;

  const mattressTotal =
    extraMattress &&
    ["premium", "luxury"].includes(category)
      ? MATTRESS_RATE * nights
      : 0;

  return {
    roomTotal,
    subtotal:
      roomTotal +
      extraAdultTotal +
      extraChildTotal +
      mattressTotal,

    checkIn: new Date(
      `${selection.checkIn}T00:00:00.000Z`
    ),

    checkOut: new Date(
      `${selection.checkOut}T00:00:00.000Z`
    ),
  };
};

// ============================================
// CREATE RAZORPAY ORDER + PENDING BOOKING
// ============================================

export const createPaymentOrder = async (req, res) => {
  let booking;

  try {
    const {
      rooms,
      guest,
      paymentPlan,
      paymentMethod,
    } = req.body;

    // Validate room selection
    if (!Array.isArray(rooms) || rooms.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one room.",
      });
    }

    if (!["advance", "full"].includes(paymentPlan)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment plan.",
      });
    }

    // Validate guest details
    if (
      !guest?.fullName?.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        guest?.email || ""
      ) ||
      !guest?.mobile?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid guest details are required.",
      });
    }

    const bookingRooms = [];
    let subtotal = 0;
    const categoryCounts = {};

    // Validate and calculate each room
    for (const selection of rooms) {
      if (
        !selection.databaseId ||
        !mongoose.isValidObjectId(selection.databaseId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid room selection.",
        });
      }

      const room = await Room.findById(
        selection.databaseId
      );

      if (
        !room ||
        !room.isActive ||
        room.status !== "operational"
      ) {
        return res.status(400).json({
          success: false,
          message: "One of the selected rooms is unavailable.",
        });
      }

      if (selection.category !== room.category) {
        return res.status(400).json({
          success: false,
          message: "Room category mismatch.",
        });
      }

      const pricing = calculateRoomPrice(
        selection,
        room
      );

      subtotal += pricing.subtotal;

      categoryCounts[room.category] =
        (categoryCounts[room.category] || 0) + 1;

      bookingRooms.push({
        room: room._id,
        category: room.category,
        roomName: room.name,
        checkIn: pricing.checkIn,
        checkOut: pricing.checkOut,
        acType: selection.acType,
        adults: selection.adults,
        children: selection.children,
        extraMattress: Boolean(
          selection.extraMattress
        ),
        subtotal: pricing.subtotal,
      });
    }

    // Basic current inventory check
    for (const [category, count] of Object.entries(
      categoryCounts
    )) {
      const room = await Room.findOne({ category });

      if (!room || count > room.vacantCount) {
        return res.status(409).json({
          success: false,
          message: `Not enough ${category} rooms currently available.`,
        });
      }
    }

    // Calculate final amount on server
    const tax = Math.round(subtotal * TAX_RATE);

    const totalAmount = subtotal + tax;

    const advanceAmount = Math.round(
      totalAmount * 0.5
    );

    const balanceAmount =
      totalAmount - advanceAmount;

    const amountToPay =
      paymentPlan === "full"
        ? totalAmount
        : advanceAmount;

    if (
      !Number.isSafeInteger(amountToPay) ||
      amountToPay <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid calculated payment amount.",
      });
    }

    // Create pending booking
    booking = await Booking.create({
      bookingNumber: `SRP-${Date.now()}-${crypto
        .randomBytes(3)
        .toString("hex")
        .toUpperCase()}`,

      customer: req.customer._id,

      rooms: bookingRooms,

      guest: {
        fullName: guest.fullName.trim(),
        email: guest.email.trim().toLowerCase(),
        mobile: guest.mobile.trim(),
        arrivalTime: guest.arrivalTime || "",
        specialRequests: guest.specialRequests || "",
      },

      subtotal,
      tax,
      totalAmount,
      advanceAmount,
      balanceAmount,
      paymentPlan,
      amountToPay,

      paymentStatus: "pending",
      bookingStatus: "pending",
      paymentMethod: paymentMethod || "upi",
    });

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: amountToPay * 100,
      currency: "INR",
      receipt: booking.bookingNumber,

      notes: {
        bookingId: booking._id.toString(),
        bookingNumber: booking.bookingNumber,
        customerId: req.customer._id.toString(),
      },
    });

    booking.razorpayOrderId = order.id;

    await booking.save();

    return res.status(201).json({
      success: true,
      message: "Payment order created successfully.",

      bookingId: booking._id,
      bookingNumber: booking.bookingNumber,

      amount: order.amount,
      currency: order.currency,
      orderId: order.id,

      keyId: process.env.RAZORPAY_KEY_ID,
    });

  } catch (error) {
    console.error(
      "Create payment order error:",
      error
    );

    if (booking?._id) {
      await Booking.findByIdAndDelete(
        booking._id
      ).catch(() => {});
    }

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to create payment order.",
    });
  }
};

// ============================================
// VERIFY RAZORPAY PAYMENT
// ============================================

export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    // Validate payment response
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification details are incomplete.",
      });
    }

    // Find customer's booking
    const booking = await Booking.findOne({
      razorpayOrderId: razorpay_order_id,
      customer: req.customer._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    // Already verified
    if (
      booking.paymentStatus === "paid" &&
      booking.bookingStatus === "confirmed"
    ) {
      return res.status(200).json({
        success: true,
        message: "Booking is already confirmed.",
        bookingNumber: booking.bookingNumber,
      });
    }

    // Validate secret
    const secret =
      process.env.RAZORPAY_KEY_SECRET?.trim();

    if (!secret) {
      console.error(
        "RAZORPAY_KEY_SECRET is missing."
      );

      return res.status(500).json({
        success: false,
        message: "Payment verification is not configured.",
      });
    }

    // Generate expected signature
    const generatedSignature = crypto
      .createHmac("sha256", secret)
      .update(
        `${razorpay_order_id}|${razorpay_payment_id}`
      )
      .digest("hex");

    const expected = Buffer.from(
      generatedSignature,
      "hex"
    );

    const received = Buffer.from(
      razorpay_signature,
      "hex"
    );

    // Compare signatures safely
    if (
      expected.length !== received.length ||
      !crypto.timingSafeEqual(expected, received)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature.",
      });
    }

    // Verify payment with Razorpay API
    const payment = await razorpay.payments.fetch(
      razorpay_payment_id
    );

    if (
      payment.order_id !== razorpay_order_id ||
      payment.status !== "captured" ||
      payment.amount !== booking.amountToPay * 100 ||
      payment.currency !== "INR"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Payment is not captured or payment details do not match.",
      });
    }

    // Update booking
    booking.razorpayPaymentId =
      razorpay_payment_id;

    booking.razorpaySignature =
      razorpay_signature;

    booking.paymentStatus = "paid";
    booking.bookingStatus = "confirmed";

    await booking.save();

    return res.status(200).json({
      success: true,
      message:
        "Payment verified and booking confirmed successfully.",

      bookingNumber: booking.bookingNumber,
      booking,
    });

  } catch (error) {
    console.error(
      "Verify payment error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to verify payment.",
    });
  }
};

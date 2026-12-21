
import api from "./api";

// Create Razorpay payment order
export const createPaymentOrder = async (bookingData) => {
  const response = await api.post(
    "/payments/create-order",
    bookingData
  );

  return response.data;
};

// Verify Razorpay payment
export const verifyPayment = async (paymentData) => {
  const response = await api.post(
    "/payments/verify",
    paymentData
  );

  return response.data;
};

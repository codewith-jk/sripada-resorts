
import api from "./api";

export const customerSignup = async (customerData) => {
  const response = await api.post(
    "/customer-auth/signup",
    customerData
  );
  return response.data;
};

export const customerLogin = async (credentials) => {
  const response = await api.post(
    "/customer-auth/login",
    credentials
  );
  return response.data;
};

export const customerGoogleLogin = async (credential) => {
  const response = await api.post(
    "/customer-auth/google",
    { credential }
  );
  return response.data;
};

export const getCurrentCustomer = async () => {
  const response = await api.get("/customer-auth/me");
  return response.data;
};

export const updateCustomerProfile = async (profileData) => {
  const response = await api.patch(
    "/customer-auth/profile",
    profileData
  );
  return response.data;
};

export const customerLogout = async () => {
  const response = await api.post("/customer-auth/logout");
  return response.data;
};

// Forgot Password
export const forgotPassword = async (email) => {
  const response = await api.post(
    "/customer-auth/forgot-password",
    { email }
  );
  return response.data;
};

// Reset Password
export const resetPassword = async (token, password) => {
  const response = await api.post(
    `/customer-auth/reset-password/${token}`,
    { password }
  );
  return response.data;
};

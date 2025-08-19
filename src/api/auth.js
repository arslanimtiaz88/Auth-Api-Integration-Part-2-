import axios from "axios";

const API_BASE_URL = "https://os-project-server.vercel.app";

// ✅ Login existing user
export const loginUser = async (username, password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/existinguser`, {
      username,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Login failed" };
  }
};

// ✅ Register new user
export const registerUser = async (username, password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/newuser`, {
      username,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Registration failed" };
  }
};

// ✅ Send OTP to email
export const sendResetOtp = async (email) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/send-otp`, {
      email, // Changed from username to email
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to send OTP" };
  }
};

// ✅ Reset password using OTP
export const resetPassword = async (email, otp, newPassword) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/reset-password`, {
      email, // Changed from username to email
      otp,
      newPassword,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Password reset failed" };
  }
};

// ✅ Fetch all users
export const fetchUsers = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/auth/users`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch users" };
  }
};
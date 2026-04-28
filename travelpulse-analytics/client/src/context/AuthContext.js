import axios from "axios";

// Base URL
const API = "http://localhost:5000/api";

// Axios instance
const api = axios.create({
  baseURL: API,
  headers: {
    "Content-Type": "application/json"
  }
});

// Attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized → logout
      localStorage.removeItem("token");
      window.location = "/";
    }
    return Promise.reject(error);
  }
);

/* ---------------- AUTH FUNCTIONS ---------------- */

// Login
export const loginUser = async (data) => {
  try {
    const res = await api.post("/login", data);

    localStorage.setItem("token", res.data.token);

    return res.data;
  } catch (error) {
    throw error.response?.data || { msg: "Login failed" };
  }
};

// Signup
export const signupUser = async (data) => {
  try {
    const res = await api.post("/signup", data);
    return res.data;
  } catch (error) {
    throw error.response?.data || { msg: "Signup failed" };
  }
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("token");
  window.location = "/";
};

// Get current user (from token - basic)
export const getCurrentUser = () => {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    // Decode JWT (simple method)
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.user;
  } catch {
    return null;
  }
};

// Check auth
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export default api;
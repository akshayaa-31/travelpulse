import axios from "axios";

/* ---------------- CONFIG ---------------- */

const API_BASE = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json"
  }
});

/* ---------------- TOKEN HELPERS ---------------- */

const getToken = () => localStorage.getItem("token");

const setToken = (token) => {
  localStorage.setItem("token", token);
};

const removeToken = () => {
  localStorage.removeItem("token");
};

/* ---------------- INTERCEPTORS ---------------- */

// Attach token
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle errors globally
api.interceptors.response.use(
  (res) => res,
  async (error) => {

    // Unauthorized → auto logout
    if (error.response?.status === 401) {
      removeToken();
      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

/* ---------------- AUTH APIs ---------------- */

// Login
export const loginUser = async (credentials) => {
  try {
    const res = await api.post("/login", credentials);

    if (res.data.token) {
      setToken(res.data.token);
    }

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
  removeToken();
  window.location.href = "/";
};

/* ---------------- USER HELPERS ---------------- */

// Decode JWT safely
export const decodeToken = (token) => {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};

// Get current user
export const getCurrentUser = () => {
  const token = getToken();
  if (!token) return null;

  const decoded = decodeToken(token);

  // Check expiry
  if (decoded?.exp * 1000 < Date.now()) {
    removeToken();
    return null;
  }

  return decoded?.user || null;
};

// Check authentication
export const isAuthenticated = () => {
  return !!getCurrentUser();
};

/* ---------------- OPTIONAL: REFRESH TOKEN ---------------- */

// Placeholder for future upgrade
export const refreshToken = async () => {
  try {
    const res = await api.post("/refresh-token");
    setToken(res.data.token);
    return res.data.token;
  } catch {
    logoutUser();
  }
};

export default api;
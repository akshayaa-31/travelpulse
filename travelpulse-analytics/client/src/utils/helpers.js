//////////////////////////////////////////////////
// 🔹 FORMATTERS
//////////////////////////////////////////////////

// Format currency (₹)
export const formatCurrency = (amount) => {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
};

// Format date (DD-MM-YYYY)
export const formatDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleDateString("en-IN");
};

// Format time
export const formatTime = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleTimeString("en-IN");
};

//////////////////////////////////////////////////
// 🔹 VALIDATORS
//////////////////////////////////////////////////

export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isStrongPassword = (password) => {
  return /^(?=.*[A-Z])(?=.*[0-9]).{6,}$/.test(password);
};

//////////////////////////////////////////////////
// 🔹 STORAGE HELPERS
//////////////////////////////////////////////////

export const setLocal = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getLocal = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

export const removeLocal = (key) => {
  localStorage.removeItem(key);
};

//////////////////////////////////////////////////
// 🔹 RANDOM / ID GENERATORS
//////////////////////////////////////////////////

export const generateId = (prefix = "ID") => {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
};

//////////////////////////////////////////////////
// 🔹 PRICE CALCULATOR
//////////////////////////////////////////////////

export const calculateTotalPrice = (basePrice, transport, bus) => {
  let total = basePrice || 0;

  if (transport === "Flight") total += 5000;
  if (transport === "Train") total += 1500;
  if (transport === "Bus" && bus) total += bus.price;

  return total;
};

//////////////////////////////////////////////////
// 🔹 DEBOUNCE (SEARCH OPTIMIZATION)
//////////////////////////////////////////////////

export const debounce = (func, delay = 500) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};

//////////////////////////////////////////////////
// 🔹 STRING HELPERS
//////////////////////////////////////////////////

export const capitalize = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const truncate = (text, length = 50) => {
  if (!text) return "";
  return text.length > length ? text.substring(0, length) + "..." : text;
};
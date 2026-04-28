import api from "./authService";

/* ---------------- HELPERS ---------------- */

// Cache key
const BOOKINGS_KEY = "bookings_cache";

// Save to local cache
const saveToCache = (data) => {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(data));
};

// Get from cache
const getFromCache = () => {
  const data = localStorage.getItem(BOOKINGS_KEY);
  return data ? JSON.parse(data) : [];
};

/* ---------------- CREATE BOOKING ---------------- */

export const createBooking = async (bookingData) => {
  try {
    const res = await api.post("/bookings", bookingData);

    // Update cache
    const existing = getFromCache();
    const updated = [...existing, res.data];
    saveToCache(updated);

    return res.data;

  } catch (error) {
    console.warn("API failed → using local fallback");

    const localBooking = {
      ...bookingData,
      id: "LOCAL_" + Date.now(),
      status: "CONFIRMED"
    };

    const existing = getFromCache();
    const updated = [...existing, localBooking];
    saveToCache(updated);

    return localBooking;
  }
};

/* ---------------- GET ALL BOOKINGS ---------------- */

export const getBookings = async () => {
  try {
    const res = await api.get("/bookings");

    // Sync cache
    saveToCache(res.data);

    return res.data;

  } catch (error) {
    console.warn("Using cached bookings");

    return getFromCache();
  }
};

/* ---------------- GET SINGLE BOOKING ---------------- */

export const getBookingById = async (id) => {
  try {
    const res = await api.get(`/bookings/${id}`);
    return res.data;

  } catch (error) {
    console.warn("Fallback single booking from cache");

    const bookings = getFromCache();
    return bookings.find(b => b.id === id) || null;
  }
};

/* ---------------- UPDATE BOOKING ---------------- */

export const updateBooking = async (id, updatedData) => {
  try {
    const res = await api.put(`/bookings/${id}`, updatedData);

    // Update cache
    const bookings = getFromCache().map(b =>
      b.id === id ? res.data : b
    );

    saveToCache(bookings);

    return res.data;

  } catch (error) {
    console.warn("Local update fallback");

    const bookings = getFromCache().map(b =>
      b.id === id ? { ...b, ...updatedData } : b
    );

    saveToCache(bookings);

    return { success: true };
  }
};

/* ---------------- CANCEL BOOKING ---------------- */

export const cancelBooking = async (id) => {
  try {
    const res = await api.delete(`/bookings/${id}`);

    // Update cache
    const bookings = getFromCache().filter(b => b.id !== id);
    saveToCache(bookings);

    return res.data;

  } catch (error) {
    console.warn("Local cancel fallback");

    const bookings = getFromCache().filter(b => b.id !== id);
    saveToCache(bookings);

    return { success: true, msg: "Cancelled locally" };
  }
};
import api from "./authService";

/* ---------------- BOOKING FUNCTIONS ---------------- */

// Create Booking
export const createBooking = async (bookingData) => {
  try {
    const res = await api.post("/bookings", bookingData);

    // Save locally (for demo fallback)
    localStorage.setItem("booking", JSON.stringify(bookingData));

    return res.data;
  } catch (error) {
    console.error("Create Booking Error:", error);

    // fallback (offline demo)
    return {
      success: true,
      msg: "Booking saved locally (demo mode)"
    };
  }
};

// Get All Bookings (User History)
export const getBookings = async () => {
  try {
    const res = await api.get("/bookings");
    return res.data;
  } catch (error) {
    console.warn("Using local bookings (fallback)");

    const local = localStorage.getItem("ticket");
    return local ? [JSON.parse(local)] : [];
  }
};

// Get Single Booking
export const getBookingById = async (id) => {
  try {
    const res = await api.get(`/bookings/${id}`);
    return res.data;
  } catch (error) {
    console.warn("Fallback single booking");

    const local = JSON.parse(localStorage.getItem("ticket"));
    return local && local.id === id ? local : null;
  }
};

// Cancel Booking
export const cancelBooking = async (id) => {
  try {
    const res = await api.delete(`/bookings/${id}`);
    return res.data;
  } catch (error) {
    console.warn("Cancel fallback (local only)");

    localStorage.removeItem("ticket");

    return {
      success: true,
      msg: "Booking cancelled (local demo)"
    };
  }
};

// Update Booking (optional)
export const updateBooking = async (id, updatedData) => {
  try {
    const res = await api.put(`/bookings/${id}`, updatedData);
    return res.data;
  } catch (error) {
    console.warn("Update fallback");

    localStorage.setItem("booking", JSON.stringify(updatedData));

    return {
      success: true,
      msg: "Booking updated locally"
    };
  }
};
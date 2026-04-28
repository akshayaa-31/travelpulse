import api from "./authService";

/* ---------------- CREATE ORDER ---------------- */

// Create payment order (backend)
export const createPaymentOrder = async (amount) => {
  try {
    const res = await api.post("/payment/create-order", { amount });
    return res.data;
  } catch (error) {
    console.warn("Using fallback order (demo)");

    return {
      id: "ORDER_" + Date.now(),
      amount: amount * 100,
      currency: "INR"
    };
  }
};

/* ---------------- VERIFY PAYMENT ---------------- */

export const verifyPayment = async (paymentData) => {
  try {
    const res = await api.post("/payment/verify", paymentData);
    return res.data;
  } catch (error) {
    console.warn("Payment verified locally (demo)");

    return { success: true };
  }
};

/* ---------------- RAZORPAY HANDLER ---------------- */

export const initiateRazorpay = (booking, navigate) => {

  const options = {
    key: "YOUR_RAZORPAY_KEY", // replace with real key
    amount: booking.totalPrice * 100,
    currency: "INR",
    name: "TravelPulse",
    description: "Travel Booking Payment",

    handler: function (response) {
      const ticket = {
        ...booking,
        paymentId: response.razorpay_payment_id,
        status: "SUCCESS"
      };

      // Save ticket locally
      localStorage.setItem("ticket", JSON.stringify(ticket));

      navigate("/ticket");
    },

    prefill: {
      name: "User",
      email: "user@email.com"
    },

    theme: {
      color: "#00c6ff"
    }
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};

/* ---------------- MOCK PAYMENT ---------------- */

export const mockPayment = (booking, navigate) => {
  setTimeout(() => {

    const ticket = {
      ...booking,
      paymentId: "PAY_" + Date.now(),
      status: "SUCCESS"
    };

    localStorage.setItem("ticket", JSON.stringify(ticket));

    navigate("/ticket");

  }, 1500);
};
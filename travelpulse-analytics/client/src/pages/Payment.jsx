import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Payment() {
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [method, setMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);

  // Load booking data
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("booking"));
    if (!data) {
      navigate("/packages");
    } else {
      setBooking(data);
    }
  }, [navigate]);

  // Handle Payment
  const handlePayment = async () => {
    setLoading(true);

    // 👉 MOCK PAYMENT (for project demo)
    setTimeout(() => {
      localStorage.setItem("ticket", JSON.stringify({
        ...booking,
        paymentId: "PAY" + Date.now(),
        status: "SUCCESS"
      }));

      setLoading(false);
      navigate("/ticket");

    }, 2000);

    // 👉 REAL RAZORPAY (optional)
    /*
    const options = {
      key: "YOUR_RAZORPAY_KEY",
      amount: booking.totalPrice * 100,
      currency: "INR",
      name: "TravelPulse",
      description: "Travel Booking Payment",
      handler: function (response) {
        localStorage.setItem("ticket", JSON.stringify({
          ...booking,
          paymentId: response.razorpay_payment_id,
          status: "SUCCESS"
        }));
        navigate("/ticket");
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
    */
  };

  if (!booking) return <h2 style={{textAlign:"center"}}>Loading...</h2>;

  return (
    <div>
      <Navbar />

      <div style={styles.container}>

        <h2>💳 Payment</h2>

        {/* BOOKING SUMMARY */}
        <div style={styles.card}>
          <h3>{booking.package.name}</h3>
          <p>Transport: {booking.transport}</p>
          <p>Date: {booking.date}</p>
          <h3>Total: ₹{booking.totalPrice}</h3>
        </div>

        {/* PAYMENT METHODS */}
        <div style={styles.card}>
          <h3>Select Payment Method</h3>

          <div style={styles.methods}>
            {["UPI", "Card", "Net Banking"].map(m => (
              <div
                key={m}
                style={{
                  ...styles.methodBox,
                  background: method === m ? "#00c6ff" : "#eee",
                  color: method === m ? "#fff" : "#000"
                }}
                onClick={() => setMethod(m)}
              >
                {m}
              </div>
            ))}
          </div>
        </div>

        {/* PAYMENT DETAILS */}
        <div style={styles.card}>
          {method === "UPI" && (
            <>
              <h4>Enter UPI ID</h4>
              <input placeholder="example@upi" style={styles.input} />
            </>
          )}

          {method === "Card" && (
            <>
              <h4>Card Details</h4>
              <input placeholder="Card Number" style={styles.input} />
              <input placeholder="MM/YY" style={styles.input} />
              <input placeholder="CVV" style={styles.input} />
            </>
          )}

          {method === "Net Banking" && (
            <>
              <h4>Select Bank</h4>
              <select style={styles.input}>
                <option>SBI</option>
                <option>HDFC</option>
                <option>ICICI</option>
              </select>
            </>
          )}
        </div>

        {/* PAY BUTTON */}
        <div style={{textAlign:"center"}}>
          <button
            onClick={handlePayment}
            style={styles.btn}
            disabled={loading}
          >
            {loading ? "Processing..." : `Pay ₹${booking.totalPrice}`}
          </button>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Payment;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px",
    maxWidth: "700px",
    margin: "auto"
  },

  card: {
    background: "#fff",
    padding: "20px",
    margin: "15px 0",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  methods: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },

  methodBox: {
    padding: "10px 15px",
    borderRadius: "20px",
    cursor: "pointer"
  },

  input: {
    display: "block",
    width: "100%",
    margin: "10px 0",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  btn: {
    padding: "12px 20px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "25px",
    color: "#fff",
    cursor: "pointer"
  }
};
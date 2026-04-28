import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BusSelector from "../components/BusSelector";
import TransportSelector from "../components/TransportSelector";
import axios from "axios";

function PackageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pkg, setPkg] = useState(null);
  const [transport, setTransport] = useState("");
  const [bus, setBus] = useState(null);
  const [date, setDate] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);

  // Dummy bus data
  const buses = [
    { id: 1, name: "Volvo AC", seats: 40, type: "Luxury", price: 1000 },
    { id: 2, name: "Sleeper Bus", seats: 30, type: "Comfort", price: 800 },
  ];

  // Fetch package
  useEffect(() => {
    axios.get(`http://localhost:5000/api/packages`)
      .then(res => {
        const selected = res.data.find(p => p.id === parseInt(id));
        setPkg(selected);
        setTotalPrice(selected?.price || 0);
      });
  }, [id]);

  // Calculate total price
  useEffect(() => {
    let price = pkg?.price || 0;

    if (transport === "Flight") price += 5000;
    if (transport === "Train") price += 1500;
    if (transport === "Bus" && bus) price += bus.price;

    setTotalPrice(price);

  }, [transport, bus, pkg]);

  // Handle booking
  const handleBooking = () => {
    if (!transport || !date) {
      alert("Please select transport and date");
      return;
    }

    const bookingData = {
      package: pkg,
      transport,
      bus,
      date,
      totalPrice
    };

    localStorage.setItem("booking", JSON.stringify(bookingData));

    navigate("/payment");
  };

  if (!pkg) return <h2 style={{textAlign:"center"}}>Loading...</h2>;

  return (
    <div>
      <Navbar />

      <div style={styles.container}>

        {/* PACKAGE INFO */}
        <div style={styles.card}>
          <h2>{pkg.name}</h2>
          <p>{pkg.description || "Amazing travel experience awaits!"}</p>
          <h3>Base Price: ₹{pkg.price}</h3>
        </div>

        {/* TRANSPORT */}
        <div style={styles.card}>
          <TransportSelector
            options={["Flight", "Train", "Bus"]}
            onSelect={setTransport}
          />
        </div>

        {/* BUS SELECTOR */}
        {transport === "Bus" && (
          <div style={styles.card}>
            <BusSelector buses={buses} onSelect={setBus} />
          </div>
        )}

        {/* DATE */}
        <div style={styles.card}>
          <h3>Select Travel Date</h3>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* PRICE SUMMARY */}
        <div style={styles.summary}>
          <h2>Total Price: ₹{totalPrice}</h2>

          <button onClick={handleBooking} style={styles.btn}>
            Proceed to Payment 💳
          </button>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default PackageDetails;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px",
    maxWidth: "800px",
    margin: "auto"
  },

  card: {
    background: "#fff",
    padding: "20px",
    margin: "15px 0",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "100%"
  },

  summary: {
    textAlign: "center",
    marginTop: "20px"
  },

  btn: {
    padding: "12px 20px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "25px",
    color: "#fff",
    cursor: "pointer",
    marginTop: "10px"
  }
};
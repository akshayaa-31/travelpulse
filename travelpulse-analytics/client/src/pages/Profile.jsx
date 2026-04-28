import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Profile() {

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    image: ""
  });

  const [editMode, setEditMode] = useState(false);

  const [bookings, setBookings] = useState([]);

  // Load user data
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("profile"));
    const ticket = JSON.parse(localStorage.getItem("ticket"));

    if (savedUser) setUser(savedUser);
    if (ticket) setBookings([ticket]); // demo
  }, []);

  // Handle input
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Image upload
  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setUser({ ...user, image: reader.result });
    };

    if (file) reader.readAsDataURL(file);
  };

  // Save profile
  const handleSave = () => {
    localStorage.setItem("profile", JSON.stringify(user));
    setEditMode(false);
    alert("Profile updated!");
  };

  return (
    <div>
      <Navbar />

      <div style={styles.container}>

        <h2>👤 Profile</h2>

        {/* PROFILE CARD */}
        <div style={styles.card}>

          <div style={{ textAlign: "center" }}>
            <img
              src={user.image || "https://via.placeholder.com/120"}
              alt="profile"
              style={styles.image}
            />

            {editMode && (
              <input type="file" onChange={handleImage} />
            )}
          </div>

          <div>

            <input
              name="name"
              value={user.name}
              onChange={handleChange}
              disabled={!editMode}
              placeholder="Name"
              style={styles.input}
            />

            <input
              name="email"
              value={user.email}
              onChange={handleChange}
              disabled={!editMode}
              placeholder="Email"
              style={styles.input}
            />

            <input
              name="phone"
              value={user.phone}
              onChange={handleChange}
              disabled={!editMode}
              placeholder="Phone"
              style={styles.input}
            />

          </div>

          {/* BUTTONS */}
          <div style={{ textAlign: "center" }}>
            {editMode ? (
              <button style={styles.btn} onClick={handleSave}>
                Save Changes
              </button>
            ) : (
              <button style={styles.btn} onClick={() => setEditMode(true)}>
                Edit Profile
              </button>
            )}
          </div>

        </div>

        {/* BOOKINGS */}
        <div style={styles.card}>
          <h3>📦 Recent Bookings</h3>

          {bookings.length === 0 && <p>No bookings yet</p>}

          {bookings.map((b, index) => (
            <div key={index} style={styles.booking}>
              <h4>{b.package.name}</h4>
              <p>Date: {b.date}</p>
              <p>Transport: {b.transport}</p>
              <p>Amount: ₹{b.totalPrice}</p>
            </div>
          ))}

        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Profile;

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

  image: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px"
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
    padding: "10px 20px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "25px",
    color: "#fff",
    cursor: "pointer"
  },

  booking: {
    padding: "10px",
    marginTop: "10px",
    borderBottom: "1px solid #ccc"
  }
};
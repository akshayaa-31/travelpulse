import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validation
  const validate = () => {
    if (!form.name || !form.email || !form.message) {
      return "All fields are required";
    }
    if (!form.email.includes("@")) {
      return "Invalid email";
    }
    return "";
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validate();
    if (err) {
      setError(err);
      setSuccess("");
      return;
    }

    // 👉 For now: simulate sending
    setTimeout(() => {
      setSuccess("Message sent successfully! ✅");
      setError("");
      setForm({ name: "", email: "", message: "" });
    }, 1000);
  };

  return (
    <div>
      <Navbar />

      <div style={styles.container}>

        <h2>📩 Contact Us</h2>
        <p>Have questions? We’d love to hear from you!</p>

        <div style={styles.card}>

          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}

          <form onSubmit={handleSubmit}>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              style={styles.input}
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              style={styles.input}
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="4"
              style={styles.input}
            />

            <button type="submit" style={styles.btn}>
              Send Message
            </button>

          </form>

        </div>

        {/* CONTACT INFO */}
        <div style={styles.card}>
          <h3>📍 Our Office</h3>
          <p>Bangalore, India</p>
          <p>Email: support@travelpulse.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Contact;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px",
    maxWidth: "600px",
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
    width: "100%",
    padding: "10px",
    margin: "10px 0",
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

  error: {
    color: "red"
  },

  success: {
    color: "green"
  }
};
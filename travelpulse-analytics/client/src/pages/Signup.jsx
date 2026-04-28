import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Password strength check
  const getPasswordStrength = (password) => {
    if (password.length < 6) return "Weak";
    if (password.match(/^(?=.*[A-Z])(?=.*[0-9])/)) return "Strong";
    return "Medium";
  };

  // Validation
  const validate = () => {
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      return "All fields are required";
    }
    if (!form.email.includes("@")) {
      return "Invalid email";
    }
    if (form.password.length < 6) {
      return "Password must be at least 6 characters";
    }
    if (form.password !== form.confirmPassword) {
      return "Passwords do not match";
    }
    return "";
  };

  // Signup API
  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/signup", form);

      alert("Signup successful!");
      navigate("/");

    } catch (err) {
      setError(err.response?.data?.msg || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>
        <h2>Create Account 🚀</h2>
        <p style={styles.subtitle}>Join TravelPulse today</p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSignup}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />

          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={styles.input}
            />

            <span 
              onClick={() => setShowPassword(!showPassword)}
              style={styles.eye}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          {/* Password Strength */}
          {form.password && (
            <p style={styles.strength}>
              Strength: {getPasswordStrength(form.password)}
            </p>
          )}

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Creating Account..." : "Signup"}
          </button>

        </form>

        <p style={styles.linkText}>
          Already have an account?{" "}
          <Link to="/" style={styles.link}>Login</Link>
        </p>
      </div>

    </div>
  );
}

export default Signup;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #141e30, #243b55)"
  },

  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    width: "340px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center"
  },

  subtitle: {
    marginBottom: "15px",
    color: "#777"
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "20px",
    color: "#fff",
    cursor: "pointer",
    marginTop: "10px"
  },

  error: {
    color: "red",
    fontSize: "0.9rem"
  },

  linkText: {
    marginTop: "15px"
  },

  link: {
    color: "#00c6ff",
    textDecoration: "none",
    fontWeight: "500"
  },

  eye: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer"
  },

  strength: {
    fontSize: "0.8rem",
    textAlign: "left",
    marginTop: "-5px"
  }
};
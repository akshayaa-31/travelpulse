import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [toggleMenu, setToggleMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      
      {/* Logo */}
      <div style={styles.logo}>
        🌍 TravelPulse
      </div>

      {/* Mobile Toggle */}
      <div style={styles.hamburger} onClick={() => setToggleMenu(!toggleMenu)}>
        ☰
      </div>

      {/* Links */}
      <div style={{
        ...styles.links,
        ...(toggleMenu ? styles.mobileMenu : {})
      }}>
        <Link to="/home" style={styles.link}>Home</Link>
        <Link to="/packages" style={styles.link}>Packages</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
        <Link to="/help" style={styles.link}>Help</Link>

        {isLoggedIn && (
          <>
            <Link to="/profile" style={styles.link}>Profile</Link>
            <Link to="/settings" style={styles.link}>Settings</Link>
          </>
        )}

        {/* Auth Buttons */}
        {!isLoggedIn ? (
          <>
            <Link to="/" style={styles.loginBtn}>Login</Link>
            <Link to="/signup" style={styles.signupBtn}>Signup</Link>
          </>
        ) : (
          <button onClick={logout} style={styles.logoutBtn}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

/* ------------------ STYLES ------------------ */

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 30px",
    background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
    color: "#fff",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },

  logo: {
    fontSize: "1.5rem",
    fontWeight: "600",
    cursor: "pointer"
  },

  links: {
    display: "flex",
    alignItems: "center",
    gap: "15px"
  },

  link: {
    textDecoration: "none",
    color: "#fff",
    fontWeight: "500",
    transition: "0.3s"
  },

  loginBtn: {
    padding: "6px 15px",
    border: "1px solid #00c6ff",
    borderRadius: "20px",
    color: "#00c6ff",
    textDecoration: "none"
  },

  signupBtn: {
    padding: "6px 15px",
    background: "#00c6ff",
    borderRadius: "20px",
    color: "#fff",
    textDecoration: "none"
  },

  logoutBtn: {
    padding: "6px 15px",
    background: "#ff4d4d",
    border: "none",
    borderRadius: "20px",
    color: "#fff",
    cursor: "pointer"
  },

  hamburger: {
    display: "none",
    fontSize: "1.5rem",
    cursor: "pointer"
  },

  mobileMenu: {
    position: "absolute",
    top: "60px",
    right: "20px",
    background: "#203a43",
    flexDirection: "column",
    padding: "15px",
    borderRadius: "10px"
  }
};
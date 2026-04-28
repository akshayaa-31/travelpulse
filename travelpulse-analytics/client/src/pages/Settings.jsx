import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Settings() {

  const [profile, setProfile] = useState({
    name: "",
    email: ""
  });

  const [password, setPassword] = useState({
    current: "",
    newPass: "",
    confirm: ""
  });

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  // Load saved settings
  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("profile"));
    const savedSettings = JSON.parse(localStorage.getItem("settings"));

    if (savedProfile) setProfile(savedProfile);
    if (savedSettings) {
      setDarkMode(savedSettings.darkMode);
      setNotifications(savedSettings.notifications);
    }
  }, []);

  // Save Profile
  const handleProfileSave = () => {
    localStorage.setItem("profile", JSON.stringify(profile));
    alert("Profile updated successfully!");
  };

  // Change Password
  const handlePasswordChange = () => {
    if (!password.current || !password.newPass || !password.confirm) {
      alert("All fields required");
      return;
    }

    if (password.newPass !== password.confirm) {
      alert("Passwords do not match");
      return;
    }

    alert("Password changed successfully!");
    setPassword({ current: "", newPass: "", confirm: "" });
  };

  // Save Settings
  const handleSettingsSave = () => {
    localStorage.setItem("settings", JSON.stringify({
      darkMode,
      notifications
    }));
    alert("Settings saved!");
  };

  return (
    <div style={darkMode ? styles.darkBg : {}}>
      <Navbar />

      <div style={styles.container}>

        <h2>⚙️ Settings</h2>

        {/* PROFILE */}
        <div style={styles.card}>
          <h3>Profile</h3>

          <input
            placeholder="Name"
            value={profile.name}
            onChange={e => setProfile({...profile, name:e.target.value})}
            style={styles.input}
          />

          <input
            placeholder="Email"
            value={profile.email}
            onChange={e => setProfile({...profile, email:e.target.value})}
            style={styles.input}
          />

          <button style={styles.btn} onClick={handleProfileSave}>
            Save Profile
          </button>
        </div>

        {/* PASSWORD */}
        <div style={styles.card}>
          <h3>Change Password</h3>

          <input
            type="password"
            placeholder="Current Password"
            value={password.current}
            onChange={e => setPassword({...password, current:e.target.value})}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="New Password"
            value={password.newPass}
            onChange={e => setPassword({...password, newPass:e.target.value})}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={password.confirm}
            onChange={e => setPassword({...password, confirm:e.target.value})}
            style={styles.input}
          />

          <button style={styles.btn} onClick={handlePasswordChange}>
            Change Password
          </button>
        </div>

        {/* PREFERENCES */}
        <div style={styles.card}>
          <h3>Preferences</h3>

          <div style={styles.toggleRow}>
            <span>🌙 Dark Mode</span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
          </div>

          <div style={styles.toggleRow}>
            <span>🔔 Notifications</span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
          </div>

          <button style={styles.btn} onClick={handleSettingsSave}>
            Save Preferences
          </button>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Settings;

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

  input: {
    display: "block",
    width: "100%",
    margin: "10px 0",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  btn: {
    padding: "10px 15px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "20px",
    color: "#fff",
    cursor: "pointer"
  },

  toggleRow: {
    display: "flex",
    justifyContent: "space-between",
    margin: "10px 0"
  },

  darkBg: {
    background: "#121212",
    color: "#fff",
    minHeight: "100vh"
  }
};
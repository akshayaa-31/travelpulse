import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

function Home() {

  const [stats, setStats] = useState({
    users: 0,
    bookings: 0,
    revenue: 0
  });

  const [packages, setPackages] = useState([]);

  // Fetch data
  useEffect(() => {
    // Fake API for now (you can connect backend later)
    setStats({
      users: 1200,
      bookings: 340,
      revenue: 560000
    });

    axios.get("http://localhost:5000/api/packages")
      .then(res => setPackages(res.data))
      .catch(() => {});
  }, []);

  // Chart Data
  const chartData = [
    { name: "Jan", bookings: 40 },
    { name: "Feb", bookings: 80 },
    { name: "Mar", bookings: 65 },
    { name: "Apr", bookings: 120 },
  ];

  return (
    <div>
      <Navbar />

      <div style={styles.container}>

        {/* HERO */}
        <div style={styles.hero}>
          <h1>Welcome to TravelPulse 🌍</h1>
          <p>Explore smart travel analytics & plan your trips</p>
        </div>

        {/* STATS */}
        <div style={styles.stats}>
          <div style={styles.card}>
            <h3>{stats.users}</h3>
            <p>Users</p>
          </div>

          <div style={styles.card}>
            <h3>{stats.bookings}</h3>
            <p>Bookings</p>
          </div>

          <div style={styles.card}>
            <h3>₹{stats.revenue}</h3>
            <p>Revenue</p>
          </div>
        </div>

        {/* CHART */}
        <div style={styles.chartBox}>
          <h2>Monthly Bookings 📊</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="bookings" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PACKAGES */}
        <div>
          <h2>Popular Packages</h2>

          <div style={styles.packageGrid}>
            {packages.slice(0, 3).map(pkg => (
              <div key={pkg.id} style={styles.packageCard}>
                <h4>{pkg.name}</h4>
                <p>₹{pkg.price}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Home;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px"
  },

  hero: {
    textAlign: "center",
    marginBottom: "30px"
  },

  stats: {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "30px",
    flexWrap: "wrap"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "150px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    margin: "10px"
  },

  chartBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "30px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  packageGrid: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap"
  },

  packageCard: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  }
};
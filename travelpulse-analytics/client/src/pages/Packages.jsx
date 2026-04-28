import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PackageCard from "../components/PackageCard";
import axios from "axios";

function Packages() {

  const [packages, setPackages] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [priceFilter, setPriceFilter] = useState("");

  // Fetch packages
  useEffect(() => {
    axios.get("http://localhost:5000/api/packages")
      .then(res => {
        setPackages(res.data);
        setFiltered(res.data);
      })
      .catch(() => {
        // fallback dummy data
        const data = [
          { id:1, name:"Goa Beach", price:10000, description:"Enjoy beaches" },
          { id:2, name:"Manali Hills", price:15000, description:"Mountain trip" },
          { id:3, name:"Dubai Tour", price:50000, description:"Luxury travel" }
        ];
        setPackages(data);
        setFiltered(data);
      });
  }, []);

  // Filter logic
  useEffect(() => {
    let temp = [...packages];

    // Search
    if (search) {
      temp = temp.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Price filter
    if (priceFilter === "low") {
      temp = temp.filter(p => p.price < 15000);
    } else if (priceFilter === "high") {
      temp = temp.filter(p => p.price >= 15000);
    }

    // Sorting
    if (sort === "asc") {
      temp.sort((a, b) => a.price - b.price);
    } else if (sort === "desc") {
      temp.sort((a, b) => b.price - a.price);
    }

    setFiltered(temp);

  }, [search, sort, priceFilter, packages]);

  return (
    <div>
      <Navbar />

      <div style={styles.container}>

        <h2>🌍 Explore Packages</h2>

        {/* FILTERS */}
        <div style={styles.filters}>

          <input
            type="text"
            placeholder="Search destinations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={styles.input}
          />

          <select onChange={e => setSort(e.target.value)} style={styles.select}>
            <option value="">Sort</option>
            <option value="asc">Price Low → High</option>
            <option value="desc">Price High → Low</option>
          </select>

          <select onChange={e => setPriceFilter(e.target.value)} style={styles.select}>
            <option value="">Filter</option>
            <option value="low">Below ₹15,000</option>
            <option value="high">Above ₹15,000</option>
          </select>

        </div>

        {/* PACKAGES GRID */}
        <div style={styles.grid}>
          {filtered.length === 0 ? (
            <p>No packages found</p>
          ) : (
            filtered.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))
          )}
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Packages;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px"
  },

  filters: {
    display: "flex",
    gap: "10px",
    margin: "20px 0",
    flexWrap: "wrap"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px"
  }
};
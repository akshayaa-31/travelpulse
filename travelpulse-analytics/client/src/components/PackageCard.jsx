import React from "react";
import { useNavigate } from "react-router-dom";

function PackageCard({ pkg }) {
  const navigate = useNavigate();

  return (
    <div style={styles.card}>
      <img src={pkg.image || "https://via.placeholder.com/300"} alt="" style={styles.img} />
      
      <div style={styles.content}>
        <h3>{pkg.name}</h3>
        <p>{pkg.description}</p>
        <h4>₹{pkg.price}</h4>

        <button onClick={() => navigate(`/package/${pkg.id}`)} style={styles.btn}>
          View Details
        </button>
      </div>
    </div>
  );
}

export default PackageCard;

const styles = {
  card: {
    width: "300px",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    margin: "15px",
    background: "#fff"
  },
  img: {
    width: "100%",
    height: "180px",
    objectFit: "cover"
  },
  content: {
    padding: "15px"
  },
  btn: {
    background: "#00c6ff",
    border: "none",
    padding: "8px 15px",
    borderRadius: "20px",
    color: "#fff",
    cursor: "pointer"
  }
};
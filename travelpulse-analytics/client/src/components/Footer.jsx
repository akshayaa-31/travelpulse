import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        <div>
          <h3>🌍 TravelPulse</h3>
          <p>Smart travel analytics & booking platform</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <p>Home</p>
          <p>Packages</p>
          <p>Contact</p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Email: support@travelpulse.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <p style={styles.copy}>© 2026 TravelPulse. All rights reserved.</p>
    </footer>
  );
}

export default Footer;

const styles = {
  footer: {
    background: "#0f2027",
    color: "#fff",
    padding: "30px 20px",
    marginTop: "50px"
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap"
  },
  copy: {
    textAlign: "center",
    marginTop: "20px",
    opacity: 0.7
  }
};
import React from "react";
import QRCode from "react-qr-code";

function QRCodeDisplay({ data }) {
  return (
    <div style={styles.container}>
      <h3>Your Ticket QR</h3>

      <div style={styles.qrBox}>
        <QRCode value={JSON.stringify(data)} size={200} />
      </div>

      <p>Scan this QR at entry</p>
    </div>
  );
}

export default QRCodeDisplay;

const styles = {
  container: {
    textAlign: "center",
    marginTop: "20px"
  },
  qrBox: {
    padding: "15px",
    background: "#fff",
    display: "inline-block",
    borderRadius: "10px"
  }
};
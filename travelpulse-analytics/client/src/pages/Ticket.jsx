import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import QRCodeDisplay from "../components/QRCodeDisplay";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function Ticket() {
  const navigate = useNavigate();
  const ticketRef = useRef();

  const [ticket, setTicket] = useState(null);

  // Load ticket data
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("ticket"));
    if (!data) {
      navigate("/packages");
    } else {
      setTicket(data);
    }
  }, [navigate]);

  // Download PDF
  const downloadPDF = async () => {
    const element = ticketRef.current;

    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 10, 10, 180, 0);
    pdf.save("TravelPulse_Ticket.pdf");
  };

  if (!ticket) return <h2 style={{textAlign:"center"}}>Loading...</h2>;

  return (
    <div>
      <Navbar />

      <div style={styles.container}>

        <h2 style={{textAlign:"center"}}>🎉 Booking Confirmed!</h2>

        {/* TICKET CARD */}
        <div style={styles.ticketCard} ref={ticketRef}>

          <h2>🌍 TravelPulse Ticket</h2>

          <hr />

          <p><b>Package:</b> {ticket.package.name}</p>
          <p><b>Transport:</b> {ticket.transport}</p>

          {ticket.bus && (
            <p><b>Bus:</b> {ticket.bus.name}</p>
          )}

          <p><b>Date:</b> {ticket.date}</p>
          <p><b>Total Paid:</b> ₹{ticket.totalPrice}</p>
          <p><b>Payment ID:</b> {ticket.paymentId}</p>

          {/* QR CODE */}
          <QRCodeDisplay data={ticket} />

        </div>

        {/* BUTTONS */}
        <div style={styles.btnContainer}>
          <button style={styles.btn} onClick={downloadPDF}>
            Download Ticket PDF 📄
          </button>

          <button style={styles.homeBtn} onClick={() => navigate("/home")}>
            Go to Home
          </button>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Ticket;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px",
    maxWidth: "700px",
    margin: "auto"
  },

  ticketCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    textAlign: "center"
  },

  btnContainer: {
    marginTop: "20px",
    textAlign: "center"
  },

  btn: {
    padding: "12px 20px",
    margin: "10px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "25px",
    color: "#fff",
    cursor: "pointer"
  },

  homeBtn: {
    padding: "12px 20px",
    margin: "10px",
    background: "#28a745",
    border: "none",
    borderRadius: "25px",
    color: "#fff",
    cursor: "pointer"
  }
};
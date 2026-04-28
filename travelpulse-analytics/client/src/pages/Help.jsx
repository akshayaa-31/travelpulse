import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Help() {

  const [search, setSearch] = useState("");
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");

  // FAQ Data
  const faqs = [
    { q: "How to book a package?", a: "Go to Packages → Select → Book → Payment" },
    { q: "Can I cancel booking?", a: "Currently cancellation is not available" },
    { q: "What payment methods are supported?", a: "UPI, Card, Net Banking" },
    { q: "How do I get my ticket?", a: "After payment, ticket is generated with QR code" }
  ];

  // Filter FAQ
  const filteredFaqs = faqs.filter(f =>
    f.q.toLowerCase().includes(search.toLowerCase())
  );

  // Simple chatbot logic
  const handleChat = () => {
    if (!input) return;

    const userMsg = { type: "user", text: input };
    let botReply = "Sorry, I didn't understand.";

    if (input.toLowerCase().includes("book")) {
      botReply = "Go to Packages page and select a package to book.";
    } else if (input.toLowerCase().includes("payment")) {
      botReply = "We support UPI, Card, and Net Banking.";
    } else if (input.toLowerCase().includes("ticket")) {
      botReply = "After payment, you will receive a QR ticket.";
    }

    setChat([...chat, userMsg, { type: "bot", text: botReply }]);
    setInput("");
  };

  return (
    <div>
      <Navbar />

      <div style={styles.container}>

        <h2>❓ Help & Support</h2>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search help..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.input}
        />

        {/* FAQ */}
        <div style={styles.card}>
          <h3>FAQs</h3>

          {filteredFaqs.map((f, i) => (
            <div key={i} style={styles.faq}>
              <b>{f.q}</b>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        {/* CHATBOT */}
        <div style={styles.card}>
          <h3>🤖 Chat Support</h3>

          <div style={styles.chatBox}>
            {chat.map((c, i) => (
              <div
                key={i}
                style={{
                  textAlign: c.type === "user" ? "right" : "left",
                  margin: "5px"
                }}
              >
                <span style={{
                  background: c.type === "user" ? "#00c6ff" : "#eee",
                  color: c.type === "user" ? "#fff" : "#000",
                  padding: "8px 12px",
                  borderRadius: "15px",
                  display: "inline-block"
                }}>
                  {c.text}
                </span>
              </div>
            ))}
          </div>

          <div style={styles.chatInput}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask something..."
              style={{...styles.input, margin:0}}
            />
            <button onClick={handleChat} style={styles.btn}>Send</button>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Help;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px",
    maxWidth: "700px",
    margin: "auto"
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  card: {
    background: "#fff",
    padding: "20px",
    margin: "15px 0",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  faq: {
    marginBottom: "10px",
    borderBottom: "1px solid #ccc",
    paddingBottom: "5px"
  },

  chatBox: {
    height: "200px",
    overflowY: "auto",
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "10px"
  },

  chatInput: {
    display: "flex",
    gap: "10px"
  },

  btn: {
    padding: "10px 15px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    cursor: "pointer"
  }
};
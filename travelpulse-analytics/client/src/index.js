import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

/* ---------------- CONTEXT ---------------- */
import { AuthProvider } from "./context/AuthContext";

/* ---------------- GLOBAL STYLES ---------------- */
// (Optional if you create global CSS)
import "./assets/styles/global.css";

/* ---------------- ROOT ---------------- */
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
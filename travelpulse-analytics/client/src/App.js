import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthContext } from "./context/AuthContext";

/* ---------------- PAGES ---------------- */
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Packages from "./pages/Packages";
import PackageDetails from "./pages/PackageDetails";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Payment from "./pages/Payment";
import Ticket from "./pages/Ticket";
import Contact from "./pages/Contact";
import Help from "./pages/Help";

/* ---------------- PROTECTED ROUTE ---------------- */

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);

  if (loading) return <h2 style={{textAlign:"center"}}>Loading...</h2>;

  return isAuthenticated ? children : <Navigate to="/" />;
};

/* ---------------- APP ---------------- */

function App() {
  return (
    <Router>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* PROTECTED ROUTES */}
        <Route path="/home" element={
          <ProtectedRoute><Home /></ProtectedRoute>
        } />

        <Route path="/packages" element={
          <ProtectedRoute><Packages /></ProtectedRoute>
        } />

        <Route path="/package/:id" element={
          <ProtectedRoute><PackageDetails /></ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        } />

        <Route path="/settings" element={
          <ProtectedRoute><Settings /></ProtectedRoute>
        } />

        <Route path="/payment" element={
          <ProtectedRoute><Payment /></ProtectedRoute>
        } />

        <Route path="/ticket" element={
          <ProtectedRoute><Ticket /></ProtectedRoute>
        } />

        <Route path="/contact" element={
          <ProtectedRoute><Contact /></ProtectedRoute>
        } />

        <Route path="/help" element={
          <ProtectedRoute><Help /></ProtectedRoute>
        } />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;
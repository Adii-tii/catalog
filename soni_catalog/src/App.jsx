// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // ✅ Proper import
import Navbar from "./components/Navbar";
import OurCollection from "./components/pages/OurCollection";
import AboutUs from "./components/pages/AboutUs"; // ✅ make sure this file exists
import MinimalFooter from "./components/Footer";
import AdminDashboard from "./components/pages/AdminDashboard";

export default function App() {
  return (
    // Use Inter as the default sans-serif font for the whole app
    <div className="font-inter">
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<OurCollection />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        <MinimalFooter />
      </Router>
    </div>
  );
}

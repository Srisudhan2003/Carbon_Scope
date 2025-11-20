import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./UserDashboard.css";

export default function UserDashboard() {
  const nav = useNavigate();
  const username = localStorage.getItem("username") ;

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    nav("/");
  }

  return (
    <div className="user-layout">

      {/* ---------------- HEADER ---------------- */}
      <header className="topbar">
        <div className="brand-text">Carbon Scope - User DashBoard</div>

        <div className="top-right">
          <button className="btn ghost" onClick={logout}>Logout</button>
        </div>
      </header>


      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="main-content">

        {/* Welcome Card */}
        <div className="card welcome-card">
          <h2>Welcome Back {username}! </h2>
          <p>Your eco-friendly actions make a real impact.</p>

          <div className="quick-actions">
            <Link to="/user/challenges" className="btn secondary">Challenges</Link>
            <Link to="/user/emotion-map" className="btn secondary">Emotion Map</Link>
            <Link to="/user/food-carbon" className="btn secondary">Food Carbon</Link>
             <Link to="/user/appliance-efficiency" className="btn secondary">Appliance Efficiency</Link>
          </div>
        </div>

        {/* Info Grid Section */}
        <div className="info-grid">

          <div className="card info-card">
            <h3>🔥 Challenges</h3>
            <p>Complete eco challenges and earn points.</p>
          </div>

          <div className="card info-card">
            <h3>🧠 Emotion Map</h3>
            <p>Understand how mood affects your eco decisions.</p>
          </div>

          <div className="card info-card">
             <h3>🥗 Food Carbon</h3>
             <p>Track how your food choices impact CO₂ levels.</p>
             </div>

          <div className="card info-card">
             <h3>🔌 Appliance Efficiency</h3>
             <p>Track CO₂ from your home appliance usage.</p>
          </div>



        </div>

      </main>


      {/* ---------------- FOOTER ---------------- */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
        </p>
      </footer>

    </div>
  );
}

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const nav = useNavigate();

  function logout() {
    localStorage.removeItem("auth");
    nav("/");
  }

  return (
    <div className="admin-dashboard-page">

      {/* ---------- HEADER ---------- */}
      <header className="admin-dashboard-header">
        <div className="brand-text">Carbon Scope - Admin Dashboard</div>

        <div className="top-right">
          <button className="btn ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="admin-dashboard-main">

        <div className="card welcome-card">
          <h2>Welcome Admin!</h2>
          <p>You manage all operations of Carbon Scope.</p>

          <div className="quick-actions">
            <Link to="/admin/manage-users" className="btn secondary">Manage Users</Link>
            <Link to="/admin/challenges" className="btn secondary">Challenges</Link>
            <Link to="/admin/emotion-map" className="btn secondary">Emotion Map</Link>
            <Link to="/admin/food-carbon" className="btn secondary">Food Carbon</Link>
            <Link to="/admin/appliance-efficiency" className="btn secondary">Appliance Efficiency</Link>

          </div>
        </div>

        <div className="info-grid">
          <div className="card info-card">
            <h3>👥 Users</h3>
            <p>Approve or reject user registrations.</p>
          </div>

          <div className="card info-card">
            <h3>🔥 Challenges</h3>
            <p>Create or assign eco challenges.</p>
          </div>

          <div className="card info-card">
            <h3>🧠 Emotion Map</h3>
            <p>Monitor mood-based carbon insights.</p>
          </div>
        </div>


        <div className="card info-card">
          <h3>🥗 Food Carbon</h3>
          <p>View food-related CO₂ logs of all users.</p>
       </div>

       <div className="card info-card">
           <h3>🔌 Appliance Efficiency</h3>
           <p>Monitor home appliance CO₂ emissions.</p>
       </div>


      </main>

      <footer className="admin-dashboard-footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import API from "../api";
import "./AdminApplianceEfficiency.css";

export default function AdminApplianceEfficiency() {
  const [logs, setLogs] = useState([]);

  function logout() {
    localStorage.removeItem("auth");
    window.location.href = "/";
  }

  useEffect(() => {
    API.get("/appliance-efficiency/").then((res) => setLogs(res.data));
  }, []);

  return (
    <div className="app-admin-page">

      {/* HEADER */}
      <header className="aa-topbar">
        <div className="aa-brand-text">Carbon Scope </div>
        <button className="aa-btn-ghost" onClick={logout}>Logout</button>
      </header>

      {/* MAIN */}
      <main className="aa-main">

        <h1 className="aa-title">All Users – Appliance Efficiency Logs</h1>

        <div className="aa-grid">
          {logs.map((log) => (
            <div className="aa-card" key={log.id}>
              <h3 className="aa-username">User: {log.username}</h3>

              <p><b>Appliance:</b> {log.appliance}</p>
              <p><b>Rating:</b> {log.energy_rating} Stars</p>
              <p><b>Usage:</b> {log.daily_usage_hours} hrs/day</p>
              <p><b>CO₂:</b> {log.estimated_co2} kg</p>
              <p><b>Score:</b> {log.efficiency_score}/10</p>
              <p><b>Advice:</b> {log.suggestion}</p>

              <p className="aa-time"><b>
                 Date & Time :</b>{new Date(log.date_logged).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

      </main>

      {/* FOOTER */}
      <footer className="aa-footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>

    </div>
  );
}

import React, { useEffect, useState } from "react";
import API from "../api";
import "./AdminFoodCarbonPage.css";

export default function AdminFoodCarbonPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  function logout() {
    localStorage.removeItem("auth");
    window.location.href = "/";
  }

  useEffect(() => {
    API.get("/food-carbon/")
      .then((res) => setLogs(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="food-admin-page">

      {/* ---------------- HEADER ---------------- */}
      <header className="fa-topbar">
        <div className="fa-brand-text">Carbon Scope</div>
        <button className="fa-btn-ghost" onClick={logout}>Logout</button>
      </header>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="fa-main">
        <h1 className="fa-title">All Users – Food Carbon Logs</h1>

        {loading ? (
          <p className="fa-loading">Loading...</p>
        ) : (
          <div className="fa-grid-cards">
            {logs.map((log) => (
              <div key={log.id} className="fa-card">
                <h3 className="fa-username">User: {log.username}</h3>
                <p><b>Food:</b> {log.food_type}</p>
                <p><b>Servings:</b> {log.servings}</p>
                <p><b>CO₂:</b> {log.carbon_generated} kg</p>
                <p><b>Score:</b> {log.sustainability_score}/10</p>
                <p><b>Advice:</b> {log.advice}</p>
                <p className="fa-time"><b>
                  Date & Time :</b>{new Date(log.date_logged).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="fa-footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>

    </div>
  );
}

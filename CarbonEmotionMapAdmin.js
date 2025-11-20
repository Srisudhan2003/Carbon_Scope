import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./CarbonEmotionMapAdmin.css";

export default function CarbonEmotionMapAdmin() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  async function loadLogs() {
    setLoading(true);
    try {
      const res = await API.get("/emotion-map/");
      setLogs(res.data);
    } catch (err) {
      console.error("Error loading logs:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLogs();
  }, []);

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    nav("/");
  }

  return (
    <div className="emotion-admin-page">

      {/* ---------- HEADER ---------- */}
      <header className="emotion-topbar">
        <div className="brand-text">Carbon Scope – Emotion Analytics</div>

        <div className="top-right">
          <button className="btn ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="main-content">

        <h2 className="title">Emotion Analytics (Admin)</h2>

        <div className="admin-card">
          {loading ? (
            <p>Loading logs...</p>
          ) : logs.length === 0 ? (
            <p>No emotion logs available.</p>
          ) : (
            <table className="table emotion-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Mood</th>
                  <th>Behavior</th>
                  <th>Intensity</th>
                  <th>CO₂ Risk</th>
                  <th>Stress</th>
                  <th>Positivity</th>
                  <th>Suggestion</th>
                  <th>Date Logged</th>
                </tr>
              </thead>

              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td>{log.username}</td>
                    <td>{log.mood}</td>
                    <td>{log.behavior}</td>
                    <td>{log.mood_intensity}</td>
                    <td>{log.predicted_co2_risk}</td>
                    <td>{log.stress_level}</td>
                    <td>{log.positivity_index}</td>
                    <td>{log.behavior_comment}</td>
                    <td>{new Date(log.date_logged).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>

    </div>
  );
}

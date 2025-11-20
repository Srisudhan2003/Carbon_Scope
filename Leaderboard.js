import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./Leaderboard.css";

export default function Leaderboard() {
  const [data, setData] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    loadLeaderboard();
  }, []);

  async function loadLeaderboard() {
    const res = await API.get("/leaderboard/");
    setData(res.data);
  }

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    nav("/");
  }

  return (
    <div className="leaderboard-page">

      {/* ---------- HEADER ---------- */}
      <header className="leader-header">
        <div className="brand-text">Carbon Scope – Eco Challenge Leaderboard</div>

        <div className="top-right">
          <button className="btn ghost" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="leader-main">

        <h2 className="title">🏆 Eco Challenge Leaderboard</h2>

        <div className="leader-card">
          <table className="leader-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Username</th>
                <th>Total Points</th>
                <th>CO₂ Saved (kg)</th>
                <th>Completed</th>
              </tr>
            </thead>

            <tbody>
              {data.map((u, index) => (
                <tr key={u.username}>
                  <td>
                    {index === 0
                      ? "🥇"
                      : index === 1
                      ? "🥈"
                      : index === 2
                      ? "🥉"
                      : index + 1}
                  </td>
                  <td>{u.username}</td>
                  <td>{u.total_points}</td>
                  <td>{u.carbon_saved}</td>
                  <td>{u.completed_challenges}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="leader-footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>

    </div>
  );
}

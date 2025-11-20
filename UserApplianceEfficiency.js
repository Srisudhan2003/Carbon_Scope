import React, { useEffect, useState } from "react";
import API from "../api";
import "./UserApplianceEfficiency.css";

export default function UserApplianceEfficiency() {
  const userId = localStorage.getItem("user_id");
  const username = localStorage.getItem("username") || "User";

  const [form, setForm] = useState({
    appliance: "ac",
    energy_rating: 3,
    daily_usage_hours: 1,
  });

  const [logs, setLogs] = useState([]);

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    localStorage.removeItem("user_id");
    window.location.href = "/";
  }

  const fetchLogs = () => {
    API.get("/appliance-efficiency/").then((res) => {
      const filtered = res.data.filter((l) => String(l.user) === String(userId));
      setLogs(filtered);
    });
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const submit = (e) => {
    e.preventDefault();

    API.post("/appliance-efficiency/", { ...form, user: userId }).then(() => {
      fetchLogs();
    });
  };

  return (
    <div className="app-user-page">

      {/* HEADER */}
      <header className="au-topbar">
        <div className="au-brand-text">Carbon Scope – Appliance Efficiency</div>
        <div className="au-top-right">
          <span className="au-welcome-user">Hello, {username}</span>
          <button className="au-btn-ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* MAIN */}
      <main className="au-main">

        <h1 className="au-title">Track Appliance CO₂ Impact</h1>

        {/* FORM */}
        <form className="au-form" onSubmit={submit}>
          <label>
            Appliance
            <select
              value={form.appliance}
              onChange={(e) => setForm({ ...form, appliance: e.target.value })}
            >
              <option value="ac">Air Conditioner</option>
              <option value="fridge">Refrigerator</option>
              <option value="washing_machine">Washing Machine</option>
              <option value="tv">Television</option>
              <option value="fan">Ceiling Fan</option>
              <option value="computer">Computer</option>
              <option value="geyser">Water Heater</option>
              <option value="lights">Home Lights</option>
            </select>
          </label>

          <label>
            Energy Rating (Stars)
            <select
              value={form.energy_rating}
              onChange={(e) => setForm({ ...form, energy_rating: e.target.value })}
            >
              <option value={1}>1 Star</option>
              <option value={2}>2 Star</option>
              <option value={3}>3 Star</option>
              <option value={4}>4 Star</option>
              <option value={5}>5 Star</option>
            </select>
          </label>

          <label>
            Daily Usage (Hours)
            <input
              type="number"
              min="1"
              max="24"
              value={form.daily_usage_hours}
              onChange={(e) => setForm({ ...form, daily_usage_hours: e.target.value })}
            />
          </label>

          <button className="au-submit-btn">Add Log</button>
        </form>

        {/* LOGS */}
        <div className="au-grid">
          {logs.map((log) => (
            <div className="au-card" key={log.id}>
              <h3 className="au-appliance">{log.appliance}</h3>

              <p><b>Star Rating:</b> {log.energy_rating}</p>
              <p><b>Daily Usage:</b> {log.daily_usage_hours} hrs</p>
              <p><b>CO₂:</b> {log.estimated_co2} kg</p>
              <p><b>Score:</b> {log.efficiency_score}/10</p>
              <p><b>Advice:</b> {log.suggestion}</p>

              <p className="au-time"><b>
                Date & Time : </b>{new Date(log.date_logged).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

      </main>

      {/* FOOTER */}
      <footer className="au-footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>

    </div>
  );
}

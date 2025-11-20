import React, { useEffect, useState } from "react";
import API from "../api";
import "./UserFoodCarbonPage.css";

export default function UserFoodCarbonPage() {
  const userId = localStorage.getItem("user_id");
  const username = localStorage.getItem("username") || "User";

  const [logs, setLogs] = useState([]);
  const [form, setForm] = useState({
    food_type: "vegetarian",
    servings: 1,
  });

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    localStorage.removeItem("user_id");
    window.location.href = "/";
  }

  const fetchLogs = () => {
    API.get("/food-carbon/").then((res) => {
      const filtered = res.data.filter((l) => String(l.user) === String(userId));
      setLogs(filtered);
    });
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    API.post("/food-carbon/", { ...form, user: userId }).then(fetchLogs);
  };

  return (
    <div className="food-user-page">

      {/* ---------------- HEADER ---------------- */}
      <header className="fc-topbar">
        <div className="fc-brand-text">Carbon Scope – Food Carbon Tracker</div>

        <div className="fc-top-right">
          <span className="fc-welcome-user">Hello, {username}</span>
          <button className="fc-btn-ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="fc-main">

        <h1 className="page-title">Track Your Food CO₂ Impact</h1>

        {/* Form */}
        <form className="form-container" onSubmit={submit}>
          <label>
            <span>Food Type</span>
            <select
              className="select-box"
              value={form.food_type}
              onChange={(e) => setForm({ ...form, food_type: e.target.value })}
            >
              <option value="meat">Meat</option>
              <option value="dairy">Dairy</option>
              <option value="processed">Processed Food</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="beverages">Beverages</option>
            </select>
          </label>

          <label>
            <span>Servings</span>
            <input
              type="number"
              min="1"
              className="input-box"
              value={form.servings}
              onChange={(e) => setForm({ ...form, servings: e.target.value })}
            />
          </label>

          <button type="submit" className="submit-btn">
            Add Log
          </button>
        </form>

        {/* Logs */}
        <div className="grid-cards">
          {logs.map((log) => (
            <div key={log.id} className="card">
              <p><b>Food:</b> {log.food_type}</p>
              <p><b>Servings:</b> {log.servings}</p>
              <p><b>CO₂:</b> {log.carbon_generated} kg</p>
              <p><b>Score:</b> {log.sustainability_score}/10</p>
              <p><b>Advice:</b> {log.advice}</p>
              <p className="timestamp"><b>
                Date & Time :</b>{new Date(log.date_logged).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="fc-footer">
        <p>
          © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
        </p>
      </footer>

    </div>
  );
}

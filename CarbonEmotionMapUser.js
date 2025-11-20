import React, { useState } from "react";
import API from "../api";
import "./CarbonEmotionMap.css";

export default function CarbonEmotionMapUser() {
  const userId = localStorage.getItem("user_id");
  const username = localStorage.getItem("username") || "User";

  const [form, setForm] = useState({
    mood: "neutral",
    behavior: "travel",
    mood_intensity: 5,
  });

  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const moods = ["happy", "neutral", "stressed", "sad", "energetic", "angry", "anxious"];
  const behaviors = ["travel", "food", "shopping", "energy", "social"];

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    localStorage.removeItem("user_id");
    window.location.href = "/";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setResponse(null);

    if (!userId) {
      setResponse({ ok: false, msg: "You must login first!" });
      return;
    }

    setLoading(true);

    const payload = {
      user: userId,
      mood: form.mood,
      behavior: form.behavior,
      mood_intensity: form.mood_intensity,
    };

    try {
      const res = await API.post("/emotion-map/", payload);
      setResponse({ ok: true, data: res.data });
    } catch (err) {
      console.error("API Error:", err);
      setResponse({ ok: false, msg: "Failed to save!" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="user-layout">

      {/* ---------------- HEADER ---------------- */}
      <header className="topbar">
        <div className="brand-text">Carbon Scope – Emotion Map</div>

        <div className="top-right">
          <span className="welcome-user">Hello, {username}</span>
          <button className="btn ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="main-content">

        <h1 className="title">Log Your Emotion</h1>

        <div className="form-card">

          {!userId && (
            <div className="error-box">
              ⚠ You must login first — no user ID found!
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Mood */}
            <label>
              Mood
              <select
                value={form.mood}
                onChange={(e) => setForm({ ...form, mood: e.target.value })}
              >
                {moods.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </label>

            {/* Behavior */}
            <label>
              Behavior
              <select
                value={form.behavior}
                onChange={(e) => setForm({ ...form, behavior: e.target.value })}
              >
                {behaviors.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </label>

            {/* Mood Intensity */}
            <label>
              Mood Intensity ({form.mood_intensity})
              <input
                type="range"
                min="1"
                max="10"
                value={form.mood_intensity}
                onChange={(e) =>
                  setForm({ ...form, mood_intensity: parseInt(e.target.value) })
                }
              />
            </label>

            <button className="btn-main" disabled={loading || !userId}>
              {loading ? "Saving..." : "Save Log"}
            </button>
          </form>

          {/* Success Box */}
          {response?.ok && (
            <div className="success-box">
              ✔ Saved Successfully!<br />
              Predicted CO₂ Risk: <b>{response.data.predicted_co2_risk}</b><br />
              Stress Level: <b>{response.data.stress_level}</b><br />
              Positivity Index: <b>{response.data.positivity_index}</b><br />
              Suggestion: <i>{response.data.behavior_comment}</i>
            </div>
          )}

          {/* Error Box */}
          {response && !response.ok && (
            <div className="error-box">❌ {response.msg}</div>
          )}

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

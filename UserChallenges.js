import React, { useEffect, useState } from "react";
import API from "../api";
import "./UserChallenges.css";

export default function UserChallenges() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  const username = localStorage.getItem("username") || "User";

  useEffect(() => {
    loadChallenges();
  }, []);

  async function loadChallenges() {
    try {
      const res = await API.get("/eco-challenges/");
      setChallenges(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error:", err);
      setLoading(false);
    }
  }

  async function completeChallenge(id) {
    try {
      const userId = localStorage.getItem("user_id");

      await API.post(`/eco-challenges/${id}/complete/`, {
        user_id: userId,
      });

      alert("🎉 Challenge completed!");
      loadChallenges();
    } catch (err) {
      alert("❌ You cannot complete this challenge.");
      console.log(err);
    }
  }

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    localStorage.removeItem("user_id");
    window.location.href = "/";
  }

  return (
    <div className="user-layout">

      {/* ---------------- HEADER ---------------- */}
      <header className="topbar">
        <div className="brand-text">
          Carbon Scope – Challenges
        </div>

        <div className="top-right">
          <span className="welcome-user">Hello, {username}</span>
          <button className="btn ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="main-content">

        <h2 className="title">My Eco Challenges</h2>

        {loading ? (
          <p>Loading...</p>
        ) : challenges.length === 0 ? (
          <p>No challenges assigned yet.</p>
        ) : (
          <div className="challenge-grid">
            {challenges.map((c) => (
              <div key={c.id} className={`challenge-card ${c.completed ? "done" : ""}`}>

                <h3>{c.challenge_type.replace("_", " ").toUpperCase()}</h3>
                <p className="desc">{c.description}</p>

                <div className="meta">
                  <p><strong>Difficulty:</strong> {c.difficulty}</p>
                  <p><strong>Carbon Saved:</strong> {c.carbon_reduced} kg</p>
                  <p><strong>Points:</strong> {c.total_points}</p>
                </div>

                {c.completed ? (
                  <div className="completed-label">✔ Completed</div>
                ) : (
                  <button
                    className="btn complete"
                    onClick={() => completeChallenge(c.id)}
                  >
                    Complete Challenge
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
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

import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./AdminChallenges.css";

export default function AdminChallenges() {
  const [challenges, setChallenges] = useState([]);
  const [users, setUsers] = useState([]);
  const [newChallenge, setNewChallenge] = useState({
    user: "",
    challenge_type: "walk",
    difficulty: "easy"
  });

  const nav = useNavigate();

  useEffect(() => {
    loadChallenges();
    loadUsers();
  }, []);

  async function loadChallenges() {
    const res = await API.get("/eco-challenges/");
    setChallenges(res.data);
  }

  async function loadUsers() {
    const res = await API.get("/all-users/");
    setUsers(res.data.filter(u => u.is_approved === true));
  }

  async function assignChallenge() {
    try {
      await API.post("/eco-challenges/", newChallenge);
      alert("Challenge Assigned!");
      loadChallenges();
    } catch (err) {
      alert("Error assigning challenge");
      console.log(err);
    }
  }

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    nav("/");
  }

  return (
    <div className="admin-challenges-page">

      {/* ---------- HEADER ---------- */}
      <header className="ach-header">
        <div className="brand-text">Carbon Scope – Challenge Management</div>

        <div className="top-right">
          <button className="btn secondary" onClick={() => nav("/leaderboard")}>
            Leaderboard
          </button>

          <button className="btn ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="ach-main">

        <h2 className="title">Eco Challenge Management</h2>

        {/* Assign Card */}
        <div className="ach-card">
          <h3>Assign New Challenge</h3>

          <select
            onChange={(e) => setNewChallenge({ ...newChallenge, user: e.target.value })}
          >
            <option value="">Select Username</option>
            {users.map((u) => (
              <option key={u.id} value={u.username}>
                {u.username}
              </option>
            ))}
          </select>

          <select
            onChange={(e) =>
              setNewChallenge({ ...newChallenge, challenge_type: e.target.value })
            }
          >
            <option value="walk">Walk</option>
            <option value="plant">Plant a Tree</option>
            <option value="recycle">Recycle</option>
            <option value="save_energy">Save Energy</option>
            <option value="public_transport">Public Transport</option>
            <option value="water_save">Save Water</option>
          </select>

          <select
            onChange={(e) =>
              setNewChallenge({ ...newChallenge, difficulty: e.target.value })
            }
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <button className="btn success" onClick={assignChallenge}>
            Assign Challenge
          </button>
        </div>

        {/* All Challenges List */}
        <div className="ach-card">
          <h3>All Challenges</h3>

          <table className="ach-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Type</th>
                <th>Difficulty</th>
                <th>Status</th>
                <th>Points</th>
              </tr>
            </thead>

            <tbody>
              {challenges.map((c) => (
                <tr key={c.id}>
                  <td>{c.username}</td>
                  <td>{c.challenge_type}</td>
                  <td>{c.difficulty}</td>
                  <td>{c.completed ? "✔ Completed" : "⏳ Pending"}</td>
                  <td>{c.total_points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="ach-footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>

    </div>
  );
}

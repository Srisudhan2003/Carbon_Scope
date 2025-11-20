import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./UserLogin.css";

export default function UserLogin() {
  const [data, setData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login/", data);

      if (res.data.role === "admin") {
        alert("⚠ This is an admin account! Use the Admin login page.");
        return;
      }

      localStorage.setItem("user_id", res.data.user_id);

// Save username separately so dashboard can read it
localStorage.setItem("username", data.username);

// Optional: keep your auth object too
localStorage.setItem("auth", JSON.stringify({
  role: "user",
  username: data.username
}));

      alert("✅ " + res.data.message);
      navigate("/user-dashboard");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="user-container">

      {/* ✅ Header */}
      <header className="header">
        <h2 className="logo">Carbon  Scope</h2>
        <nav className="nav">
          <span className="nav-link" onClick={() => navigate("/")}>Home</span>
          <span className="nav-link" onClick={() => navigate("/register")}>Register</span>
          <span className="nav-link" onClick={() => navigate("/admin-login")}>Admin Login</span>
        </nav>
      </header>

      {/* ✅ Login Form Box */}
      <div className="user-box">
        <h2>User Login</h2>
        <form onSubmit={login}>
          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setData({ ...data, username: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setData({ ...data, password: e.target.value })}
            required
          />
          <button type="submit">Login</button>
        </form>

        <p>Not an User? <a href="/admin-login">Admin Login</a></p>
        <p>New user? <a href="/register">Register</a></p>
      </div>

      {/* ✅ Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>
    </div>
  );
}

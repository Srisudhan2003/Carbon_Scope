import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

export default function AdminLogin() {
  const [data, setData] = useState({ username: "", password: "" });
  const nav = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login/", data);

      if (res.data.role === "admin") {
        alert("✅ Welcome Admin");
        window.location = "/admin-dashboard";
      } else {
        alert("❌ Not Admin! Use User Login");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="admin-container">

      {/* ✅ HEADER */}
      <header className="header">
        <h2 className="logo">Carbon Scope</h2>
        <nav className="nav">
          <span className="nav-link" onClick={() => nav("/")}>Home</span>
          <span className="nav-link" onClick={() => nav("/user-login")}>User Login</span>
          <span className="nav-link" onClick={() => nav("/register")}>Register</span>
        </nav>
      </header>

      {/* ✅ LOGIN BOX */}
      <div className="admin-box">
        <h2>Admin Login</h2>
        <form onSubmit={login}>
          <input
            type="text"
            placeholder="Admin Username"
            onChange={(e) => setData({ ...data, username: e.target.value })}
          />

          <input
            type="password"
            placeholder="Admin Password"
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />

          <button type="submit">Login</button>
        </form>
        <p>Not an Admin ? <span onClick={() => nav("/user-login")} className="link">User Login</span></p>
      </div>

      {/* ✅ FOOTER */}
      <footer className="footer">
        © 2025 Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>
    </div>
  );
}

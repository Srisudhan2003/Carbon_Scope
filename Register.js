import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/register/", form);
    alert(res.data.message); // "Registration successful! Await admin approval."
    navigate("/admin-login"); // redirect to login
  } catch (err) {
    alert(err.response?.data?.message || "Registration failed");
  }
};

  return (
    <div className="page-wrapper">

      {/* HEADER */}
      <header className="header">
        <div className="logo">Carbon Scope</div>
        <nav className="nav-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/user-login")}>User Login</span>
          <span onClick={() => navigate("/admin-login")}>Admin Login</span>
        </nav>
      </header>

      {/* REGISTER FORM */}
      <div className="register-container">
        <div className="register-card">
          <h2 className="register-title">Create New User</h2>

          <form onSubmit={handleSubmit}>
            <div>
              <label className="register-label">Username</label>
              <input
                type="text"
                name="username"
                placeholder="Enter username"
                className="register-input"
                value={form.username}
                onChange={handleChange}
              />
            </div>

            <div style={{ marginTop: "15px" }}>
              <label className="register-label">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                className="register-input"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="register-btn">
              Register
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="register-back"
            >
              Back
            </button>
          </form>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>
    </div>
  );
}

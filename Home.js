import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      {/* Header */}
      <header className="header">
        <h2 className="logo">Carbon Scope</h2>
        <nav className="nav">
          <span onClick={() => navigate("/user-login")} className="nav-link">User Login</span>
          <span onClick={() => navigate("/admin-login")} className="nav-link">Admin Login</span>
          <span onClick={() => navigate("/register")} className="nav-link">Register</span>
          <span onClick={() => navigate("/contact")} className="nav-link">Contact</span>
        </nav>
      </header>

      {/* Main Section */}
      <main className="main">

        {/* Hero Section */}
        <section className="hero">
          <h1>Track. Reduce. Transform </h1>
          <p>
            Carbon Scope helps individuals and organizations monitor carbon emissions, gain smart
            insights, and take meaningful steps toward a greener future.
          </p>
        </section>

        {/* Features */}
        <section className="features">
          <div className="feature-card">
            <h3>📊 Emission Monitoring</h3>
            <p>Get accurate analysis of your carbon footprint and daily impact on the environment.</p>
          </div>

          <div className="feature-card">
            <h3>🤖 AI Suggestions</h3>
            <p>Receive personalized recommendations to reduce emissions effectively.</p>
          </div>

          <div className="feature-card">
            <h3>🎯 Sustainability Challenges</h3>
            <p>Participate in fun eco-tasks that push you toward better habits.</p>
          </div>

          <div className="feature-card">
            <h3>🌱 Green Lifestyle Guide</h3>
            <p>Activity-based tips for energy saving, recycling and balanced sustainable living.</p>
          </div>
        </section>
        {/* Mission Section */}
        <section className="mission">
          <h2>Our Mission </h2>
          <p>
            We aim to empower individuals to understand their carbon footprint and make
            meaningful daily decisions that contribute to a healthier planet.
          </p>
          <p className="highlight">
            "Small steps today, a greener world tomorrow."
          </p>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
       © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>

    </div>
  );
}

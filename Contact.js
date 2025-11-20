import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Message sent successfully! Thank you for reaching out.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-container">

      {/* ---------- HEADER ---------- */}
      <header className="contact-header">
        <h1 className="brand-title">Carbon Scope</h1>

        <nav className="contact-nav">
          <Link to="/">Home</Link>
        </nav>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="contact-content">

        <h2>Contact Us</h2>
        <p>
          We'd love to hear from you! Whether you have a question, feedback,
          or want to collaborate, feel free to drop us a message below.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="name">Your Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Your Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Type your message..."
            rows="5"
            required
          ></textarea>

          <button type="submit" className="submit-btn">Send Message</button>
        </form>

      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="contact-footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>

    </div>
  );
}

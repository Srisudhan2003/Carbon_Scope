import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./ManageUsers.css";

export default function ManageUsers() {
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const [allUsersRes, pendingRes] = await Promise.all([
        API.get("/all-users/"),
        API.get("/pending-users/"),
      ]);

      setPending(pendingRes.data);
      setApproved(allUsersRes.data.filter((u) => u.is_approved));
    } catch (err) {
      console.log("Error loading users", err);
    }
  }

  async function approveUser(id) {
    try {
      await API.post(`/approve-user/${id}/`);
      alert("✅ User Approved!");
      loadUsers();
    } catch {
      alert("❌ Error approving user");
    }
  }

  async function rejectUser(id) {
    try {
      await API.delete(`/reject-user/${id}/`);
      alert("🚫 User Rejected!");
      loadUsers();
    } catch {
      alert("❌ Error rejecting user");
    }
  }

  function logout() {
    localStorage.removeItem("auth");
    nav("/");
  }

  return (
    <div className="manage-users-page">

      {/* ---------- HEADER ---------- */}
      <header className="manage-header">
        <div className="brand-text">Carbon Scope – Manage Users</div>

        <div className="top-right">
          <button className="btn ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="manage-main">

        <h2 className="title">Manage Users</h2>

        {/* Pending */}
        <div className="manage-card">
          <h3>Pending Approvals</h3>

          <table className="manage-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Username</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {pending.length === 0 ? (
                <tr><td colSpan="4">No pending users</td></tr>
              ) : pending.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.username}</td>
                  <td>⏳ Pending</td>
                  <td>
                    <button className="btn success" onClick={() => approveUser(u.id)}>Approve</button>
                    <button className="btn danger" onClick={() => rejectUser(u.id)}>Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Approved */}
        <div className="manage-card">
          <h3>Approved Users</h3>

          <table className="manage-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Username</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {approved.length === 0 ? (
                <tr><td colSpan="3">No approved users</td></tr>
              ) : approved.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.username}</td>
                  <td className="approved-text">✔ Approved</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="manage-footer">
        © {new Date().getFullYear()} Carbon Scope | Designed for a Sustainable Future ♻️
      </footer>
    </div>
  );
}

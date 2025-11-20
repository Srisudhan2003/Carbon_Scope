import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import UserLogin from "./pages/UserLogin";
import Register from "./pages/Register";
import Contact from  "./pages/Contact";

import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

import ManageUsers from "./pages/ManageUsers";
import AdminChallenges from "./pages/AdminChallenges";
import Leaderboard from "./pages/Leaderboard";

import UserChallenges from "./pages/UserChallenges";

import CarbonEmotionMapUser from "./pages/CarbonEmotionMapUser";
import CarbonEmotionMapAdmin from "./pages/CarbonEmotionMapAdmin";

import AdminFoodCarbonPage from "./pages/AdminFoodCarbonPage";
import UserFoodCarbonPage from "./pages/UserFoodCarbonPage";

import UserApplianceEfficiency from "./pages/UserApplianceEfficiency";
import AdminApplianceEfficiency from "./pages/AdminApplianceEfficiency";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />


        {/* Dashboards */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />

        {/* Admin Pages */}
        <Route path="/admin/manage-users" element={<ManageUsers />} />
        <Route path="/admin/challenges" element={<AdminChallenges />} />
        <Route path="/admin/emotion-map" element={<CarbonEmotionMapAdmin />} />
        <Route path="/admin/food-carbon" element={<AdminFoodCarbonPage />} />
         <Route path="/admin/appliance-efficiency" element={<AdminApplianceEfficiency />} />


        {/* Leaderboard */}
        <Route path="/leaderboard" element={<Leaderboard />} />

        {/* User Pages */}
        <Route path="/user/challenges" element={<UserChallenges />} />
         <Route path="/user/emotion-map" element={<CarbonEmotionMapUser />} />
         <Route path="/user/food-carbon" element={<UserFoodCarbonPage />} />
          <Route path="/user/appliance-efficiency" element={<UserApplianceEfficiency />} />

      </Routes>
    </BrowserRouter>
  );
}

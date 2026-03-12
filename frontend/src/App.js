import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AdminApprovals from "./pages/AdminApprovals";

import Subjects from "./pages/Subjects";
import Assignments from "./pages/Assignments";
import Payments from "./pages/Payments";
import LiveClass from "./pages/LiveClass";
import NotFound from "./pages/NotFound";
import RaiseQuery from "./pages/RaiseQuery";

import EmployeeRegister from "./pages/EmployeeRegister";
import TeacherRegister from "./pages/TeacherRegister";
import ManageEmployee from "./pages/ManageEmployee";
import ManageTrainees from "./pages/ManageTrainees"; // ✅ renamed from ManageTeachers
import EmployeeDashboard from "./pages/EmployeeDashboard";

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const isMobile = window.innerWidth <= 768;
  const role = localStorage.getItem("userRole");

  const Layout = (Component) => (
    <div style={{ display: "flex" }}>
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} isMobile={isMobile} />
      <div style={{ flex: 1, padding: "20px" }}>
        <Component />
      </div>
    </div>
  );

  return (
    <Router>
      <Navbar />
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register/employee" element={<EmployeeRegister />} />
        <Route path="/register/teacher" element={<TeacherRegister />} />
        <Route path="/raise-query" element={<RaiseQuery />} />

        {/* MANAGEMENT */}
        <Route path="/manage-employee" element={Layout(ManageEmployee)} />
        <Route path="/manage-teachers" element={Layout(ManageTrainees)} />
        <Route path="/employee-dashboard" element={Layout(EmployeeDashboard)} />

        {/* ADMIN */}
        <Route
          path="/admin-dashboard"
          element={role === "admin" ? Layout(AdminDashboard) : <Navigate to="/login" />}
        />
        <Route
          path="/admin-approvals"
          element={role === "admin" ? Layout(AdminApprovals) : <Navigate to="/login" />}
        />

        {/* NORMAL */}
        <Route path="/subjects" element={Layout(Subjects)} />
        <Route path="/assignments" element={Layout(Assignments)} />
        <Route path="/payments" element={Layout(Payments)} />
        <Route path="/raise-query" element={Layout(RaiseQuery)} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </Router>
  );
}

export default App;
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
import SystemAlerts from "./pages/SystemAlerts";
import SubjectDetails from "./pages/SubjectDetails";

import EmployeeRegister from "./pages/EmployeeRegister";
import TraineeRegister from "./pages/TraineeRegister";
import ManageEmployee from "./pages/ManageEmployee";
import ManageTrainees from "./pages/ManageTrainees";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import TraineeDashboard from "./pages/TraineeDashboard";

// ✅ TRAINEE PAGES
import TraineeSubjects from "./pages/TraineeSubjects";
import TraineeAssignments from "./pages/TraineeAssignments";
import TraineeSchedulePage from "./pages/TraineeSchedulePage";
import TraineeDetails from "./pages/TraineeDetails";

// ✅ SHARED PAGES
import TakeAttendance from "./pages/TakeAttendance";
import StudentQueries from "./pages/StudentQueries";   // trainee: view & reply
import EmployeeQueries from "./pages/EmployeeQueries"; // employee: raise & view replies ✅

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const isMobile = window.innerWidth <= 768;
  const role = localStorage.getItem("userRole");

  const SIDEBAR_OPEN_WIDTH = 250;
  const SIDEBAR_CLOSED_WIDTH = 60;

  const contentMargin = isMobile
    ? 0
    : isOpen
    ? SIDEBAR_OPEN_WIDTH
    : SIDEBAR_CLOSED_WIDTH;

  const Layout = (Component) => (
    <div style={{ display: "flex" }}>
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} isMobile={isMobile} />
      <div
        style={{
          flex: 1,
          padding: "20px",
          marginLeft: contentMargin,
          transition: "margin-left 0.2s ease",
          minHeight: "calc(100vh - 70px)",
          boxSizing: "border-box"
        }}
      >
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
        <Route path="/register/trainee" element={<TraineeRegister />} />
        <Route path="/raise-query" element={<RaiseQuery />} />

        {/* MANAGEMENT */}
        <Route path="/manage-employee" element={Layout(ManageEmployee)} />
        <Route path="/manage-teachers" element={Layout(ManageTrainees)} />
        <Route path="/employee-dashboard" element={Layout(EmployeeDashboard)} />

        {/* TRAINEE ROUTES */}
        <Route path="/teacher-dashboard" element={Layout(TraineeDashboard)} />
        <Route path="/teacher-subjects" element={Layout(TraineeSubjects)} />
        <Route path="/teacher-assignments" element={Layout(TraineeAssignments)} />
        <Route path="/teacher-schedule" element={Layout(TraineeSchedulePage)} />
        <Route path="/teacher-details" element={Layout(TraineeDetails)} />
        <Route path="/take-attendance" element={Layout(TakeAttendance)} />
        <Route path="/student-queries" element={Layout(StudentQueries)} />   {/* trainee: reply */}

        {/* ADMIN */}
        <Route
          path="/admin-dashboard"
          element={role === "admin" ? Layout(AdminDashboard) : <Navigate to="/login" />}
        />
        <Route
          path="/admin-approvals"
          element={role === "admin" ? Layout(AdminApprovals) : <Navigate to="/login" />}
        />

        {/* EMPLOYEE + SHARED ROUTES */}
        <Route path="/subjects" element={Layout(Subjects)} />
        <Route path="/subject-details" element={Layout(SubjectDetails)} />
        <Route path="/assignments" element={Layout(Assignments)} />
        <Route path="/payments" element={Layout(Payments)} />
        <Route path="/live-class" element={Layout(LiveClass)} />
        <Route path="/queries" element={Layout(EmployeeQueries)} />          {/* employee: raise ✅ */}
        <Route path="/raise-query" element={Layout(RaiseQuery)} />

        {/* SYSTEM ALERTS */}
        <Route path="/alerts" element={Layout(SystemAlerts)} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </Router>
  );
}

export default App;
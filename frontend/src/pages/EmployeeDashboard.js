import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/employeeDashboard.css";


const EmployeeDashboard = () => {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(true);
  const isMobile = window.innerWidth < 768;

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) {
    return (
      <div className="employee-dashboard">
        <p>Please login to access the dashboard.</p>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} isMobile={isMobile} />

      <main className="dashboard-content">
        <h1>Welcome, {user.firstName}!</h1>
        <p>Manage your online tuition activities efficiently.</p>

        <div className="dashboard-cards">
          <div className="dash-card">
            <h3>📚 Subjects</h3>
            <p>View and manage assigned subjects</p>
          </div>
          <div className="dash-card">
            <h3>📝 Tasks</h3>
            <p>Check tasks and submissions</p>
          </div>
          <div className="dash-card">
            <h3>❓ Queries</h3>
            <p>Respond to student questions</p>
          </div>
          <div className="dash-card">
            <h3>💳 Payments</h3>
            <p>Track tuition payments</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmployeeDashboard;

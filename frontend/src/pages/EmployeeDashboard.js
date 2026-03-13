import React, { useEffect, useState } from "react";
import "../styles/employeeDashboard.css";

const EmployeeDashboard = () => {
  const [user, setUser] = useState(null);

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

  const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Employee";

  return (
    <main className="dashboard-content">
      <h1>Welcome, {fullName}!</h1>
      <p>Manage your online tuition activities efficiently.</p>

      <div className="dashboard-cards">
        <div className="dash-card">
          <h3>📚 Subjects</h3>
          <p>View and explore available subjects</p>
        </div>
        <div className="dash-card">
          <h3>📝 Assignments</h3>
          <p>Check your assignments and submissions</p>
        </div>
        <div className="dash-card">
          <h3>❓ Queries</h3>
          <p>Raise questions and view replies</p>
        </div>
        <div className="dash-card">
          <h3>💳 Payments</h3>
          <p>Track your tuition payments</p>
        </div>
        <div className="dash-card">
          <h3>🎥 Live Class</h3>
          <p>Join live sessions from your trainee</p>
        </div>
      </div>
    </main>
  );
};

export default EmployeeDashboard;
import React, { useEffect, useState } from "react";
import API_BASE_URL from "../config/api";
import "../styles/adminDashboard.css";

const AdminDashboard = () => {
  const [pendingEmployees, setPendingEmployees] = useState([]);
  const [pendingTeachers, setPendingTeachers] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch pending employees & teachers
  const fetchPending = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/pending`);
      const data = await res.json();
      setPendingEmployees(data.employees || []);
      setPendingTeachers(data.teachers || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  // Approve Employee
  const approveEmployee = async () => {
    if (!selectedEmployee) return;
    setLoading(true);
    await fetch(
      `${API_BASE_URL}/api/admin/approve-employee/${selectedEmployee._id}`,
      { method: "PUT" }
    );
    setSelectedEmployee(null);
    fetchPending();
    setLoading(false);
  };

  // Reject Employee
  const rejectEmployee = async () => {
    if (!selectedEmployee) return;
    setLoading(true);
    await fetch(
      `${API_BASE_URL}/api/admin/reject-employee/${selectedEmployee._id}`,
      { method: "PUT" }
    );
    setSelectedEmployee(null);
    fetchPending();
    setLoading(false);
  };

  // Approve Teacher
  const approveTeacher = async () => {
    if (!selectedTeacher) return;
    setLoading(true);
    await fetch(
      `${API_BASE_URL}/api/admin/approve-teacher/${selectedTeacher._id}`,
      { method: "PUT" }
    );
    setSelectedTeacher(null);
    fetchPending();
    setLoading(false);
  };

  // Reject Teacher
  const rejectTeacher = async () => {
    if (!selectedTeacher) return;
    setLoading(true);
    await fetch(
      `${API_BASE_URL}/api/admin/reject-teacher/${selectedTeacher._id}`,
      { method: "PUT" }
    );
    setSelectedTeacher(null);
    fetchPending();
    setLoading(false);
  };

  return (
    <div className="admin-dashboard">
      <h1 className="dashboard-title">Admin Dashboard</h1>

      {/* ================= EMPLOYEES ================= */}
      <div className="section">
        <h2>Pending Employees</h2>

        {pendingEmployees.length === 0 ? (
          <p className="empty-text">No pending employees</p>
        ) : (
          pendingEmployees.map((emp) => (
            <div
              key={emp._id}
              className="user-card"
              onClick={() => {
                setSelectedEmployee(emp);
                setSelectedTeacher(null);
              }}
            >
              <strong>
                {emp.firstName} {emp.lastName}
              </strong>
              <span>{emp.email}</span>
            </div>
          ))
        )}
      </div>

      {selectedEmployee && (
        <div className="detail-box">
          <h3>Employee Details</h3>
          <p>
            <strong>First Name:</strong> {selectedEmployee.firstName}
          </p>
          <p>
            <strong>Last Name:</strong> {selectedEmployee.lastName}
          </p>
          <p>
            <strong>Email:</strong> {selectedEmployee.email}
          </p>

          <div className="action-buttons">
            <button
              className="approve-btn"
              onClick={approveEmployee}
              disabled={loading}
            >
              {loading ? "Processing..." : "Approve"}
            </button>

            <button
              className="reject-btn"
              onClick={rejectEmployee}
              disabled={loading}
            >
              {loading ? "Processing..." : "Reject"}
            </button>
          </div>
        </div>
      )}

      {/* ================= TEACHERS ================= */}
      <div className="section">
        <h2>Pending Teachers</h2>

        {pendingTeachers.length === 0 ? (
          <p className="empty-text">No pending teachers</p>
        ) : (
          pendingTeachers.map((teacher) => (
            <div
              key={teacher._id}
              className="user-card"
              onClick={() => {
                setSelectedTeacher(teacher);
                setSelectedEmployee(null);
              }}
            >
              <strong>
                {teacher.firstName} {teacher.lastName}
              </strong>
              <span>{teacher.email}</span>
            </div>
          ))
        )}
      </div>

      {selectedTeacher && (
        <div className="detail-box">
          <h3>Teacher Details</h3>
          <p>
            <strong>First Name:</strong> {selectedTeacher.firstName}
          </p>
          <p>
            <strong>Last Name:</strong> {selectedTeacher.lastName}
          </p>
          <p>
            <strong>Email:</strong> {selectedTeacher.email}
          </p>

          <div className="action-buttons">
            <button
              className="approve-btn"
              onClick={approveTeacher}
              disabled={loading}
            >
              {loading ? "Processing..." : "Approve"}
            </button>

            <button
              className="reject-btn"
              onClick={rejectTeacher}
              disabled={loading}
            >
              {loading ? "Processing..." : "Reject"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../config/api";
import "../styles/login.css";

function Login() {
  const [role, setRole] = useState("employee");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  // ✅ ADMIN LOGIN (STATIC)
  if (role === "admin") {
    if (
      email === "admin@onlinetuition.com" &&
      password === "admin123"
    ) {
      localStorage.clear();

      localStorage.setItem(
        "user",
        JSON.stringify({ email, role: "admin" })
      );

      localStorage.setItem("userRole", "admin");
      localStorage.setItem("role", "admin");

      navigate("/admin-dashboard");
    } else {
      setError("Invalid admin credentials");
    }
    return;
  }

  // ✅ EMPLOYEE / TEACHER LOGIN
  try {
    const res = await axios.post(
      `${API_BASE_URL}/api/auth/${role}/login`,
      { email, password }
    );

    if (res.data.success) {
      localStorage.clear();

      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("userRole", role);
      localStorage.setItem("role", role);

      if (role === "employee") navigate("/employee-dashboard");
      if (role === "teacher") navigate("/teacher-dashboard");
    } else {
      setError(res.data.message || "Login failed");
    }
  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2>Login</h2>

        <div className="role-tabs">
          <button
            type="button"
            className={role === "employee" ? "active" : ""}
            onClick={() => setRole("employee")}
          >
            Employee
          </button>

          <button
            type="button"
            className={role === "teacher" ? "active" : ""}
            onClick={() => setRole("teacher")}
          >
            Teacher
          </button>

          <button
            type="button"
            className={role === "admin" ? "active" : ""}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {error && <p className="error-message">{error}</p>}

          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login as {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>

          <h5>Default email: admin@onlinetuition.com</h5>
          <h5>Default password: admin123</h5>
        </form>
      </div>
    </div>
  );
}

export default Login;

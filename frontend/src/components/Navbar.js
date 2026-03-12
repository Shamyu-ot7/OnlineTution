import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");
  const [showRegister, setShowRegister] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">ONLINE TUITION</div>

      <div className="navbar-links">

        {/* SHOW LOGIN + REGISTER ONLY IF NOT LOGGED IN */}
        {!userRole && (
          <>
            <Link to="/login">Login</Link>

            <div
              className="dropdown"
              onMouseEnter={() => setShowRegister(true)}
              onMouseLeave={() => setShowRegister(false)}
            >
              <span className="dropdown-title">Register ▾</span>

              {showRegister && (
                <div className="dropdown-menu">
                  <Link to="/register/employee">Employee</Link>
                  <Link to="/register/trainees">Trainees</Link>
                </div>
              )}
            </div>
          </>
        )}

        {/* SHOW LOGOUT ONLY IF LOGGED IN */}
        {userRole && (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
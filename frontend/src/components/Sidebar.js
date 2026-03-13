import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaChartBar,
  FaBookOpen,
  FaTasks,
  FaQuestionCircle,
  FaCreditCard,
  FaUserCheck,
  FaChevronRight,
  FaTimes,
  FaVideo,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaExclamationTriangle,
  FaCalendarAlt
} from 'react-icons/fa';

import '../styles/sidebar.css';

const menuConfig = {
  common: [],

  // ✅ EMPLOYEE MENU
  employee: [
    { to: '/subjects', icon: FaBookOpen, label: 'Subjects' },
    { to: '/assignments', icon: FaTasks, label: 'Assignments' },
    { to: '/queries', icon: FaQuestionCircle, label: 'Queries' },
    { to: '/payments', icon: FaCreditCard, label: 'Payments' },
    { to: '/live-class', icon: FaVideo, label: 'Live Class' }
  ],

  // ✅ TEACHER MENU
  teacher: [
    { to: '/teacher-subjects', icon: FaBookOpen, label: 'Subjects' },
    { to: '/teacher-assignments', icon: FaTasks, label: 'Assignments' },
    { to: '/take-attendance', icon: FaUserCheck, label: 'Attendance' },
    { to: '/student-queries', icon: FaQuestionCircle, label: 'Queries' },
    { to: '/live-class', icon: FaVideo, label: 'Live Class' }
  ],

  // ✅ TRAINEE MENU
  trainee: [
    { to: '/teacher-dashboard', icon: FaChartBar, label: 'Dashboard' },
    { to: '/teacher-subjects', icon: FaBookOpen, label: 'Subjects' },
    { to: '/teacher-assignments', icon: FaTasks, label: 'Assignments' },
    { to: '/take-attendance', icon: FaUserCheck, label: 'Attendance' },
    { to: '/student-queries', icon: FaQuestionCircle, label: 'Queries' },
    { to: '/live-class', icon: FaVideo, label: 'Live Class' },
    { to: '/teacher-schedule', icon: FaCalendarAlt, label: 'Schedule' }
  ],

  // ✅ ADMIN MENU
  admin: [
    { to: '/admin-dashboard', icon: FaChartBar, label: 'Dashboard' },
    { to: '/manage-employee', icon: FaUserGraduate, label: 'Employee' },
    { to: '/manage-teachers', icon: FaChalkboardTeacher, label: 'Faculty' },
    { to: '/payments', icon: FaCreditCard, label: 'Payments' },
    { to: '/subjects', icon: FaBookOpen, label: 'Subjects' },
    { to: '/alerts', icon: FaExclamationTriangle, label: 'System Alerts' }
  ]
};

const Sidebar = ({ isOpen, setIsOpen, isMobile }) => {
  const userRole = localStorage.getItem('userRole');

  if (!userRole) return null;

  const handleLinkClick = () => {
    if (isMobile) setIsOpen(false);
  };

  const getMenuItems = () => {
    return [
      ...(menuConfig.common || []),
      ...(menuConfig[userRole] || [])
    ];
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {isMobile && isOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`sidebar ${isOpen ? 'open' : ''} ${isMobile ? 'mobile' : 'desktop'}`}
      >
        <div className="sidebar-header">
          {!isMobile && (
            <button
              className="sidebar-toggle-desktop"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaTimes /> : <FaChevronRight />}
            </button>
          )}
        </div>

        <nav className="sidebar-nav">
          {getMenuItems().map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
              onClick={handleLinkClick}
            >
              <item.icon className="nav-icon" />
              {(isOpen || isMobile) && (
                <span className="nav-label">{item.label}</span>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;

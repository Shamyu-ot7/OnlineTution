const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");

//const Student = require("../models/Student");   // adjust if needed
const Teacher = require("../models/Teacher");
const Employee = require("../models/Employee");
const Admin = require("../models/Admin");       // if you have admin model

// =======================
// STUDENT LOGIN
// =======================

// =======================
// TEACHER LOGIN (NO APPROVAL)
// =======================
router.post("/teacher/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const teacher = await Teacher.findOne({ email });
    if (!teacher) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, teacher.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    res.json({
      success: true,
      teacher: {
        id: teacher._id,
        name: `${teacher.firstName} ${teacher.lastName}`,
        email: teacher.email,
        preferredSubjects: teacher.preferredSubjects || [],
        classesAssigned: teacher.classesAssigned || [],
        isActive: teacher.isActive
      }
    });

  } catch (err) {
    console.error("Teacher login error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =======================
// EMPLOYEE LOGIN
// =======================
router.post("/employee/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    res.json({
      success: true,
      employee: {
        id: employee._id,
        name: `${employee.firstName} ${employee.lastName}`,
        email: employee.email,
        skills: employee.skills,
        status: employee.status
      }
    });

  } catch (err) {
    console.error("Employee login error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =======================
// ADMIN LOGIN
// =======================
router.post("/admin/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    res.json({
      success: true,
      admin: {
        id: admin._id,
        email: admin.email
      }
    });

  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;

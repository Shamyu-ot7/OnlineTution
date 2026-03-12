const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const multer = require("multer");
const Employee = require("../models/Employee");
const transporter = require("../config/email");

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

/* =====================================================
   GET ALL EMPLOYEES
   GET /api/employee
===================================================== */
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find().sort({ registeredAt: -1 });
    res.status(200).json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   DASHBOARD STATS  ← MUST be before /:id routes
   GET /api/employee/dashboard-stats
===================================================== */
router.get("/dashboard-stats", async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    const loggedInEmployees = await Employee.countDocuments({ lastLogin: { $exists: true, $ne: null } });
    res.status(200).json({ success: true, totalEmployees, loggedInEmployees });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   ADD EMPLOYEE (by admin)  ← MUST be before /:id routes
   POST /api/employee/add
===================================================== */
router.post("/add", async (req, res) => {
  try {
    const { salutation, firstName, lastName, email, mobile, role, skills, approvalStatus, paymentStatus } = req.body;

    if (!firstName || !email) {
      return res.status(400).json({ message: "First name and email are required" });
    }

    const exists = await Employee.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const employee = new Employee({
      salutation,
      firstName,
      lastName,
      email,
      mobile,
      role,
      skills,
      approvalStatus: approvalStatus || "Pending",
      paymentStatus: paymentStatus || "Unpaid",
      registeredAt: new Date()
    });

    await employee.save();
    res.status(201).json(employee);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   REGISTER EMPLOYEE (self-registration with password)
   POST /api/employee/register
===================================================== */
router.post("/register", upload.single("proof"), async (req, res) => {
  try {
    const { firstName, lastName, email, password, skills, role } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const exists = await Employee.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = new Employee({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      skills,
      role,
      proof: req.file ? req.file.path : null,
      approvalStatus: "Pending",
      paymentStatus: "Unpaid",
      isApproved: false,
      isActive: true,
      registeredAt: new Date()
    });

    await employee.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: "New Employee Registration",
      html: `
        <h3>New Employee Registered</h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p>Waiting for approval.</p>
      `
    });

    res.status(201).json({ success: true, message: "Employee registered. Waiting for admin approval." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   APPROVE / REJECT EMPLOYEE  ← must be before /:id
   PUT /api/employee/:id/approve
===================================================== */
router.put("/:id/approve", async (req, res) => {
  try {
    const { status } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: status, isApproved: status === "Approved" },
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    if (status === "Approved") {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: employee.email,
        subject: "Your Employee Registration Has Been Approved",
        html: `
          <h3>Congratulations, ${employee.firstName}!</h3>
          <p>Your registration has been <strong>approved</strong>.</p>
          <p>You can now log in to your employee portal.</p>
        `
      });
    }

    res.status(200).json(employee);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   TOGGLE PAYMENT STATUS  ← must be before /:id
   PUT /api/employee/:id/payment
===================================================== */
router.put("/:id/payment", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    employee.paymentStatus = employee.paymentStatus === "Paid" ? "Unpaid" : "Paid";
    await employee.save();

    res.status(200).json(employee);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   UPDATE EMPLOYEE
   PUT /api/employee/:id
===================================================== */
router.put("/:id", async (req, res) => {
  try {
    const { salutation, firstName, lastName, email, mobile, role, skills, approvalStatus, paymentStatus } = req.body;

    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      { salutation, firstName, lastName, email, mobile, role, skills, approvalStatus, paymentStatus },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   DELETE EMPLOYEE
   DELETE /api/employee/:id
===================================================== */
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
const express = require("express");
const bcrypt = require("bcryptjs");
const upload = require("../middleware/upload");
const Teacher = require("../models/Teacher");
const transporter = require("../config/email");

const router = express.Router();

// =====================================================
// REGISTER TEACHER/TRAINEE
// POST /api/teacher/register
// =====================================================
router.post(
  "/register",
  upload.single("degreeCertificate"),
  async (req, res) => {
    try {
      const {
        salutation,
        firstName,
        lastName,
        mobile,
        timezone,
        email,
        password,
        preferredSubject
      } = req.body;

      if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const exists = await Teacher.findOne({ email });
      if (exists) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const teacher = new Teacher({
        salutation,
        firstName,
        lastName,
        mobile,
        timezone,
        email,
        password: hashedPassword,
        preferredSubjects: preferredSubject
          ? preferredSubject.split(",").map(s => s.trim())
          : [],
        proof: req.file ? req.file.filename : null,
        isApproved: false,
        isActive: true
      });

      await teacher.save();

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.ADMIN_EMAIL,
        subject: "New Trainee Registration",
        html: `
          <h3>New Trainee Registered</h3>
          <p>Name: ${firstName} ${lastName}</p>
          <p>Email: ${email}</p>
          <p>Waiting for approval.</p>
        `
      });

      res.status(201).json({
        success: true,
        message: "Registration successful. Waiting for admin approval."
      });

    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// =====================================================
// GET TRAINEE/TEACHER SUBJECTS BY ID
// GET /api/teacher/subjects/:id
// =====================================================
router.get("/subjects/:id", async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Trainee not found",
        code: "TEACHER_NOT_FOUND"
      });
    }

    if (!teacher.isApproved) {
      return res.status(403).json({
        success: false,
        message: "Your account is pending admin approval.",
        code: "NOT_APPROVED"
      });
    }

    // Return subjects — use assignedSubjects if available, else preferredSubjects
    const rawSubjects = teacher.assignedSubjects?.length
      ? teacher.assignedSubjects
      : teacher.preferredSubjects || [];

    const subjects = rawSubjects.map(subject => {
      const isObject = typeof subject === "object" && subject !== null;
      return {
        name: isObject ? subject.name : subject,
        category: isObject ? (subject.category || "General") : "General",
        classes: isObject ? (subject.classes || []) : []
      };
    });

    res.status(200).json({
      success: true,
      subjects
    });

  } catch (err) {
    console.error("Error fetching teacher subjects:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
      code: "SERVER_ERROR"
    });
  }
});

// =====================================================
// GET TEACHER DASHBOARD STATS
// GET /api/teacher/:id/dashboard
// =====================================================
router.get("/:id/dashboard", async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({ success: false, message: "Trainee not found" });
    }

    res.status(200).json({
      success: true,
      stats: {
        totalStudents: 0,
        assignmentsToReview: 0,
        pendingQueries: 0,
        upcomingClasses: 0,
        attendanceRate: 0,
        activeClasses: 0,
        assignedSubjects: teacher.assignedSubjects?.length || 0
      },
      teacherInfo: {
        name: `${teacher.firstName} ${teacher.lastName}`,
        classes: teacher.assignedClasses || [],
        subjects: teacher.preferredSubjects || []
      },
      recentActivities: [],
      performanceMetrics: {
        averageAssignmentScore: 0,
        classParticipation: 0,
        assignmentSubmissionRate: 0
      }
    });

  } catch (err) {
    console.error("Error fetching dashboard:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
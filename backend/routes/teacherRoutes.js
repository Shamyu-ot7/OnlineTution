const express = require("express");
const bcrypt = require("bcryptjs");
const upload = require("../middleware/upload");
const Teacher = require("../models/Teacher");
const transporter = require("../config/email");

const router = express.Router();

// REGISTER TEACHER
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

      // ✅ SEND EMAIL TO ADMIN (INSIDE ROUTE)
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.ADMIN_EMAIL,
        subject: "New Teacher Registration",
        html: `
          <h3>New Teacher Registered</h3>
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

module.exports = router;

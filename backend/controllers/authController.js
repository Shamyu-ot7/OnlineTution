const bcrypt = require("bcryptjs");
const Employee = require("../models/Employee");
const Teacher = require("../models/Teacher");
const Admin = require("../models/Admin");

exports.login = async (req, res) => {
  try {
    const { role } = req.params;
    const { email, password } = req.body;

    let Model;

    if (role === "employee") Model = Employee;
    else if (role === "teacher") Model = Teacher;
    else if (role === "admin") Model = Admin;
    else
      return res.status(400).json({
        success: false,
        message: "Invalid role"
      });

    const user = await Model.findOne({ email });

    if (!user)
      return res.status(404).json({
        success: false,
        message: "User not found"
      });

    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(401).json({
        success: false,
        message: "Invalid password"
      });

    if (role !== "admin" && !user.isApproved) {
      return res.status(403).json({
        success: false,
        message: "Waiting for admin approval"
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        role
      }
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
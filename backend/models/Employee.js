const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  salutation: {
    type: String,
    enum: ["Mr.", "Ms.", "Mrs.", ""],
    default: ""
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String
  },
  mobile: {
    type: String,
    trim: true
  },
  role: {
    type: String,
    trim: true
  },
  skills: {
    type: String,
    trim: true
  },
  approvalStatus: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },
  paymentStatus: {
    type: String,
    enum: ["Paid", "Unpaid"],
    default: "Unpaid"
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  proof: {
    type: String,
    default: null
  },
  registeredAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Employee", employeeSchema);
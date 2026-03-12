const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  password: String,

  isApproved: { 
    type: Boolean, 
    default: false 
  },

  isActive: { 
    type: Boolean, 
    default: true 
  }
});

module.exports = mongoose.model("Teacher", teacherSchema);

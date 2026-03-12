import React, { useState } from "react";
import axios from "axios";
import "../styles/employeeRegister.css";

function EmployeeRegister() {
  const [formData, setFormData] = useState({
    title: "Mr",
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    subject: "",
    startTime: "",
    endTime: "",
    password: "",
    confirmPassword: "",
    proof: null
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const passwordRegex =
    /^(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, proof: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!passwordRegex.test(formData.password)) {
      setError("Password must contain at least 8 characters, 1 number and 1 special character");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!formData.startTime || !formData.endTime) {
      setError("Please select preferred class timing");
      return;
    }

    try {
      const data = new FormData();

data.append("firstName", formData.firstName);
data.append("lastName", formData.lastName);
data.append("email", formData.email);
data.append("password", formData.password);
data.append("mobile", formData.mobile);
data.append("startTime", formData.startTime);
data.append("endTime", formData.endTime);
data.append("skills", formData.subject);

if (formData.proof) {
  data.append("proof", formData.proof);
}

      await axios.post(
        "http://localhost:5000/api/employee/register",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setSuccess("Employee registered successfully! Waiting for admin approval.");
    } catch (err) {
      console.log(err);
      setError("Registration failed");
    }
  };

  return (
    <div className="employee-register-wrapper">
      <div className="employee-register-form">
        <h2>Employee Registration</h2>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group name-fields">
            <select name="title" onChange={handleChange}>
              <option>Mr</option>
              <option>Ms</option>
            </select>

            <input name="firstName" placeholder="First Name" required onChange={handleChange}/>
            <input name="lastName" placeholder="Last Name" required onChange={handleChange}/>
          </div>

          <div className="form-group">
            <input name="mobile" placeholder="Mobile Number" required onChange={handleChange}/>
          </div>

          <div className="form-group">
            <input type="email" name="email" placeholder="Email" required onChange={handleChange}/>
          </div>

          <div className="form-group">
            <input name="subject" placeholder="Subject" required onChange={handleChange}/>
          </div>

          <div className="form-group">
            <label>Preferred Class Timing</label>
            <div className="time-fields">
              <input type="time" name="startTime" onChange={handleChange}/>
              <input type="time" name="endTime" onChange={handleChange}/>
            </div>
          </div>

          <div className="form-group">
            <input type="password" name="password" placeholder="Password" required onChange={handleChange}/>
          </div>

          <div className="form-group">
            <input type="password" name="confirmPassword" placeholder="Confirm Password" required onChange={handleChange}/>
          </div>

          <div className="form-group">
            <label>Upload ID / Certificate</label>
            <input type="file" name="proof" onChange={handleFileChange}/>
          </div>

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default EmployeeRegister;

import React, { useState } from "react";
import API_BASE_URL from "../config/api";
import "../styles/register.css";

const TraineeRegister = () => {
  const [form, setForm] = useState({
    salutation: "Mr.",
    firstName: "",
    lastName: "",
    mobile: "",
    timezone: "",
    email: "",
    password: "",
    confirmPassword: "",
    preferredSubject: ""
  });

  const [degreeFile, setDegreeFile] = useState(null);

  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setDegreeFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!passwordRegex.test(form.password)) {
      alert("Password must be at least 8 characters with 1 uppercase, 1 number, and 1 special character");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    if (degreeFile) {
      formData.append("degreeCertificate", degreeFile);
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/teacher/register`,
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Trainee registered successfully! Waiting for admin approval.");
        window.location.href = "/login";
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      alert("Server error");
      console.error(error);
    }
  };

  return (
    <div className="register-page">
      <div className="register-form">
        <h2>Register as Trainee</h2>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="name-fields">
            <input
              type="text"
              name="salutation"
              value={form.salutation}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              onChange={handleChange}
              required
            />
          </div>

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
            required
          />

          <select name="timezone" onChange={handleChange} required>
            <option value="">- Select Timezone -</option>
            <option value="IST">India Standard Time (IST)</option>
            <option value="UTC">UTC</option>
            <option value="EST">Eastern Standard Time (EST)</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder="Email ID"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="preferredSubject"
            placeholder="Preferred Subject (e.g., Maths, English)"
            onChange={handleChange}
            required
          />

          <label>Upload Degree Certificate:</label>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
          />

          <button type="submit">Register</button>

          <div className="register-footer">
            <a href="/login">Already a User? Continue Here</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TraineeRegister;
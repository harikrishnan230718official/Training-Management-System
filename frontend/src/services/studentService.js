import React, { useState } from "react";
import { registerStudent } from "../services/studentService";

function StudentRegistration() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!student.name || !student.email || !student.password || !student.phone) {
      return "All fields are required.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(student.email)) {
      return "Please enter a valid email address.";
    }
    if (student.password.length < 6) {
      return "Password must be at least 6 characters long.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const result = await registerStudent(student);
      setSuccess(result.message || "Student registered successfully!");
      setStudent({ name: "", email: "", password: "", phone: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Student Registration</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Student Name" value={student.name} onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" value={student.email} onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" value={student.password} onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" value={student.phone} onChange={handleChange} />
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}

export default StudentRegistration;
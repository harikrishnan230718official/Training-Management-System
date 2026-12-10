import React, { useState } from "react";

function StudentRegistration() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [error, setError] = useState("");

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    console.log("Validated Registration Details:", student);
  };

  return (
    <div>
      <h2>Student Registration</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Student Name" value={student.name} onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" value={student.email} onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" value={student.password} onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" value={student.phone} onChange={handleChange} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default StudentRegistration;
const express = require('express');
const router = express.Router();

// POST /api/registerStudent
router.post('/registerStudent', async (req, res) => {
  try {
    const { fullname, email, phone, gender, course, address } = req.body;

    // 1. Basic validation
    if (!fullname || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Full name, email, and phone number are required.',
      });
    }

    // 2. Create student object (replace this section with your database save logic)
    const newStudent = {
      id: Date.now(),
      fullname,
      email,
      phone,
      gender,
      course,
      address,
      registeredAt: new Date().toISOString(),
    };

    // Example for MongoDB/Mongoose:
    // const savedStudent = await Student.create(newStudent);

    // 3. Send success response
    return res.status(201).json({
      success: true,
      message: 'Student registered successfully!',
      data: newStudent,
    });
  } catch (error) {
    console.error('Error registering student:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while registering student.',
    });
  }
});

module.exports = router;

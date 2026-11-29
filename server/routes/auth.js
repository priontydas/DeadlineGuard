const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Assignment = require('../models/Assignment');
const Course = require('../models/Course');
const Note = require('../models/Note');
const Attendance = require('../models/Attendance');

const router = express.Router();

// ================= 1. Register =================
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please enter all fields' });
    }

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({ name, email, password: hashedPassword });
    await user.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.log('REGISTER ERROR:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// ================= 2. Login =================
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    user.lastLogin = Date.now();
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        university: user.university,
        department: user.department,
        semester: user.semester
      }
    });
  } catch (err) {
    console.log('LOGIN ERROR:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// ================= 3. Update Profile =================
router.put('/update-profile', async (req, res) => {
  try {
    const { name, university, department, semester } = req.body;
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name) user.name = name;
    if (university) user.university = university;
    if (department) user.department = department;
    if (semester) user.semester = semester;

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        university: user.university,
        department: user.department,
        semester: user.semester
      }
    });
  } catch (err) {
    console.log('UPDATE PROFILE ERROR:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// ================= 4. Delete Account (Real MongoDB Delete) =================
router.delete('/delete-account', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete all user's related data
    await Assignment.deleteMany({ user: user._id });
    await Course.deleteMany({ user: user._id });
    await Note.deleteMany({ user: user._id });
    await Attendance.deleteMany({ user: user._id });

    // Delete the user
    await user.deleteOne();

    res.json({ message: 'Account and all related data deleted successfully' });
  } catch (err) {
    console.log('DELETE ACCOUNT ERROR:', err.message);
    res.status(500).json({ message: 'Server error while deleting account' });
  }
});

// ================= 5. Contact Developer Support =================
router.post('/contact-support', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Please fill all fields' });
    }

    // Log the support request (you can extend this to send email or save to DB)
    console.log('=================================');
    console.log('NEW SUPPORT REQUEST');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    console.log('Time:', new Date().toLocaleString());
    console.log('=================================');

    res.json({ message: 'Message received! Our team will contact you soon.' });
  } catch (err) {
    console.log('CONTACT SUPPORT ERROR:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
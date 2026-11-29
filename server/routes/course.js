const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// 1. Get All Courses
router.get('/', auth, async (req, res) => {
  try {
    const courses = await Course.find({ user: req.user }).sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// 2. Create New Course
router.post('/', auth, async (req, res) => {
  try {
    const { courseName, courseCode, instructor } = req.body;
    const newCourse = new Course({ user: req.user, courseName, courseCode, instructor });
    const savedCourse = await newCourse.save();
    res.status(201).json(savedCourse);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// 3. Update/Edit Course (NEW)
router.put('/:id', auth, async (req, res) => {
  try {
    const { courseName, courseCode, instructor } = req.body;
    const course = await Course.findOne({ _id: req.params.id, user: req.user });
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (courseName) course.courseName = courseName;
    if (courseCode) course.courseCode = courseCode;
    if (instructor !== undefined) course.instructor = instructor;

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } catch (err) {
    console.log('COURSE UPDATE ERROR:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// 4. Delete Course
router.delete('/:id', auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.user.toString() !== req.user) return res.status(401).json({ message: 'Not authorized' });
    
    await course.deleteOne();
    res.json({ message: 'Course removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
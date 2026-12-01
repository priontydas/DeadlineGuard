const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// GET all assignments
router.get('/', async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ createdAt: -1 });
    res.json(assignments);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST add new assignment
router.post('/', async (req, res) => {
  try {
    const { title, course, dueDate, priority, userEmail } = req.body;
    if (!title || !course || !dueDate || !userEmail) {
      return res.status(400).json({ error: 'Title, course, dueDate, and userEmail are required' });
    }
    const newAssignment = new Assignment({ title, course, dueDate, priority, userEmail });
    const saved = await newAssignment.save();
    res.status(201).json(saved);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// DELETE assignment
router.delete('/:id', async (req, res) => {
  try {
    await Assignment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Note = require('../models/Note');
const jwt = require('jsonwebtoken');

// Multer Config - Uploads folder e file save hobe
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = './uploads';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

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

// 1. Get All Notes
router.get('/', auth, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// 2. Create Note with File Upload
router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    const { title, subject, content } = req.body;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : '';
    const fileName = req.file ? req.file.originalname : '';

    const newNote = new Note({ 
      user: req.user, 
      title, 
      subject, 
      content, 
      fileUrl, 
      fileName 
    });
    
    const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (err) {
    console.log('NOTE UPLOAD ERROR:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// 3. Delete Note
router.delete('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (note.user.toString() !== req.user) return res.status(401).json({ message: 'Not authorized' });

    // Delete file from uploads folder
    if (note.fileUrl) {
      const filePath = `.${note.fileUrl}`;
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await note.deleteOne();
    res.json({ message: 'Note removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
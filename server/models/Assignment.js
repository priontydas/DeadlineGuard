const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  course: { type: String, required: true },
  dueDate: { type: String, required: true },
  priority: { type: String, default: 'Medium' },
  progress: { type: Number, default: 0 },
  status: { type: String, default: 'Not Started' },
  userEmail: { type: String, required: true } 
}, { timestamps: true });

module.exports = mongoose.model('Assignment', assignmentSchema);
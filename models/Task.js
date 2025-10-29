const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  status: {
    type: String,
    enum: ['TODO', 'IN_PROGRESS', 'DONE'],
    default: 'TODO'
  },
  dueDate: { type: Date },

  // NEW fields
  createdBy: { type: String, required: true },   // user ID or name
  assignedTo: { type: String }                   // user ID or name

}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);

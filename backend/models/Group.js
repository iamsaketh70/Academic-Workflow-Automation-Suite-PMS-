const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  batchName: { type: String, required: true, trim: true },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    validate: {
      validator: function () { return this.students.length <= 4; },
      message: 'A group cannot have more than 4 students',
    },
  }],
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  year: { type: Number, default: () => new Date().getFullYear() },
  password: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Group', groupSchema);

const mongoose = require('mongoose');

const phaseSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  deadline: { type: Date, required: true },
  sampleDocument: { type: String },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  order: { type: Number, default: 1 },
  maxMarks: { type: Number, default: 100 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Phase', phaseSchema);

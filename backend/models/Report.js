const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
  phase: { type: mongoose.Schema.Types.ObjectId, ref: 'Phase', required: true },
  filePath: { type: String, required: true },
  fileName: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
  marks: { type: Number, min: 0 },
  feedback: { type: String },
  feedbackFile: { type: String },
  status: {
    type: String,
    enum: ['submitted', 'under-review', 'evaluated', 'resubmit'],
    default: 'submitted',
  },
  evaluatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  evaluatedAt: { type: Date },
  isFinalized: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);

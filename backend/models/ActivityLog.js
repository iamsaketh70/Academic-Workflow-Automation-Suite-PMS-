const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: {
    type: String,
    enum: [
      'login', 'logout',
      'student_added', 'faculty_added', 'user_deleted',
      'project_created', 'project_updated', 'project_deleted',
      'group_created', 'group_updated', 'group_deleted',
      'phase_created', 'report_submitted', 'report_evaluated',
      'marks_finalized', 'certificate_generated',
    ],
    required: true,
  },
  description: { type: String, required: true },
  targetModel: { type: String },
  targetId: { type: mongoose.Schema.Types.ObjectId },
  metadata: { type: mongoose.Schema.Types.Mixed },
  ipAddress: { type: String },
}, { timestamps: true });

activityLogSchema.index({ user: 1, createdAt: -1 });
activityLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);

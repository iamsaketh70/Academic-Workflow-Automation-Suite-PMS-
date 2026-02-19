const Group = require('../models/Group');
const Phase = require('../models/Phase');
const Report = require('../models/Report');
const { invalidateCache } = require('../config/redis');
const { createNotification } = require('./notificationController');
const { logActivity } = require('./analyticsController');

exports.getAssignedBatches = async (req, res) => {
  try {
    const { year } = req.query;
    const filter = { faculty: req.user._id };
    if (year) filter.year = parseInt(year);

    const groups = await Group.find(filter)
      .populate('students', 'name email rollNumber')
      .populate('project', 'title description status')
      .sort({ createdAt: -1 });
    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPhasesByProject = async (req, res) => {
  try {
    const phases = await Phase.find({ project: req.params.projectId }).sort({ order: 1 });
    res.json(phases);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getReportsByPhase = async (req, res) => {
  try {
    const reports = await Report.find({ phase: req.params.phaseId })
      .populate('student', 'name email rollNumber')
      .populate('phase', 'name deadline maxMarks')
      .sort({ submittedAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.evaluateReport = async (req, res) => {
  try {
    const { marks, feedback } = req.body;
    const report = await Report.findById(req.params.reportId).populate('phase');

    if (!report) return res.status(404).json({ message: 'Report not found' });
    if (report.isFinalized) {
      return res.status(400).json({ message: 'Report already finalized, cannot modify marks' });
    }

    const now = new Date();
    if (report.phase.deadline < now) {
      report.isFinalized = true;
    }

    if (marks > report.phase.maxMarks) {
      return res.status(400).json({ message: `Marks cannot exceed ${report.phase.maxMarks}` });
    }

    report.marks = marks;
    report.feedback = feedback;
    report.status = 'evaluated';
    report.evaluatedBy = req.user._id;
    report.evaluatedAt = new Date();
    await report.save();

    await invalidateCache('/api/student/*');
    logActivity(req.user._id, 'report_evaluated', `Evaluated report - ${marks}/${report.phase.maxMarks}`, 'Report', report._id);
    createNotification(report.student, 'report_evaluated', 'Report Evaluated', `Your ${report.phase.name} report received ${marks}/${report.phase.maxMarks} marks`, '/student/marks');
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.uploadFeedbackFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const report = await Report.findByIdAndUpdate(
      req.params.reportId,
      { feedbackFile: req.file.path, status: 'resubmit' },
      { new: true }
    );
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBatchMarks = async (req, res) => {
  try {
    const group = await Group.findById(req.params.groupId)
      .populate('students', 'name rollNumber');
    if (!group) return res.status(404).json({ message: 'Group not found' });

    const phases = await Phase.find({ project: group.project }).sort({ order: 1 });
    const reports = await Report.find({
      group: group._id,
      phase: { $in: phases.map(p => p._id) },
    }).populate('student', 'name rollNumber');

    const marksData = group.students.map(student => {
      const studentReports = reports.filter(r => r.student._id.toString() === student._id.toString());
      const phaseMarks = phases.map(phase => {
        const report = studentReports.find(r => r.phase.toString() === phase._id.toString());
        return {
          phase: phase.name,
          maxMarks: phase.maxMarks,
          marks: report?.marks ?? null,
          status: report?.status ?? 'not-submitted',
        };
      });
      return { student: { name: student.name, rollNumber: student.rollNumber }, phases: phaseMarks };
    });

    res.json(marksData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFacultyDashboardStats = async (req, res) => {
  try {
    const groups = await Group.find({ faculty: req.user._id });
    const groupIds = groups.map(g => g._id);
    const projectIds = [...new Set(groups.map(g => g.project.toString()))];

    const [totalReports, pendingReports, evaluatedReports] = await Promise.all([
      Report.countDocuments({ group: { $in: groupIds } }),
      Report.countDocuments({ group: { $in: groupIds }, status: 'submitted' }),
      Report.countDocuments({ group: { $in: groupIds }, status: 'evaluated' }),
    ]);

    res.json({
      totalBatches: groups.length,
      totalProjects: projectIds.length,
      totalStudents: groups.reduce((sum, g) => sum + g.students.length, 0),
      totalReports,
      pendingReports,
      evaluatedReports,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

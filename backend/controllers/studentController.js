const Group = require('../models/Group');
const Phase = require('../models/Phase');
const Report = require('../models/Report');
const { createNotification } = require('./notificationController');
const { logActivity } = require('./analyticsController');

exports.getMyGroup = async (req, res) => {
  try {
    const group = await Group.findOne({ students: req.user._id })
      .populate('students', 'name email rollNumber')
      .populate('faculty', 'name email')
      .populate('project', 'title description status category');

    if (!group) return res.status(404).json({ message: 'You are not assigned to any group' });
    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPhases = async (req, res) => {
  try {
    const group = await Group.findOne({ students: req.user._id });
    if (!group) return res.status(404).json({ message: 'Not assigned to any group' });

    const phases = await Phase.find({ project: group.project }).sort({ order: 1 });
    res.json(phases);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.submitReport = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Please upload a PDF file' });

    const { phaseId } = req.body;
    const group = await Group.findOne({ students: req.user._id });
    if (!group) return res.status(404).json({ message: 'Not assigned to any group' });

    const phase = await Phase.findById(phaseId);
    if (!phase) return res.status(404).json({ message: 'Phase not found' });

    if (new Date() > new Date(phase.deadline)) {
      return res.status(400).json({ message: 'Deadline has passed, cannot submit report' });
    }

    const existingReport = await Report.findOne({
      student: req.user._id,
      phase: phaseId,
    });

    if (existingReport) {
      existingReport.filePath = req.file.path;
      existingReport.fileName = req.file.originalname;
      existingReport.submittedAt = new Date();
      existingReport.status = 'submitted';
      await existingReport.save();
      return res.json(existingReport);
    }

    const report = await Report.create({
      student: req.user._id,
      group: group._id,
      phase: phaseId,
      filePath: req.file.path,
      fileName: req.file.originalname,
    });
    logActivity(req.user._id, 'report_submitted', `Submitted report for ${phase.name}`, 'Report', report._id);
    createNotification(group.faculty, 'report_submitted', 'New Report Submitted', `${req.user.name} submitted a report for ${phase.name}`, '/faculty/evaluate');
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({ student: req.user._id })
      .populate('phase', 'name deadline maxMarks order')
      .sort({ 'phase.order': 1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyMarks = async (req, res) => {
  try {
    const reports = await Report.find({
      student: req.user._id,
      marks: { $ne: null },
    })
      .populate('phase', 'name maxMarks order')
      .sort({ 'phase.order': 1 });

    const totalMarks = reports.reduce((sum, r) => sum + (r.marks || 0), 0);
    const totalMaxMarks = reports.reduce((sum, r) => sum + (r.phase?.maxMarks || 0), 0);

    res.json({
      reports,
      summary: { totalMarks, totalMaxMarks, percentage: totalMaxMarks > 0 ? ((totalMarks / totalMaxMarks) * 100).toFixed(2) : 0 },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentDashboardStats = async (req, res) => {
  try {
    const group = await Group.findOne({ students: req.user._id });
    if (!group) {
      return res.json({ hasGroup: false });
    }

    const phases = await Phase.find({ project: group.project });
    const reports = await Report.find({ student: req.user._id });

    const completedPhases = reports.filter(r => r.status === 'evaluated').length;
    const pendingPhases = phases.length - reports.length;
    const upcomingDeadline = phases
      .filter(p => new Date(p.deadline) > new Date())
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))[0];

    res.json({
      hasGroup: true,
      totalPhases: phases.length,
      completedPhases,
      pendingPhases,
      submittedReports: reports.length,
      upcomingDeadline: upcomingDeadline ? { name: upcomingDeadline.name, deadline: upcomingDeadline.deadline } : null,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

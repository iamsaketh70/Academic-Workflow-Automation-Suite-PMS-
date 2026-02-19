const User = require('../models/User');
const Project = require('../models/Project');
const Group = require('../models/Group');
const Phase = require('../models/Phase');
const Report = require('../models/Report');
const ActivityLog = require('../models/ActivityLog');

exports.getAnalytics = async (req, res) => {
  try {
    const [
      totalStudents, totalFaculty, totalProjects, totalGroups, totalPhases, totalReports,
    ] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'faculty' }),
      Project.countDocuments(),
      Group.countDocuments(),
      Phase.countDocuments(),
      Report.countDocuments(),
    ]);

    const reportsByStatus = await Report.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const projectsByStatus = await Project.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const studentsByDept = await User.aggregate([
      { $match: { role: 'student' } },
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    const marksDistribution = await Report.aggregate([
      { $match: { marks: { $exists: true, $ne: null } } },
      {
        $lookup: { from: 'phases', localField: 'phase', foreignField: '_id', as: 'phaseInfo' },
      },
      { $unwind: '$phaseInfo' },
      {
        $project: {
          percentage: {
            $cond: [
              { $gt: ['$phaseInfo.maxMarks', 0] },
              { $multiply: [{ $divide: ['$marks', '$phaseInfo.maxMarks'] }, 100] },
              0,
            ],
          },
        },
      },
      {
        $bucket: {
          groupBy: '$percentage',
          boundaries: [0, 40, 60, 75, 90, 101],
          default: 'Other',
          output: { count: { $sum: 1 } },
        },
      },
    ]);

    const gradeLabels = { 0: '0-39%', 40: '40-59%', 60: '60-74%', 75: '75-89%', 90: '90-100%' };
    const gradeDistribution = marksDistribution
      .filter((b) => b._id !== 'Other')
      .map((b) => ({ grade: gradeLabels[b._id] || `${b._id}+`, count: b.count }));

    const submissionTimeline = await Report.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$submittedAt' },
            month: { $month: '$submittedAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const timelineData = submissionTimeline.map((t) => ({
      month: `${monthNames[t._id.month - 1]} ${t._id.year}`,
      submissions: t.count,
    }));

    const phaseCompletion = await Phase.aggregate([
      {
        $lookup: {
          from: 'reports',
          localField: '_id',
          foreignField: 'phase',
          as: 'reports',
        },
      },
      {
        $project: {
          name: 1,
          order: 1,
          totalReports: { $size: '$reports' },
          evaluated: {
            $size: {
              $filter: { input: '$reports', as: 'r', cond: { $eq: ['$$r.status', 'evaluated'] } },
            },
          },
        },
      },
      { $sort: { order: 1 } },
      { $limit: 10 },
    ]);

    const recentActivity = await ActivityLog.find()
      .populate('user', 'name role')
      .sort({ createdAt: -1 })
      .limit(15);

    const deadlinesUpcoming = await Phase.find({
      deadline: { $gte: new Date(), $lte: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) },
    })
      .populate('project', 'title')
      .sort({ deadline: 1 })
      .limit(5);

    res.json({
      overview: { totalStudents, totalFaculty, totalProjects, totalGroups, totalPhases, totalReports },
      reportsByStatus: reportsByStatus.map((r) => ({ status: r._id, count: r.count })),
      projectsByStatus: projectsByStatus.map((p) => ({ status: p._id, count: p.count })),
      studentsByDept,
      gradeDistribution,
      submissionTimeline: timelineData,
      phaseCompletion,
      recentActivity,
      deadlinesUpcoming,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getActivityLog = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 30;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.action) filter.action = req.query.action;
    if (req.query.userId) filter.user = req.query.userId;

    const [logs, total] = await Promise.all([
      ActivityLog.find(filter)
        .populate('user', 'name email role')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      ActivityLog.countDocuments(filter),
    ]);

    res.json({ logs, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.logActivity = async (userId, action, description, targetModel = '', targetId = null, metadata = {}, ipAddress = '') => {
  try {
    await ActivityLog.create({ user: userId, action, description, targetModel, targetId, metadata, ipAddress });
  } catch (err) {
    console.error('Activity log error:', err.message);
  }
};

exports.search = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) return res.json({ results: [] });

    const regex = new RegExp(q, 'i');

    const [students, faculty, projects, groups] = await Promise.all([
      User.find({ role: 'student', $or: [{ name: regex }, { email: regex }, { rollNumber: regex }] })
        .select('name email rollNumber department')
        .limit(5),
      User.find({ role: 'faculty', $or: [{ name: regex }, { email: regex }] })
        .select('name email department')
        .limit(5),
      Project.find({ $or: [{ title: regex }, { category: regex }] })
        .select('title category status')
        .limit(5),
      Group.find({ batchName: regex })
        .select('batchName year')
        .limit(5),
    ]);

    const results = [
      ...students.map((s) => ({ type: 'student', id: s._id, title: s.name, subtitle: `${s.rollNumber || ''} - ${s.department}`, link: '/admin/students' })),
      ...faculty.map((f) => ({ type: 'faculty', id: f._id, title: f.name, subtitle: f.department, link: '/admin/faculty' })),
      ...projects.map((p) => ({ type: 'project', id: p._id, title: p.title, subtitle: `${p.category} - ${p.status}`, link: '/admin/projects' })),
      ...groups.map((g) => ({ type: 'group', id: g._id, title: g.batchName, subtitle: `Year ${g.year}`, link: '/admin/groups' })),
    ];

    res.json({ results, total: results.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

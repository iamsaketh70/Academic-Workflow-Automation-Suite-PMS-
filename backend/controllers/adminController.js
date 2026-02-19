const User = require('../models/User');
const Project = require('../models/Project');
const Group = require('../models/Group');
const Phase = require('../models/Phase');
const { invalidateCache } = require('../config/redis');
const { createNotification } = require('./notificationController');
const { logActivity } = require('./analyticsController');

exports.addStudent = async (req, res) => {
  try {
    const { name, email, password, phone, department, rollNumber } = req.body;
    const student = await User.create({
      name, email, password: password || 'student123',
      role: 'student', phone, department, rollNumber,
    });
    await invalidateCache('/api/admin/students*');
    logActivity(req.user._id, 'student_added', `Added student ${student.name}`, 'User', student._id);
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.importStudents = async (req, res) => {
  try {
    const { students } = req.body;
    const results = { success: [], failed: [] };

    for (const s of students) {
      try {
        const student = await User.create({
          name: s.name, email: s.email, password: s.password || 'student123',
          role: 'student', phone: s.phone, department: s.department, rollNumber: s.rollNumber,
        });
        results.success.push(student.email);
      } catch (err) {
        results.failed.push({ email: s.email, error: err.message });
      }
    }

    await invalidateCache('/api/admin/students*');
    res.json({ message: `Imported ${results.success.length} students`, results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password').sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUnassignedStudents = async (req, res) => {
  try {
    const groups = await Group.find({});
    const assignedIds = groups.flatMap(g => g.students.map(s => s.toString()));
    const students = await User.find({
      role: 'student',
      _id: { $nin: assignedIds },
    }).select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addFaculty = async (req, res) => {
  try {
    const { name, email, password, phone, department } = req.body;
    const faculty = await User.create({
      name, email, password: password || 'faculty123',
      role: 'faculty', phone, department,
    });
    await invalidateCache('/api/admin/faculty*');
    logActivity(req.user._id, 'faculty_added', `Added faculty ${faculty.name}`, 'User', faculty._id);
    res.status(201).json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFaculty = async (req, res) => {
  try {
    const faculty = await User.find({ role: 'faculty' }).select('-password').sort({ createdAt: -1 });
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await Group.updateMany(
      { students: user._id },
      { $pull: { students: user._id } }
    );

    await user.deleteOne();
    await invalidateCache('/api/admin/*');
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addProject = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const project = await Project.create({
      title, description, category, createdBy: req.user._id,
    });
    await invalidateCache('/api/admin/projects*');
    logActivity(req.user._id, 'project_created', `Created project "${project.title}"`, 'Project', project._id);
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate('createdBy', 'name').sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    await invalidateCache('/api/admin/projects*');
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    await invalidateCache('/api/admin/projects*');
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createGroup = async (req, res) => {
  try {
    const { batchName, projectId, studentIds, facultyId, year, password } = req.body;

    if (studentIds?.length > 4) {
      return res.status(400).json({ message: 'A group cannot have more than 4 students' });
    }

    const existingGroups = await Group.find({ students: { $in: studentIds } });
    const alreadyAssigned = existingGroups.flatMap(g => g.students.map(s => s.toString()));
    const conflicts = studentIds.filter(id => alreadyAssigned.includes(id));
    if (conflicts.length > 0) {
      return res.status(400).json({ message: 'Some students are already assigned to a group' });
    }

    const group = await Group.create({
      batchName, project: projectId, students: studentIds,
      faculty: facultyId, year, password,
    });

    await group.populate(['students', 'faculty', 'project']);
    await invalidateCache('/api/admin/groups*');
    logActivity(req.user._id, 'group_created', `Created group "${group.batchName}"`, 'Group', group._id);
    for (const sid of studentIds) {
      createNotification(sid, 'group_assigned', 'Group Assigned', `You have been assigned to ${group.batchName}`, '/student/project');
    }
    if (facultyId) {
      createNotification(facultyId, 'group_assigned', 'Batch Assigned', `You have been assigned to supervise ${group.batchName}`, '/faculty/batches');
    }
    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getGroups = async (req, res) => {
  try {
    const groups = await Group.find()
      .populate('students', 'name email rollNumber')
      .populate('faculty', 'name email')
      .populate('project', 'title status')
      .sort({ createdAt: -1 });
    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateGroup = async (req, res) => {
  try {
    const { studentIds, facultyId, batchName } = req.body;
    if (studentIds?.length > 4) {
      return res.status(400).json({ message: 'A group cannot have more than 4 students' });
    }

    const updateData = {};
    if (studentIds) updateData.students = studentIds;
    if (facultyId) updateData.faculty = facultyId;
    if (batchName) updateData.batchName = batchName;

    const group = await Group.findByIdAndUpdate(req.params.id, updateData, { new: true })
      .populate('students', 'name email rollNumber')
      .populate('faculty', 'name email')
      .populate('project', 'title status');

    if (!group) return res.status(404).json({ message: 'Group not found' });
    await invalidateCache('/api/admin/groups*');
    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteGroup = async (req, res) => {
  try {
    await Group.findByIdAndDelete(req.params.id);
    await invalidateCache('/api/admin/groups*');
    res.json({ message: 'Group deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeStudentFromGroup = async (req, res) => {
  try {
    const group = await Group.findByIdAndUpdate(
      req.params.groupId,
      { $pull: { students: req.params.studentId } },
      { new: true }
    ).populate('students', 'name email rollNumber');

    if (!group) return res.status(404).json({ message: 'Group not found' });
    await invalidateCache('/api/admin/groups*');
    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addPhase = async (req, res) => {
  try {
    const { name, description, deadline, projectId, order, maxMarks } = req.body;
    const phase = await Phase.create({
      name, description, deadline, project: projectId,
      order, maxMarks, createdBy: req.user._id,
    });
    await invalidateCache('/api/admin/phases*');
    res.status(201).json(phase);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPhases = async (req, res) => {
  try {
    const filter = req.query.projectId ? { project: req.query.projectId } : {};
    const phases = await Phase.find(filter)
      .populate('project', 'title')
      .sort({ order: 1 });
    res.json(phases);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.uploadSampleDocument = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const phase = await Phase.findByIdAndUpdate(
      req.params.phaseId,
      { sampleDocument: req.file.path },
      { new: true }
    );
    if (!phase) return res.status(404).json({ message: 'Phase not found' });
    res.json(phase);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const [students, faculty, projects, groups, phases] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'faculty' }),
      Project.countDocuments(),
      Group.countDocuments(),
      Phase.countDocuments(),
    ]);
    res.json({ students, faculty, projects, groups, phases });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect, authorize } = require('../middleware/auth');
const { cacheMiddleware } = require('../config/redis');
const admin = require('../controllers/adminController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.pdf') return cb(new Error('Only PDF files allowed'), false);
    cb(null, true);
  },
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.use(protect, authorize('admin'));

router.get('/dashboard', admin.getDashboardStats);

router.post('/students', admin.addStudent);
router.post('/students/import', admin.importStudents);
router.get('/students', cacheMiddleware(60), admin.getStudents);
router.get('/students/unassigned', admin.getUnassignedStudents);
router.delete('/users/:id', admin.deleteUser);

router.post('/faculty', admin.addFaculty);
router.get('/faculty', cacheMiddleware(60), admin.getFaculty);

router.post('/projects', admin.addProject);
router.get('/projects', cacheMiddleware(60), admin.getProjects);
router.put('/projects/:id', admin.updateProject);
router.delete('/projects/:id', admin.deleteProject);

router.post('/groups', admin.createGroup);
router.get('/groups', cacheMiddleware(30), admin.getGroups);
router.put('/groups/:id', admin.updateGroup);
router.delete('/groups/:id', admin.deleteGroup);
router.put('/groups/:groupId/remove-student/:studentId', admin.removeStudentFromGroup);

router.post('/phases', admin.addPhase);
router.get('/phases', cacheMiddleware(60), admin.getPhases);
router.post('/phases/:phaseId/sample', upload.single('document'), admin.uploadSampleDocument);

module.exports = router;

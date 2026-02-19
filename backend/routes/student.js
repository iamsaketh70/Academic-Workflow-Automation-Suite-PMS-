const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect, authorize } = require('../middleware/auth');
const student = require('../controllers/studentController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `report-${Date.now()}-${file.originalname}`),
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

router.use(protect, authorize('student'));

router.get('/dashboard', student.getStudentDashboardStats);
router.get('/group', student.getMyGroup);
router.get('/phases', student.getPhases);
router.post('/reports', upload.single('report'), student.submitReport);
router.get('/reports', student.getMyReports);
router.get('/marks', student.getMyMarks);

module.exports = router;

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect, authorize } = require('../middleware/auth');
const faculty = require('../controllers/facultyController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `feedback-${Date.now()}-${file.originalname}`),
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

router.use(protect, authorize('faculty'));

router.get('/dashboard', faculty.getFacultyDashboardStats);
router.get('/batches', faculty.getAssignedBatches);
router.get('/phases/:projectId', faculty.getPhasesByProject);
router.get('/reports/:phaseId', faculty.getReportsByPhase);
router.put('/reports/:reportId/evaluate', faculty.evaluateReport);
router.post('/reports/:reportId/feedback-file', upload.single('feedbackFile'), faculty.uploadFeedbackFile);
router.get('/marks/:groupId', faculty.getBatchMarks);

module.exports = router;

const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/analyticsController');

router.use(protect);

router.get('/dashboard', authorize('admin'), ctrl.getAnalytics);
router.get('/activity', authorize('admin'), ctrl.getActivityLog);
router.get('/search', ctrl.search);

module.exports = router;

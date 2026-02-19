const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { processAICommand, getAvailableThemes } = require('../controllers/aiController');

router.use(protect);

router.post('/command', processAICommand);
router.get('/themes', getAvailableThemes);

module.exports = router;

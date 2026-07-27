const express = require('express');
const { getAnnouncements, createAnnouncement } = require('../controllers/announcementController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getAnnouncements);
router.post('/', protect, authorize('Supervisor', 'Officer', 'Admin'), createAnnouncement);

module.exports = router;

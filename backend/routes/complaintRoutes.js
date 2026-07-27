const express = require('express');
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateStatus,
  submitRating,
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect);

router.route('/')
  .post(authorize('Citizen', 'Officer', 'Admin'), upload.single('image'), createComplaint)
  .get(getComplaints);

router.route('/:id')
  .get(getComplaintById);

router.route('/:id/status')
  .put(authorize('Supervisor', 'Officer', 'Admin'), upload.single('proofImage'), updateStatus);

router.route('/:id/feedback')
  .post(authorize('Citizen'), submitRating);

module.exports = router;

const express = require('express');
const {
  getAnalytics,
  getSupervisors,
  createSupervisor,
  updateSupervisor,
  toggleSupervisorActive,
  deleteSupervisor,
} = require('../controllers/officerController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('Officer', 'Admin'));

router.get('/analytics', getAnalytics);

router.route('/supervisors')
  .get(getSupervisors)
  .post(createSupervisor);

router.route('/supervisors/:id')
  .put(updateSupervisor)
  .delete(deleteSupervisor);

router.patch('/supervisors/:id/toggle-active', toggleSupervisorActive);

module.exports = router;

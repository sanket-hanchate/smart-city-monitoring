const express = require('express');
const { getDepartments, getDepartmentByIdentifier, createDepartment } = require('../controllers/departmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getDepartments);
router.get('/:identifier', getDepartmentByIdentifier);
router.post('/', protect, authorize('Officer', 'Admin'), createDepartment);

module.exports = router;

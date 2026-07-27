const Department = require('../models/Department');

// @desc    Get all departments
// @route   GET /api/departments
// @access  Public
exports.getDepartments = async (req, res, next) => {
  try {
    const departments = await Department.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      count: departments.length,
      departments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single department by code or ID
// @route   GET /api/departments/:identifier
// @access  Public
exports.getDepartmentByIdentifier = async (req, res, next) => {
  try {
    const { identifier } = req.params;
    let department = await Department.findOne({
      $or: [{ code: identifier.toUpperCase() }, { name: { $regex: new RegExp(`^${identifier}$`, 'i') } }],
    });

    if (!department && identifier.match(/^[0-9a-fA-F]{24}$/)) {
      department = await Department.findById(identifier);
    }

    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    res.status(200).json({
      success: true,
      department,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new department
// @route   POST /api/departments
// @access  Private (Officer, Admin)
exports.createDepartment = async (req, res, next) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json({
      success: true,
      department,
    });
  } catch (error) {
    next(error);
  }
};

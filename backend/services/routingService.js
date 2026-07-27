const User = require('../models/User');

const findSupervisorForComplaint = async (department, pinCode) => {
  try {
    // 1. Try exact match: Department + PIN Code
    let supervisor = await User.findOne({
      role: 'Supervisor',
      department: department,
      pinCode: pinCode,
      isActive: true,
    });

    // 2. Fallback: Department match (any PIN code)
    if (!supervisor) {
      supervisor = await User.findOne({
        role: 'Supervisor',
        department: department,
        isActive: true,
      });
    }

    // 3. Ultimate Fallback: Any active Supervisor
    if (!supervisor) {
      supervisor = await User.findOne({
        role: 'Supervisor',
        isActive: true,
      });
    }

    return supervisor ? supervisor._id : null;
  } catch (error) {
    console.error('Error routing complaint:', error);
    return null;
  }
};

module.exports = { findSupervisorForComplaint };

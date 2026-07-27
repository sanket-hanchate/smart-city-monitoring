const Complaint = require('../models/Complaint');

const generateComplaintId = async () => {
  const currentYear = new Date().getFullYear();
  const count = await Complaint.countDocuments();
  const sequence = String(count + 1).padStart(6, '0');
  return `CMP-${currentYear}-${sequence}`;
};

module.exports = { generateComplaintId };

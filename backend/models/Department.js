const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    description: {
      type: String,
      default: '',
    },
    icon: {
      type: String,
      default: 'Building2',
    },
    emergencyContact: {
      type: String,
      default: '1800-111-2222',
    },
    headOfDepartment: {
      type: String,
      default: '',
    },
    activeMaintenance: {
      type: String,
      default: 'All systems operating normally.',
    },
    announcements: [
      {
        title: String,
        content: String,
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Department', departmentSchema);

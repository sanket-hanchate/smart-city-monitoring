const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      required: true,
      unique: true,
    },
    citizen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    department: {
      type: String,
      required: [true, 'Please select department'],
    },
    complaintType: {
      type: String,
      required: [true, 'Please specify complaint type'],
    },
    description: {
      type: String,
      required: [true, 'Please enter complaint description'],
    },
    imageUrl: {
      type: String,
      default: '',
    },
    proofImageUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Working', 'Resolved', 'Closed', 'Rejected'],
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent'],
      default: 'Medium',
    },
    assignedSupervisor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    location: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
      address: { type: String, default: '' },
      city: { type: String, required: true },
      state: { type: String, default: '' },
      pinCode: { type: String, required: true },
    },
    rejectionReason: {
      type: String,
      default: '',
    },
    workNotes: {
      type: String,
      default: '',
    },
    resolutionDate: {
      type: Date,
      default: null,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },
    feedback: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Complaint', complaintSchema);

const Complaint = require('../models/Complaint');
const ComplaintHistory = require('../models/ComplaintHistory');
const Notification = require('../models/Notification');
const User = require('../models/User');
const { generateComplaintId } = require('../utils/idGenerator');
const { findSupervisorForComplaint } = require('../services/routingService');
const { emitNotification, emitRoleNotification, emitComplaintUpdate } = require('../services/socketService');

// @desc    Create new complaint
// @route   POST /api/complaints
// @access  Private (Citizen)
exports.createComplaint = async (req, res, next) => {
  try {
    const { department, complaintType, description, latitude, longitude, address, city, state, pinCode, priority } = req.body;

    let imageUrl = '';
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    } else if (req.body.imageUrl) {
      imageUrl = req.body.imageUrl;
    }

    const complaintId = await generateComplaintId();

    // Automatic Complaint Routing
    const assignedSupervisorId = await findSupervisorForComplaint(department, pinCode);

    const complaint = await Complaint.create({
      complaintId,
      citizen: req.user.id,
      department,
      complaintType,
      description,
      imageUrl,
      priority: priority || 'Medium',
      assignedSupervisor: assignedSupervisorId,
      location: {
        latitude: parseFloat(latitude) || 19.076,
        longitude: parseFloat(longitude) || 72.8777,
        address: address || 'Smart City Ward Area',
        city: city || req.user.city || 'Smart City Metro',
        state: state || 'State Hub',
        pinCode: pinCode || '400001',
      },
    });

    // Create Initial Audit History
    await ComplaintHistory.create({
      complaint: complaint._id,
      status: 'Pending',
      updatedBy: req.user.id,
      remarks: 'Complaint registered successfully by citizen.',
    });

    // Notify Citizen
    const citizenNotif = await Notification.create({
      recipient: req.user.id,
      title: 'Complaint Registered',
      message: `Your complaint (${complaintId}) under ${department} department has been registered.`,
      type: 'ComplaintRegistered',
      complaintId,
    });
    emitNotification(req.user.id, citizenNotif);

    // Notify Supervisor if assigned
    if (assignedSupervisorId) {
      const supNotif = await Notification.create({
        recipient: assignedSupervisorId,
        title: 'New Complaint Assigned',
        message: `New complaint (${complaintId}) assigned for ${department} in PIN ${pinCode}.`,
        type: 'ComplaintAssigned',
        complaintId,
      });
      emitNotification(assignedSupervisorId, supNotif);
    }

    // Notify Officers
    emitRoleNotification('Officer', {
      title: 'New Complaint Created',
      message: `Complaint ${complaintId} created in ${department} (${pinCode}).`,
      type: 'ComplaintRegistered',
      complaintId,
    });

    // Emit live update
    emitComplaintUpdate(complaint);

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      complaint,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all complaints (filtered by role and parameters)
// @route   GET /api/complaints
// @access  Private
exports.getComplaints = async (req, res, next) => {
  try {
    const { status, department, search, pinCode } = req.query;

    let query = {};

    // Role-based restrictions
    if (req.user.role === 'Citizen') {
      query.citizen = req.user.id;
    } else if (req.user.role === 'Supervisor') {
      query.$or = [
        { assignedSupervisor: req.user.id },
        { department: req.user.department, location: { pinCode: req.user.pinCode } },
        { department: req.user.department },
      ];
    }
    // Officers & Admins get all complaints

    if (status && status !== 'All') {
      query.status = status;
    }

    if (department && department !== 'All') {
      query.department = department;
    }

    if (pinCode) {
      query['location.pinCode'] = pinCode;
    }

    if (search) {
      query.$or = [
        { complaintId: { $regex: search, $options: 'i' } },
        { complaintType: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const complaints = await Complaint.find(query)
      .populate('citizen', 'name email phone')
      .populate('assignedSupervisor', 'name email phone whatsapp department pinCode')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single complaint by ID with history trail
// @route   GET /api/complaints/:id
// @access  Private
exports.getComplaintById = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('citizen', 'name email phone')
      .populate('assignedSupervisor', 'name email phone whatsapp department pinCode');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    const history = await ComplaintHistory.find({ complaint: complaint._id })
      .populate('updatedBy', 'name role')
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      complaint,
      history,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update complaint status & proof (Supervisor / Officer)
// @route   PUT /api/complaints/:id/status
// @access  Private (Supervisor, Officer, Admin)
exports.updateStatus = async (req, res, next) => {
  try {
    const { status, remarks, workNotes, rejectionReason } = req.body;
    let complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    let proofImageUrl = complaint.proofImageUrl;
    if (req.file) {
      proofImageUrl = `/uploads/${req.file.filename}`;
    } else if (req.body.proofImageUrl) {
      proofImageUrl = req.body.proofImageUrl;
    }

    complaint.status = status || complaint.status;

    if (workNotes) complaint.workNotes = workNotes;
    if (rejectionReason) complaint.rejectionReason = rejectionReason;
    if (proofImageUrl) complaint.proofImageUrl = proofImageUrl;

    if (status === 'Resolved' || status === 'Closed') {
      complaint.resolutionDate = new Date();
    }

    // Auto assign current supervisor if not assigned yet
    if (!complaint.assignedSupervisor && req.user.role === 'Supervisor') {
      complaint.assignedSupervisor = req.user.id;
    }

    await complaint.save();

    // Create Audit History
    await ComplaintHistory.create({
      complaint: complaint._id,
      status: complaint.status,
      updatedBy: req.user.id,
      remarks: remarks || `Status updated to ${complaint.status}`,
      imageUrl: proofImageUrl,
    });

    // Notify Citizen of status update
    let notifType = 'General';
    if (status === 'Accepted') notifType = 'ComplaintAccepted';
    if (status === 'Working') notifType = 'WorkStarted';
    if (status === 'Resolved') notifType = 'WorkCompleted';
    if (status === 'Closed') notifType = 'ComplaintClosed';

    const citizenNotif = await Notification.create({
      recipient: complaint.citizen,
      title: `Complaint ${status}`,
      message: `Your complaint (${complaint.complaintId}) status is now: ${status}. ${remarks ? 'Remarks: ' + remarks : ''}`,
      type: notifType,
      complaintId: complaint.complaintId,
    });
    emitNotification(complaint.citizen, citizenNotif);

    // Notify Officers of update
    emitRoleNotification('Officer', {
      title: `Complaint Updated (${status})`,
      message: `Complaint ${complaint.complaintId} status updated by ${req.user.name}.`,
      type: 'General',
      complaintId: complaint.complaintId,
    });

    emitComplaintUpdate(complaint);

    res.status(200).json({
      success: true,
      message: `Status updated to ${status} successfully`,
      complaint,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit rating & feedback for resolved/closed complaint
// @route   POST /api/complaints/:id/feedback
// @access  Private (Citizen)
exports.submitRating = async (req, res, next) => {
  try {
    const { rating, feedback } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    if (complaint.citizen.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to rate this complaint' });
    }

    complaint.rating = rating;
    complaint.feedback = feedback;
    if (complaint.status === 'Resolved') {
      complaint.status = 'Closed';
    }
    await complaint.save();

    await ComplaintHistory.create({
      complaint: complaint._id,
      status: 'Closed',
      updatedBy: req.user.id,
      remarks: `Citizen rated ${rating}/5 stars. Feedback: ${feedback}`,
    });

    res.status(200).json({
      success: true,
      message: 'Feedback submitted successfully. Thank you for rating!',
      complaint,
    });
  } catch (error) {
    next(error);
  }
};

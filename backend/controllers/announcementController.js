const Announcement = require('../models/Announcement');
const { getIO } = require('../services/socketService');

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public
exports.getAnnouncements = async (req, res, next) => {
  try {
    const { department, pinCode } = req.query;

    let query = {};
    if (department && department !== 'All') {
      query.department = department;
    }
    if (pinCode) {
      query.$or = [{ pinCode: pinCode }, { pinCode: 'All' }];
    }

    const announcements = await Announcement.find(query)
      .populate('postedBy', 'name role department')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: announcements.length,
      announcements,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new announcement
// @route   POST /api/announcements
// @access  Private (Supervisor, Officer, Admin)
exports.createAnnouncement = async (req, res, next) => {
  try {
    const { title, content, department, pinCode, priority } = req.body;

    const announcement = await Announcement.create({
      title,
      content,
      department: department || req.user.department || 'General',
      pinCode: pinCode || req.user.pinCode || 'All',
      priority: priority || 'Normal',
      postedBy: req.user.id,
    });

    try {
      const io = getIO();
      if (io) {
        io.emit('announcement_created', announcement);
      }
    } catch (e) {}

    res.status(201).json({
      success: true,
      message: 'Announcement broadcasted to Smart City portal',
      announcement,
    });
  } catch (error) {
    next(error);
  }
};

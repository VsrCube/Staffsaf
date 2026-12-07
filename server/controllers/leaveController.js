const Leave = require('../models/Leave');

exports.applyLeave = async (req, res) => {
  try {
    const { startDate, endDate, reason } = req.body;
    if (!startDate || !endDate || !reason) {
      return res.status(400).json({ message: 'startDate, endDate, and reason are required' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return res.status(400).json({ message: 'Invalid date format' });
    }
    if (end < start) {
      return res.status(400).json({ message: 'endDate cannot be earlier than startDate' });
    }

    const leave = await Leave.create({
      user: req.user._id,
      startDate: start,
      endDate: end,
      reason: reason.trim(),
    });

    await leave.populate('user', 'name email role department');
    return res.status(201).json({ leave });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to submit leave application' });
  }
};

exports.getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user._id })
      .populate('user', 'name email role department')
      .sort({ createdAt: -1 });
    return res.status(200).json({ leaves });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch your leaves' });
  }
};

exports.getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate('user', 'name email role department')
      .sort({ createdAt: -1 });
    return res.status(200).json({ leaves });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch leaves' });
  }
};

exports.updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Status must be Pending, Approved, or Rejected' });
    }

    const leave = await Leave.findById(req.params.id);
    if (!leave) {
      return res.status(404).json({ message: 'Leave application not found' });
    }

    leave.status = status;
    leave.approverRole = req.user.role;
    await leave.save();
    await leave.populate('user', 'name email role department');

    return res.status(200).json({ leave });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to update leave status' });
  }
};

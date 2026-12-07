const Attendance = require('../models/Attendance');

function getUtcMidnight(dateInput = new Date()) {
  const d = new Date(dateInput);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

function formatTime(date = new Date()) {
  return date.toTimeString().slice(0, 8);
}

exports.checkIn = async (req, res) => {
  try {
    const today = getUtcMidnight();
    const existing = await Attendance.findOne({ user: req.user._id, date: today });
    if (existing) {
      return res.status(400).json({ message: 'Already checked in today', attendance: existing });
    }

    const attendance = await Attendance.create({
      user: req.user._id,
      date: today,
      checkInTime: formatTime(),
      status: 'Present',
    });

    await attendance.populate('user', 'name email role department');
    return res.status(201).json({ attendance });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to check in' });
  }
};

exports.checkOut = async (req, res) => {
  try {
    const today = getUtcMidnight();
    const attendance = await Attendance.findOne({ user: req.user._id, date: today });
    if (!attendance) {
      return res.status(400).json({ message: 'No check-in record found for today' });
    }
    if (attendance.checkOutTime) {
      return res.status(400).json({ message: 'Already checked out today', attendance });
    }

    attendance.checkOutTime = formatTime();
    await attendance.save();
    await attendance.populate('user', 'name email role department');

    return res.status(200).json({ attendance });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to check out' });
  }
};

exports.getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ user: req.user._id })
      .populate('user', 'name email role department')
      .sort({ date: -1 });
    return res.status(200).json({ attendance });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch attendance' });
  }
};

exports.getAllAttendance = async (req, res) => {
  try {
    const filter = {};
    if (req.query.date) {
      filter.date = getUtcMidnight(req.query.date);
    }
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const attendance = await Attendance.find(filter)
      .populate('user', 'name email role department')
      .sort({ date: -1 });
    return res.status(200).json({ attendance });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch attendance records' });
  }
};

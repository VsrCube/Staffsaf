const Announcement = require('../models/Announcement');

exports.getAnnouncements = async (req, res) => {
  try {
    const filter = {};
    if (req.user.role === 'Employee') {
      filter.targetAudience = { $in: ['All', 'Employees'] };
    } else if (req.user.role === 'Manager') {
      filter.targetAudience = { $in: ['All', 'Managers'] };
    }

    const announcements = await Announcement.find(filter)
      .populate('createdBy', 'name email role')
      .sort({ createdAt: -1 });
    return res.status(200).json({ announcements });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch announcements' });
  }
};

exports.createAnnouncement = async (req, res) => {
  try {
    const { title, message, targetAudience } = req.body;
    if (!title || !message) {
      return res.status(400).json({ message: 'title and message are required' });
    }

    const allowedAudiences = ['All', 'Employees', 'Managers'];
    const audience = allowedAudiences.includes(targetAudience) ? targetAudience : 'All';

    const announcement = await Announcement.create({
      title: title.trim(),
      message: message.trim(),
      createdBy: req.user._id,
      targetAudience: audience,
    });

    await announcement.populate('createdBy', 'name email role');
    return res.status(201).json({ announcement });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to create announcement' });
  }
};

exports.deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    return res.status(200).json({ message: 'Announcement deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to delete announcement' });
  }
};

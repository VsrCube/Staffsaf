const Training = require('../models/Training');

exports.getTrainings = async (req, res) => {
  try {
    const filter = {};
    if (req.user.role === 'Employee') {
      filter.$or = [{ assignedTo: req.user._id }, { assignedTo: { $size: 0 } }];
    }

    const trainings = await Training.find(filter)
      .populate('createdBy', 'name email role')
      .populate('assignedTo', 'name email role department')
      .sort({ date: 1, createdAt: -1 });
    return res.status(200).json({ trainings });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch trainings' });
  }
};

exports.createTraining = async (req, res) => {
  try {
    const { title, description, date, trainer, assignedTo } = req.body;
    if (!title || !description || !date) {
      return res.status(400).json({ message: 'title, description, and date are required' });
    }

    const training = await Training.create({
      title: title.trim(),
      description: description.trim(),
      date: new Date(date),
      trainer: trainer && trainer.trim() ? trainer.trim() : 'TBD',
      createdBy: req.user._id,
      assignedTo: Array.isArray(assignedTo) ? assignedTo : [],
    });

    await training.populate('createdBy', 'name email role');
    await training.populate('assignedTo', 'name email role department');
    return res.status(201).json({ training });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to create training' });
  }
};

exports.updateTraining = async (req, res) => {
  try {
    const training = await Training.findById(req.params.id);
    if (!training) {
      return res.status(404).json({ message: 'Training not found' });
    }

    const { title, description, date, trainer, assignedTo } = req.body;
    if (title !== undefined) training.title = title.trim();
    if (description !== undefined) training.description = description.trim();
    if (date !== undefined) training.date = new Date(date);
    if (trainer !== undefined) training.trainer = trainer.trim() || 'TBD';
    if (assignedTo !== undefined) training.assignedTo = Array.isArray(assignedTo) ? assignedTo : [];

    await training.save();
    await training.populate('createdBy', 'name email role');
    await training.populate('assignedTo', 'name email role department');

    return res.status(200).json({ training });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to update training' });
  }
};

exports.deleteTraining = async (req, res) => {
  try {
    const training = await Training.findByIdAndDelete(req.params.id);
    if (!training) {
      return res.status(404).json({ message: 'Training not found' });
    }
    return res.status(200).json({ message: 'Training deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to delete training' });
  }
};

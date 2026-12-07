const express = require('express');
const router = express.Router();
const {
  getTrainings,
  createTraining,
  updateTraining,
  deleteTraining,
} = require('../controllers/trainingController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, getTrainings);
router.post('/', protect, authorize('Manager'), createTraining);
router.put('/:id', protect, authorize('Manager'), updateTraining);
router.delete('/:id', protect, authorize('Manager'), deleteTraining);

module.exports = router;

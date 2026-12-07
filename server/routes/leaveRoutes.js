const express = require('express');
const router = express.Router();
const {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
} = require('../controllers/leaveController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, applyLeave);
router.get('/my', protect, getMyLeaves);
router.get('/', protect, authorize('HR', 'Manager'), getAllLeaves);
router.put('/:id/status', protect, authorize('HR', 'Manager'), updateLeaveStatus);

module.exports = router;

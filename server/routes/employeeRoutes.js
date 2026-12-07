const express = require('express');
const router = express.Router();
const {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, authorize('HR', 'Manager'), getEmployees);
router.post('/', protect, authorize('HR'), createEmployee);
router.put('/:id', protect, authorize('HR'), updateEmployee);
router.delete('/:id', protect, authorize('HR'), deleteEmployee);

module.exports = router;

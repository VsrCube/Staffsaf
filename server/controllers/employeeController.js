const Employee = require('../models/Employee');
const User = require('../models/User');

exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find()
      .populate('user', 'name email role department')
      .sort({ createdAt: -1 });
    return res.status(200).json({ employees });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch employees' });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const { name, email, department, position, salary, joinDate, phone, address } = req.body;
    if (!name || !email || !department || !position || salary === undefined || !joinDate) {
      return res.status(400).json({
        message: 'name, email, department, position, salary, and joinDate are required',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingEmp = await Employee.findOne({ email: normalizedEmail });
    if (existingEmp) {
      return res.status(400).json({ message: 'Employee with this email already exists' });
    }

    let linkedUser = await User.findOne({ email: normalizedEmail });
    if (!linkedUser) {
      linkedUser = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password: req.body.password || 'Demo@1234',
        role: 'Employee',
        department: department.trim(),
      });
    }

    const employee = await Employee.create({
      user: linkedUser._id,
      name: name.trim(),
      email: normalizedEmail,
      department: department.trim(),
      position: position.trim(),
      salary: Number(salary),
      joinDate: new Date(joinDate),
      phone: phone || '',
      address: address || '',
    });

    return res.status(201).json({ employee });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to create employee' });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const { name, email, department, position, salary, joinDate, phone, address } = req.body;

    if (name !== undefined) employee.name = name.trim();
    if (email !== undefined) employee.email = email.toLowerCase().trim();
    if (department !== undefined) employee.department = department.trim();
    if (position !== undefined) employee.position = position.trim();
    if (salary !== undefined) employee.salary = Number(salary);
    if (joinDate !== undefined) employee.joinDate = new Date(joinDate);
    if (phone !== undefined) employee.phone = phone;
    if (address !== undefined) employee.address = address;

    await employee.save();

    if (employee.user) {
      const userUpdate = {};
      if (name !== undefined) userUpdate.name = employee.name;
      if (email !== undefined) userUpdate.email = employee.email;
      if (department !== undefined) userUpdate.department = employee.department;
      if (Object.keys(userUpdate).length > 0) {
        await User.findByIdAndUpdate(employee.user, userUpdate);
      }
    }

    return res.status(200).json({ employee });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to update employee' });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    return res.status(200).json({ message: 'Employee deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to delete employee' });
  }
};

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Employee = require('../models/Employee');

function generateToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function formatUserResponse(user, employee) {
  return {
    _id: user._id,
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department || (employee ? employee.department : ''),
    phone: employee ? employee.phone : '',
    address: employee ? employee.address : '',
    createdAt: user.createdAt,
  };
}

async function findLinkedEmployee(user) {
  return Employee.findOne({ $or: [{ user: user._id }, { email: user.email }] });
}

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, department, phone, address } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const allowedRoles = ['HR', 'Employee', 'Manager'];
    const assignedRole = allowedRoles.includes(role) ? role : 'Employee';

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: assignedRole,
      department: department ? department.trim() : 'General',
    });

    let employee = await Employee.findOne({ email: normalizedEmail });
    if (employee) {
      employee.user = user._id;
      if (department) employee.department = department.trim();
      if (phone !== undefined) employee.phone = phone;
      if (address !== undefined) employee.address = address;
      await employee.save();
    } else {
      const defaultPosition =
        assignedRole === 'HR'
          ? 'HR Specialist'
          : assignedRole === 'Manager'
          ? 'Team Manager'
          : 'Associate';

      employee = await Employee.create({
        user: user._id,
        name: user.name,
        email: user.email,
        department: user.department || 'General',
        position: defaultPosition,
        salary: 50000,
        joinDate: new Date(),
        phone: phone || '',
        address: address || '',
      });
    }

    const token = generateToken(user._id);
    return res.status(201).json({
      token,
      user: formatUserResponse(user, employee),
    });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Server error during registration' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const employee = await findLinkedEmployee(user);
    const token = generateToken(user._id);

    return res.status(200).json({
      token,
      user: formatUserResponse(user, employee),
    });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Server error during login' });
  }
};

exports.getMe = async (req, res) => {
  try {
    const employee = await findLinkedEmployee(req.user);
    return res.status(200).json({
      user: formatUserResponse(req.user, employee),
    });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to fetch user profile' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, department, phone, address } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name !== undefined && name.trim()) user.name = name.trim();
    if (department !== undefined) user.department = department.trim();
    await user.save();

    let employee = await findLinkedEmployee(user);
    if (employee) {
      if (name !== undefined && name.trim()) employee.name = name.trim();
      if (department !== undefined) employee.department = department.trim() || employee.department;
      if (phone !== undefined) employee.phone = phone;
      if (address !== undefined) employee.address = address;
      if (!employee.user) employee.user = user._id;
      await employee.save();
    }

    return res.status(200).json({
      user: formatUserResponse(user, employee),
    });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Failed to update profile' });
  }
};

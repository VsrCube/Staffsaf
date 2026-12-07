const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Employee = require('./models/Employee');
const Leave = require('./models/Leave');
const Attendance = require('./models/Attendance');
const Announcement = require('./models/Announcement');
const Training = require('./models/Training');

function utcMidnightDaysAgo(daysAgo) {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - daysAgo));
}

function futureDateDays(daysAhead) {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + daysAhead));
}

async function seedIfEmpty() {
  const existingUsers = await User.countDocuments();
  if (existingUsers > 0) {
    return;
  }

  console.log('Seeding StaffSaf HRM database...');

  const demoAccounts = [
    {
      name: 'Elena Vance',
      email: 'hr@staffsaf.io',
      password: 'Demo@1234',
      role: 'HR',
      department: 'Human Resources',
      position: 'HR Director',
      salary: 115000,
      joinDate: new Date('2022-03-15'),
      phone: '+1-415-555-0101',
      address: '420 Market St, San Francisco, CA',
    },
    {
      name: 'Marcus Chen',
      email: 'manager@staffsaf.io',
      password: 'Demo@1234',
      role: 'Manager',
      department: 'Engineering',
      position: 'Engineering Manager',
      salary: 142000,
      joinDate: new Date('2021-08-01'),
      phone: '+1-415-555-0102',
      address: '88 Howard St, San Francisco, CA',
    },
    {
      name: 'Aria Patel',
      email: 'employee@staffsaf.io',
      password: 'Demo@1234',
      role: 'Employee',
      department: 'Engineering',
      position: 'Senior Software Engineer',
      salary: 124000,
      joinDate: new Date('2023-01-10'),
      phone: '+1-415-555-0103',
      address: '1550 Mission St, San Francisco, CA',
    },
  ];

  const additionalEmployees = [
    {
      name: 'Liam OConnor',
      email: 'liam.oconnor@staffsaf.io',
      password: 'Demo@1234',
      role: 'Employee',
      department: 'Product Design',
      position: 'Lead Product Designer',
      salary: 118000,
      joinDate: new Date('2022-11-04'),
      phone: '+1-415-555-0104',
      address: '712 Valencia St, San Francisco, CA',
    },
    {
      name: 'Sofia Rodriguez',
      email: 'sofia.rodriguez@staffsaf.io',
      password: 'Demo@1234',
      role: 'Employee',
      department: 'Engineering',
      position: 'Backend Engineer',
      salary: 112000,
      joinDate: new Date('2023-06-19'),
      phone: '+1-415-555-0105',
      address: '2901 Folsom St, San Francisco, CA',
    },
    {
      name: 'Noah Kim',
      email: 'noah.kim@staffsaf.io',
      password: 'Demo@1234',
      role: 'Employee',
      department: 'Finance',
      position: 'Financial Analyst',
      salary: 96000,
      joinDate: new Date('2024-02-01'),
      phone: '+1-415-555-0106',
      address: '540 Brannan St, San Francisco, CA',
    },
    {
      name: 'Maya Brooks',
      email: 'maya.brooks@staffsaf.io',
      password: 'Demo@1234',
      role: 'Employee',
      department: 'People Operations',
      position: 'Talent Partner',
      salary: 92000,
      joinDate: new Date('2024-05-12'),
      phone: '+1-415-555-0107',
      address: '101 California St, San Francisco, CA',
    },
  ];

  const allPeople = [...demoAccounts, ...additionalEmployees];
  const createdUsers = [];

  for (const person of allPeople) {
    const user = await User.create({
      name: person.name,
      email: person.email,
      password: person.password,
      role: person.role,
      department: person.department,
    });
    createdUsers.push(user);

    await Employee.create({
      user: user._id,
      name: person.name,
      email: person.email,
      department: person.department,
      position: person.position,
      salary: person.salary,
      joinDate: person.joinDate,
      phone: person.phone,
      address: person.address,
    });
  }

  const [hrUser, managerUser, empUser, liamUser, sofiaUser, noahUser] = createdUsers;

  await Leave.insertMany([
    {
      user: empUser._id,
      startDate: futureDateDays(5),
      endDate: futureDateDays(7),
      reason: 'Family trip to Yosemite',
      status: 'Pending',
    },
    {
      user: empUser._id,
      startDate: utcMidnightDaysAgo(14),
      endDate: utcMidnightDaysAgo(13),
      reason: 'Dental appointment and recovery',
      status: 'Approved',
      approverRole: 'Manager',
    },
    {
      user: liamUser._id,
      startDate: futureDateDays(10),
      endDate: futureDateDays(12),
      reason: 'Design conference in New York',
      status: 'Pending',
    },
    {
      user: sofiaUser._id,
      startDate: utcMidnightDaysAgo(20),
      endDate: utcMidnightDaysAgo(18),
      reason: 'Personal leave',
      status: 'Approved',
      approverRole: 'HR',
    },
    {
      user: noahUser._id,
      startDate: utcMidnightDaysAgo(5),
      endDate: utcMidnightDaysAgo(4),
      reason: 'Last-minute travel request',
      status: 'Rejected',
      approverRole: 'HR',
    },
  ]);

  const attendanceRecords = [];
  const sampleUsers = [empUser, liamUser, sofiaUser, noahUser, managerUser];
  const statuses = ['Present', 'Present', 'Present', 'Half Day', 'Present', 'Present', 'Absent'];

  for (let day = 1; day <= 7; day++) {
    const date = utcMidnightDaysAgo(day);
    for (let uIdx = 0; uIdx < sampleUsers.length; uIdx++) {
      const status = statuses[(day + uIdx) % statuses.length];
      attendanceRecords.push({
        user: sampleUsers[uIdx]._id,
        date,
        checkInTime: status === 'Absent' ? '' : '09:05:00',
        checkOutTime: status === 'Absent' ? '' : status === 'Half Day' ? '13:15:00' : '17:35:00',
        status,
      });
    }
  }
  await Attendance.insertMany(attendanceRecords);

  await Announcement.insertMany([
    {
      title: 'Q4 Benefits & Wellness Stipend Enrollment',
      message:
        'Open enrollment for Q4 wellness stipends closes next Friday. Please review your selections in the People portal.',
      createdBy: hrUser._id,
      targetAudience: 'All',
    },
    {
      title: 'Updated Hybrid Work Check-In Guidelines',
      message:
        'Please remember to log your daily check-in and check-out times via the StaffSaf Attendance tab on in-office and remote days.',
      createdBy: hrUser._id,
      targetAudience: 'Employees',
    },
    {
      title: 'Manager Calibration & Review Prep',
      message:
        'All department managers should submit mid-cycle feedback notes by the end of the month.',
      createdBy: hrUser._id,
      targetAudience: 'Managers',
    },
  ]);

  await Training.insertMany([
    {
      title: 'Distributed Systems Architecture Workshop',
      description:
        'Deep dive into resilient event-driven services, idempotency patterns, and observability best practices.',
      date: futureDateDays(6),
      trainer: 'Marcus Chen',
      createdBy: managerUser._id,
      assignedTo: [empUser._id, sofiaUser._id],
    },
    {
      title: 'Security & Compliance Essentials 2026',
      description:
        'Annual security awareness training covering data privacy, phishing defense, and access hygiene.',
      date: futureDateDays(12),
      trainer: 'Elena Vance',
      createdBy: managerUser._id,
      assignedTo: [],
    },
    {
      title: 'Inclusive Leadership & Feedback',
      description:
        'Practical frameworks for constructive 1:1s, goal setting, and cross-functional collaboration.',
      date: futureDateDays(18),
      trainer: 'TBD',
      createdBy: managerUser._id,
      assignedTo: [liamUser._id, noahUser._id],
    },
  ]);

  console.log('Database seeded successfully with 7 users/employees, leaves, attendance, announcements, and trainings.');
}

if (require.main === module) {
  dotenv.config();
  const { connectDB, disconnectDB } = require('./config/db');
  connectDB()
    .then(() => seedIfEmpty())
    .then(() => disconnectDB())
    .then(() => {
      console.log('Seed script completed.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}

module.exports = { seedIfEmpty };

require('dotenv').config();
const { connectDB } = require('../config/db');
const { Student } = require('../models/Student');

const SAMPLE_STUDENTS = [
  {
    studentId: 'STU-2026-001',
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@university.edu',
    phone: '+91 9876543210',
    department: 'Computer Science',
    semester: 6,
    gpa: 8.9,
    status: 'Active',
    address: 'Sector 18, Noida, UP',
  },
  {
    studentId: 'STU-2026-002',
    fullName: 'Priya Verma',
    email: 'priya.verma@university.edu',
    phone: '+91 9876543211',
    department: 'Information Technology',
    semester: 4,
    gpa: 9.2,
    status: 'Active',
    address: 'Indirapuram, Ghaziabad, UP',
  },
  {
    studentId: 'STU-2026-003',
    fullName: 'Rohan Mehta',
    email: 'rohan.mehta@university.edu',
    phone: '+91 9876543212',
    department: 'Electronics',
    semester: 8,
    gpa: 8.4,
    status: 'Graduated',
    address: 'Rohini, New Delhi',
  },
  {
    studentId: 'STU-2026-004',
    fullName: 'Ananya Iyer',
    email: 'ananya.iyer@university.edu',
    phone: '+91 9876543213',
    department: 'Computer Science',
    semester: 2,
    gpa: 9.5,
    status: 'Active',
    address: 'Koramangala, Bengaluru',
  },
  {
    studentId: 'STU-2026-005',
    fullName: 'Kabir Khan',
    email: 'kabir.khan@university.edu',
    phone: '+91 9876543214',
    department: 'Mechanical',
    semester: 5,
    gpa: 7.6,
    status: 'Inactive',
    address: 'Gomti Nagar, Lucknow',
  },
];

async function seed() {
  try {
    await connectDB();
    await Student.deleteMany({});
    const inserted = await Student.insertMany(SAMPLE_STUDENTS);
    console.log(`Seeded ${inserted.length} students successfully.`);
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
}

seed();

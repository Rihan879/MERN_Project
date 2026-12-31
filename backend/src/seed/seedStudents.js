require('dotenv').config();
const { connectDB } = require('../config/db');
const { Student } = require('../models/Student');
const { SAMPLE_STUDENTS } = require('./sampleStudents');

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

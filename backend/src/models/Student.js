const mongoose = require('mongoose');

const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Business Administration',
];

const STUDENT_STATUSES = ['Active', 'Inactive', 'Graduated', 'Suspended'];

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: [true, 'Student ID is required'],
      unique: true,
      trim: true,
      uppercase: true,
      match: [/^[A-Z0-9-]{3,20}$/, 'Student ID must be 3-20 alphanumeric/hyphen characters'],
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      match: [/^[0-9+\-\s()]{0,20}$/, 'Please provide a valid phone number'],
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: {
        values: DEPARTMENTS,
        message: '{VALUE} is not a supported department',
      },
    },
    semester: {
      type: Number,
      required: [true, 'Semester is required'],
      min: [1, 'Semester must be at least 1'],
      max: [12, 'Semester cannot exceed 12'],
    },
    gpa: {
      type: Number,
      default: 0,
      min: [0, 'GPA cannot be negative'],
      max: [10, 'GPA cannot exceed 10'],
    },
    status: {
      type: String,
      enum: {
        values: STUDENT_STATUSES,
        message: '{VALUE} is not a valid student status',
      },
      default: 'Active',
    },
    enrollmentDate: {
      type: Date,
      default: Date.now,
    },
    address: {
      type: String,
      trim: true,
      maxlength: [250, 'Address cannot exceed 250 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

studentSchema.index({ fullName: 'text', studentId: 'text', email: 'text' });
studentSchema.index({ department: 1, status: 1 });

const Student = mongoose.model('Student', studentSchema);

module.exports = {
  Student,
  DEPARTMENTS,
  STUDENT_STATUSES,
};

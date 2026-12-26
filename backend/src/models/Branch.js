const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    shortName: {
      type: String,
      required: true,
      trim: true,
    },
    hod: {
      type: String,
      default: 'Dr. A. K. Verma',
    },
    totalSeats: {
      type: Number,
      default: 180,
    },
    description: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

const Branch = mongoose.model('Branch', branchSchema);

module.exports = { Branch };

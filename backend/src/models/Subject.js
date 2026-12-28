const mongoose = require('mongoose');

const unitSchema = new mongoose.Schema(
  {
    unitNumber: { type: Number, required: true },
    title: { type: String, required: true },
    topics: { type: String, required: true },
    hours: { type: Number, default: 8 },
  },
  { _id: false }
);

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    authors: { type: String, required: true },
    edition: { type: String, default: '' },
    publisher: { type: String, default: '' },
    year: { type: String, default: '' },
    category: { type: String, enum: ['Prescribed', 'Reference'], default: 'Prescribed' },
  },
  { _id: false }
);

const subjectSchema = new mongoose.Schema(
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
      trim: true,
    },
    branch: {
      type: String,
      required: true,
      default: 'Computer Science',
    },
    semester: {
      type: Number,
      required: true,
      min: 1,
      max: 8,
    },
    credits: {
      type: Number,
      required: true,
      min: 1,
      max: 6,
    },
    ltp: {
      type: String,
      default: '3-0-0',
    },
    category: {
      type: String,
      default: 'Academic Curriculum Core',
    },
    objectives: [{ type: String }],
    units: [unitSchema],
    books: [bookSchema],
    webReferences: [{ type: String }],
    courseOutcomes: [
      {
        coNumber: { type: String, required: true },
        statement: { type: String, required: true },
        knowledgeLevel: { type: String, default: 'K3' },
      },
    ],
    evaluationPattern: {
      mt1: { type: Number, default: 15 },
      mt2: { type: Number, default: 15 },
      endTerm: { type: Number, default: 40 },
      cia: { type: Number, default: 30 },
      total: { type: Number, default: 100 },
    },
  },
  { timestamps: true }
);

const Subject = mongoose.model('Subject', subjectSchema);

module.exports = { Subject };

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { Student, DEPARTMENTS, STUDENT_STATUSES } = require('../src/models/Student');
const { buildStudentFilter, formatStudentsCsv } = require('../src/controllers/studentController');
const { errorHandler } = require('../src/middleware/errorHandler');

describe('Student Model Validation', () => {
  it('accepts a valid student document', () => {
    const doc = new Student({
      studentId: 'STU-2026-101',
      fullName: 'Neha Gupta',
      email: 'neha.gupta@university.edu',
      department: 'Computer Science',
      semester: 4,
      gpa: 8.7,
      status: 'Active',
    });

    const err = doc.validateSync();
    assert.equal(err, undefined);
  });

  it('rejects invalid department and out-of-range GPA', () => {
    const doc = new Student({
      studentId: 'STU-2026-102',
      fullName: 'Test User',
      email: 'test@university.edu',
      department: 'Astrophysics',
      semester: 3,
      gpa: 12,
    });

    const err = doc.validateSync();
    assert.ok(err);
    assert.ok(err.errors.department);
    assert.ok(err.errors.gpa);
  });

  it('exports expected departments and statuses', () => {
    assert.ok(DEPARTMENTS.includes('Computer Science'));
    assert.ok(STUDENT_STATUSES.includes('Active'));
  });
});

describe('buildStudentFilter', () => {
  it('builds regex and enum filters properly', () => {
    const filter = buildStudentFilter({
      search: 'Aarav',
      department: 'Computer Science',
      status: 'Active',
    });

    assert.equal(filter.department, 'Computer Science');
    assert.equal(filter.status, 'Active');
    assert.ok(Array.isArray(filter.$or));
    assert.equal(filter.$or.length, 3);
  });

  it('ignores All values for department and status', () => {
    const filter = buildStudentFilter({
      search: '',
      department: 'All',
      status: 'All',
    });

    assert.deepEqual(filter, {});
  });
});

describe('errorHandler middleware', () => {
  it('returns 409 for Mongo duplicate key errors', () => {
    let statusCode;
    let body;
    const res = {
      status(code) {
        statusCode = code;
        return this;
      },
      json(payload) {
        body = payload;
        return this;
      },
    };

    errorHandler({ code: 11000, keyValue: { email: 'dup@test.com' } }, {}, res, () => {});
    assert.equal(statusCode, 409);
    assert.match(body.message, /email/);
  });
});

describe('formatStudentsCsv', () => {
  it('formats student records with proper CSV quoting', () => {
    const csv = formatStudentsCsv([
      {
        studentId: 'STU-2026-001',
        fullName: 'Aarav "Ace" Sharma',
        email: 'aarav@university.edu',
        phone: '+91 9876543210',
        department: 'Computer Science',
        semester: 6,
        gpa: 8.9,
        status: 'Active',
      },
    ]);

    const lines = csv.split('\n');
    assert.equal(lines.length, 2);
    assert.match(lines[0], /^Student ID,Full Name,Email/);
    assert.match(lines[1], /"Aarav ""Ace"" Sharma"/);
  });
});

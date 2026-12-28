const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { Branch } = require('../src/models/Branch');
const { Subject } = require('../src/models/Subject');
const { ExamScore } = require('../src/models/ExamScore');

describe('Academic Models Validation', () => {
  it('validates a Branch document', () => {
    const branch = new Branch({
      code: 'CSE',
      name: 'Computer Science',
      shortName: 'B.Tech CSE',
    });
    assert.equal(branch.validateSync(), undefined);
  });

  it('validates a Subject with units and books', () => {
    const subject = new Subject({
      code: '25CS301',
      name: 'Object Oriented Programming Paradigm',
      branch: 'Computer Science',
      semester: 3,
      credits: 3,
      units: [
        { unitNumber: 1, title: 'Unit 1', topics: 'Classes and Objects', hours: 8 },
      ],
      books: [
        { title: 'C++ Primer', authors: 'Lippman', category: 'Reference' },
      ],
      courseOutcomes: [
        { coNumber: 'CO1', statement: 'Understand OOP principles', knowledgeLevel: 'K2' },
      ],
      evaluationPattern: { mt1: 15, mt2: 15, endTerm: 40, cia: 30, total: 100 },
    });
    assert.equal(subject.validateSync(), undefined);
    assert.equal(subject.evaluationPattern.total, 100);
  });

  it('rejects ExamScore with marksPercent over 100', () => {
    const score = new ExamScore({
      studentId: 'STU-2026-001',
      studentName: 'Aarav Sharma',
      examName: 'Mid Term - I',
      subjectCode: '25CS301',
      subjectName: 'OOP',
      marksPercent: 120,
      grade: 'A+',
      cgpa: 9.5,
      status: 'Pass',
    });
    const err = score.validateSync();
    assert.ok(err);
    assert.ok(err.errors.marksPercent);
  });
});

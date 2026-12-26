const { Branch } = require('../models/Branch');
const { Subject } = require('../models/Subject');
const { ExamScore } = require('../models/ExamScore');
const { Student } = require('../models/Student');

async function getBranches(_req, res, next) {
  try {
    const [branches, studentCounts, subjectCounts] = await Promise.all([
      Branch.find({}).sort({ code: 1 }).lean(),
      Student.aggregate([{ $group: { _id: '$department', count: { $sum: 1 } } }]),
      Subject.aggregate([{ $group: { _id: '$branch', count: { $sum: 1 } } }]),
    ]);

    const studentMap = Object.fromEntries(studentCounts.map((s) => [s._id, s.count]));
    const subjectMap = Object.fromEntries(subjectCounts.map((s) => [s._id, s.count]));

    const data = branches.map((b) => ({
      ...b,
      studentCount: studentMap[b.name] || 0,
      subjectCount: subjectMap[b.name] || 0,
    }));

    res.json({ data });
  } catch (error) {
    next(error);
  }
}

async function createBranch(req, res, next) {
  try {
    const branch = await Branch.create(req.body);
    res.status(201).json({ data: branch, message: 'Branch created' });
  } catch (error) {
    next(error);
  }
}

async function getSubjects(req, res, next) {
  try {
    const filter = {};
    if (req.query.branch && req.query.branch !== 'All') {
      filter.branch = req.query.branch;
    }
    if (req.query.semester && req.query.semester !== 'All') {
      filter.semester = Number(req.query.semester);
    }
    if (req.query.search && req.query.search.trim()) {
      const regex = new RegExp(req.query.search.trim(), 'i');
      filter.$or = [{ name: regex }, { code: regex }];
    }

    const subjects = await Subject.find(filter).sort({ semester: 1, code: 1 }).lean();
    res.json({ data: subjects });
  } catch (error) {
    next(error);
  }
}

async function createSubject(req, res, next) {
  try {
    const subject = await Subject.create(req.body);
    res.status(201).json({ data: subject, message: 'Subject created' });
  } catch (error) {
    next(error);
  }
}

async function getExamScores(req, res, next) {
  try {
    const filter = {};
    if (req.query.examName && req.query.examName !== 'All') {
      filter.examName = req.query.examName;
    }
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.search && req.query.search.trim()) {
      const regex = new RegExp(req.query.search.trim(), 'i');
      filter.$or = [
        { studentId: regex },
        { studentName: regex },
        { subjectName: regex },
        { subjectCode: regex },
      ];
    }

    const scores = await ExamScore.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ data: scores });
  } catch (error) {
    next(error);
  }
}

async function createExamScore(req, res, next) {
  try {
    const score = await ExamScore.create(req.body);
    res.status(201).json({ data: score, message: 'Exam score added' });
  } catch (error) {
    next(error);
  }
}

async function deleteExamScore(req, res, next) {
  try {
    const score = await ExamScore.findByIdAndDelete(req.params.id);
    if (!score) {
      return res.status(404).json({ message: 'Exam score not found' });
    }
    res.json({ message: 'Exam score deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getBranches,
  createBranch,
  getSubjects,
  createSubject,
  getExamScores,
  createExamScore,
  deleteExamScore,
};

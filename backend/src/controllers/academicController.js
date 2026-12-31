const { Branch } = require('../models/Branch');
const { Subject } = require('../models/Subject');
const { ExamScore } = require('../models/ExamScore');
const { Student } = require('../models/Student');
const { Attendance } = require('../models/Attendance');
const { Notice } = require('../models/Notice');
const { BRANCHES, SUBJECTS, EXAM_SCORES, ATTENDANCE_RECORDS, NOTICES } = require('../seed/seedAcademics');
const { SAMPLE_STUDENTS } = require('../seed/sampleStudents');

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

async function seedDemoData(_req, res, next) {
  try {
    const results = { branches: 0, subjects: 0, scores: 0, students: 0 };

    if ((await Branch.countDocuments()) === 0) {
      await Branch.insertMany(BRANCHES);
      results.branches = BRANCHES.length;
    }
    if ((await Subject.countDocuments()) === 0) {
      await Subject.insertMany(SUBJECTS);
      results.subjects = SUBJECTS.length;
    }
    if ((await ExamScore.countDocuments()) === 0) {
      await ExamScore.insertMany(EXAM_SCORES);
      results.scores = EXAM_SCORES.length;
    }
    if ((await Attendance.countDocuments()) === 0) {
      await Attendance.insertMany(ATTENDANCE_RECORDS);
      results.attendance = ATTENDANCE_RECORDS.length;
    }
    if ((await Notice.countDocuments()) === 0) {
      await Notice.insertMany(NOTICES);
      results.notices = NOTICES.length;
    }
    if ((await Student.countDocuments()) === 0) {
      await Student.insertMany(SAMPLE_STUDENTS);
      results.students = SAMPLE_STUDENTS.length;
    }

    res.json({ message: 'Demo data check complete', inserted: results });
  } catch (error) {
    next(error);
  }
}

async function getAttendance(_req, res, next) {
  try {
    const records = await Attendance.find({}).sort({ studentId: 1 }).lean();
    res.json({ data: records });
  } catch (error) {
    next(error);
  }
}

async function createAttendance(req, res, next) {
  try {
    const record = await Attendance.create(req.body);
    res.status(201).json({ data: record, message: 'Attendance saved' });
  } catch (error) {
    next(error);
  }
}

async function getNotices(_req, res, next) {
  try {
    const notices = await Notice.find({}).sort({ createdAt: -1 }).lean();
    res.json({ data: notices });
  } catch (error) {
    next(error);
  }
}

async function createNotice(req, res, next) {
  try {
    const notice = await Notice.create(req.body);
    res.status(201).json({ data: notice, message: 'Notice posted' });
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
  getAttendance,
  createAttendance,
  getNotices,
  createNotice,
  seedDemoData,
};

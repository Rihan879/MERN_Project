const { Branch } = require('../models/Branch');
const { Subject } = require('../models/Subject');
const { ExamScore } = require('../models/ExamScore');
const { Student } = require('../models/Student');
const { Attendance } = require('../models/Attendance');
const { Notice } = require('../models/Notice');
const { BRANCHES, SUBJECTS, EXAM_SCORES, ATTENDANCE_RECORDS, NOTICES } = require('../seed/seedAcademics');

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
    if ((await Student.countDocuments()) === 0) {
      const demoStudents = [
        { studentId: 'STU-2026-001', fullName: 'Aarav Sharma', email: 'aarav.sharma@university.edu', phone: '+91 9876543210', department: 'Computer Science', semester: 6, gpa: 8.9, status: 'Active', address: 'Sector 18, Noida, UP' },
        { studentId: 'STU-2026-002', fullName: 'Priya Verma', email: 'priya.verma@university.edu', phone: '+91 9876543211', department: 'Information Technology', semester: 4, gpa: 9.2, status: 'Active', address: 'Indirapuram, Ghaziabad, UP' },
        { studentId: 'STU-2026-003', fullName: 'Rohan Mehta', email: 'rohan.mehta@university.edu', phone: '+91 9876543212', department: 'Electronics', semester: 8, gpa: 8.4, status: 'Graduated', address: 'Rohini, New Delhi' },
        { studentId: 'STU-2026-004', fullName: 'Ananya Iyer', email: 'ananya.iyer@university.edu', phone: '+91 9876543213', department: 'Computer Science', semester: 2, gpa: 9.5, status: 'Active', address: 'Koramangala, Bengaluru' },
        { studentId: 'STU-2026-005', fullName: 'Kabir Khan', email: 'kabir.khan@university.edu', phone: '+91 9876543214', department: 'Mechanical', semester: 5, gpa: 7.6, status: 'Inactive', address: 'Gomti Nagar, Lucknow' },
      ];
      await Student.insertMany(demoStudents);
      results.students = demoStudents.length;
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

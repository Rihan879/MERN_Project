const { Student, DEPARTMENTS, STUDENT_STATUSES } = require('../models/Student');

/**
 * Build a MongoDB filter object from query parameters.
 */
function buildStudentFilter({ search, department, status }) {
  const filter = {};

  if (department && department !== 'All') {
    filter.department = department;
  }

  if (status && status !== 'All') {
    filter.status = status;
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ fullName: regex }, { studentId: regex }, { email: regex }];
  }

  return filter;
}

/**
 * GET /api/students
 */
async function getStudents(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const sortBy = ['createdAt', 'fullName', 'gpa', 'semester', 'studentId'].includes(req.query.sortBy)
      ? req.query.sortBy
      : 'createdAt';
    const order = req.query.order === 'asc' ? 1 : -1;

    const filter = buildStudentFilter(req.query);
    const skip = (page - 1) * limit;

    const [students, total] = await Promise.all([
      Student.find(filter)
        .sort({ [sortBy]: order })
        .skip(skip)
        .limit(limit)
        .lean(),
      Student.countDocuments(filter),
    ]);

    res.json({
      data: students,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      meta: {
        departments: DEPARTMENTS,
        statuses: STUDENT_STATUSES,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/students/stats
 */
async function getStudentStats(_req, res, next) {
  try {
    const [summary] = await Student.aggregate([
      {
        $group: {
          _id: null,
          totalStudents: { $sum: 1 },
          activeStudents: {
            $sum: { $cond: [{ $eq: ['$status', 'Active'] }, 1, 0] },
          },
          graduatedStudents: {
            $sum: { $cond: [{ $eq: ['$status', 'Graduated'] }, 1, 0] },
          },
          averageGpa: { $avg: '$gpa' },
        },
      },
    ]);

    const byDepartment = await Student.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({
      totalStudents: summary?.totalStudents || 0,
      activeStudents: summary?.activeStudents || 0,
      graduatedStudents: summary?.graduatedStudents || 0,
      averageGpa: summary?.averageGpa ? Number(summary.averageGpa.toFixed(2)) : 0,
      byDepartment,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/students/:id
 */
async function getStudentById(req, res, next) {
  try {
    const student = await Student.findById(req.params.id).lean();
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ data: student });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/students
 */
async function createStudent(req, res, next) {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({
      message: 'Student created successfully',
      data: student,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/students/:id
 */
async function updateStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({
      message: 'Student updated successfully',
      data: student,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/students/:id
 */
async function deleteStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({
      message: 'Student deleted successfully',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  buildStudentFilter,
  getStudents,
  getStudentStats,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};

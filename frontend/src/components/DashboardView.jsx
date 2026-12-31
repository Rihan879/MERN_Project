import { useState } from 'react';
import { Plus, Search, Trash2, Trophy } from 'lucide-react';
import StatsCards from './StatsCards';
import NoticeBoard from './NoticeBoard';

const INITIAL_SCORE = {
  studentId: 'STU-2026-001',
  studentName: 'Aarav Sharma',
  examName: 'Mid Term - I',
  subjectCode: '25CS301',
  subjectName: 'Object Oriented Programming Paradigm',
  marksPercent: 85,
  grade: 'A',
  cgpa: 8.5,
  status: 'Pass',
};

export default function DashboardView({
  stats,
  students,
  scores,
  subjects,
  attendance = [],
  notices = [],
  onAddScore,
  onDeleteScore,
  onNavigate,
}) {
  const [scoreSearch, setScoreSearch] = useState('');
  const [examFilter, setExamFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(INITIAL_SCORE);

  const featuredStudent = students[0];

  const filteredScores = scores.filter((row) => {
    const matchesExam = examFilter === 'All' || row.examName === examFilter;
    const q = scoreSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.studentId.toLowerCase().includes(q) ||
      row.studentName.toLowerCase().includes(q) ||
      row.subjectName.toLowerCase().includes(q) ||
      row.subjectCode.toLowerCase().includes(q);
    return matchesExam && matchesQuery;
  });

  const passCount = scores.filter((s) => s.status === 'Pass').length;
  const passRate = scores.length ? Math.round((passCount / scores.length) * 100) : 0;

  const avgAttendance = attendance.length
    ? Math.round(
        attendance.reduce((sum, a) => sum + (a.attendedClasses / a.totalClasses) * 100, 0) /
          attendance.length
      )
    : 0;

  async function handleSubmit(e) {
    e.preventDefault();
    await onAddScore({
      ...form,
      marksPercent: Number(form.marksPercent),
      cgpa: Number(form.cgpa),
      status: Number(form.marksPercent) >= 40 ? 'Pass' : 'Fail',
    });
    setShowModal(false);
    setForm(INITIAL_SCORE);
  }

  return (
    <div>
      <StatsCards stats={stats} />

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <h3>Featured Student Profile</h3>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('students')}
            >
              View All Students
            </button>
          </div>
          <div className="panel-body">
            {featuredStudent ? (
              <div className="profile-highlight">
                <div className="profile-avatar">
                  {featuredStudent.fullName
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div>
                  <h3>{featuredStudent.fullName}</h3>
                  <p style={{ opacity: 0.9, fontSize: '0.85rem' }}>
                    {featuredStudent.studentId} • {featuredStudent.department} (Sem{' '}
                    {featuredStudent.semester})
                  </p>
                  <p style={{ opacity: 0.85, fontSize: '0.82rem', marginTop: '0.25rem' }}>
                    GPA: {Number(featuredStudent.gpa ?? 0).toFixed(2)} • Status:{' '}
                    {featuredStudent.status}
                  </p>
                </div>
              </div>
            ) : (
              <p className="student-sub">No student records available yet.</p>
            )}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Exam Pass Rate &amp; Curriculum</h3>
            <Trophy size={18} color="#10b981" />
          </div>
          <div className="panel-body" style={{ display: 'grid', gap: '0.9rem' }}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.84rem',
                  marginBottom: '0.35rem',
                }}
              >
                <span>Exam Pass Rate ({passCount}/{scores.length})</span>
                <strong>{passRate}%</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${passRate}%` }} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
              <span>Average Class Attendance</span>
              <strong>{avgAttendance}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
              <span>Active B.Tech Subjects</span>
              <strong>{subjects.length} Courses</strong>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('syllabus')}
            >
              Open Subject Syllabus &amp; PDF Export
            </button>
          </div>
        </div>
      </div>

      <section className="panel">
        <div className="panel-header">
          <h3>Student Exam Scoreboard</h3>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            <Plus size={15} />
            Add Exam Score
          </button>
        </div>

        <div className="filter-bar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="search"
              className="input"
              placeholder="Search scoreboard by student ID, name, or subject..."
              value={scoreSearch}
              onChange={(e) => setScoreSearch(e.target.value)}
            />
          </div>
          <div className="filter-controls">
            <select
              className="select"
              value={examFilter}
              onChange={(e) => setExamFilter(e.target.value)}
            >
              <option value="All">All Exams</option>
              <option value="Mid Term - I">Mid Term - I</option>
              <option value="Mid Term - II">Mid Term - II</option>
              <option value="End Term">End Term</option>
              <option value="CIA">CIA</option>
            </select>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Exam Name</th>
                <th>Subject</th>
                <th>Grade</th>
                <th>Marks %</th>
                <th>CGPA</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredScores.map((row) => (
                <tr key={row._id}>
                  <td>
                    <strong>{row.studentId}</strong>
                  </td>
                  <td>{row.studentName}</td>
                  <td>{row.examName}</td>
                  <td>
                    <div>{row.subjectName}</div>
                    <div className="student-sub">{row.subjectCode}</div>
                  </td>
                  <td>{row.grade}</td>
                  <td>{row.marksPercent}%</td>
                  <td>{Number(row.cgpa).toFixed(1)}</td>
                  <td>
                    <span className={`pill pill-${row.status}`}>{row.status}</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-icon danger"
                      title="Delete score"
                      onClick={() => onDeleteScore(row._id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {!filteredScores.length && (
                <tr>
                  <td colSpan={9} className="empty-state">
                    No exam scores match your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <NoticeBoard notices={notices} />

      {showModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal-header">
              <h3>Add Student Exam Score</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="scoreStudentId">Student ID</label>
                    <input
                      id="scoreStudentId"
                      className="input"
                      value={form.studentId}
                      onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="scoreStudentName">Student Name</label>
                    <input
                      id="scoreStudentName"
                      className="input"
                      value={form.studentName}
                      onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="scoreExam">Exam Name</label>
                    <select
                      id="scoreExam"
                      className="select"
                      value={form.examName}
                      onChange={(e) => setForm({ ...form, examName: e.target.value })}
                    >
                      <option value="Mid Term - I">Mid Term - I</option>
                      <option value="Mid Term - II">Mid Term - II</option>
                      <option value="End Term">End Term</option>
                      <option value="CIA">CIA</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="scoreSubjectCode">Subject Code</label>
                    <input
                      id="scoreSubjectCode"
                      className="input"
                      value={form.subjectCode}
                      onChange={(e) => setForm({ ...form, subjectCode: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group full">
                    <label htmlFor="scoreSubjectName">Subject Name</label>
                    <input
                      id="scoreSubjectName"
                      className="input"
                      value={form.subjectName}
                      onChange={(e) => setForm({ ...form, subjectName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="scoreMarks">Marks %</label>
                    <input
                      id="scoreMarks"
                      type="number"
                      min={0}
                      max={100}
                      className="input"
                      value={form.marksPercent}
                      onChange={(e) => setForm({ ...form, marksPercent: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="scoreGrade">Grade</label>
                    <input
                      id="scoreGrade"
                      className="input"
                      value={form.grade}
                      onChange={(e) => setForm({ ...form, grade: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="scoreCgpa">CGPA</label>
                    <input
                      id="scoreCgpa"
                      type="number"
                      step="0.1"
                      min={0}
                      max={10}
                      className="input"
                      value={form.cgpa}
                      onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Score
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import { X, Mail, Phone, MapPin, Award } from 'lucide-react';

export default function StudentDetailDrawer({ student, scores = [], onClose }) {
  if (!student) return null;

  const studentScores = scores.filter(
    (s) => s.studentId?.toUpperCase() === student.studentId?.toUpperCase()
  );

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: 520 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h3>{student.fullName}</h3>
            <span className="student-sub">{student.studentId}</span>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className={`pill pill-${student.status}`}>{student.status}</span>
            <span className="pill pill-Graduated">{student.department}</span>
            <span className="pill pill-Inactive">Semester {student.semester}</span>
            <span className="pill pill-Active">GPA {Number(student.gpa ?? 0).toFixed(2)}</span>
          </div>

          <div className="unit-card" style={{ marginBottom: 0, display: 'grid', gap: '0.45rem', fontSize: '0.86rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={15} color="#10b981" /> {student.email}
            </div>
            {student.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} color="#10b981" /> {student.phone}
              </div>
            )}
            {student.address && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={15} color="#10b981" /> {student.address}
              </div>
            )}
          </div>

          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.5rem' }}>
              <Award size={16} color="#10b981" /> Exam Scoreboard History ({studentScores.length})
            </h4>
            {studentScores.length ? (
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {studentScores.map((sc) => (
                  <div
                    key={sc._id}
                    className="unit-card"
                    style={{
                      marginBottom: 0,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <strong>{sc.subjectName}</strong>
                      <div className="student-sub">
                        {sc.examName} • {sc.subjectCode}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <strong>{sc.marksPercent}% ({sc.grade})</strong>
                      <div>
                        <span className={`pill pill-${sc.status}`}>{sc.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="student-sub">No exam scoreboard entries recorded for this student.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

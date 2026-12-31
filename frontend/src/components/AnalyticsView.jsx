export default function AnalyticsView({ stats, scores, branches }) {
  const totalStudents = stats?.totalStudents || 1;
  const byDept = stats?.byDepartment || [];

  const avgScore = scores.length
    ? (scores.reduce((acc, s) => acc + Number(s.marksPercent || 0), 0) / scores.length).toFixed(1)
    : '0.0';

  const passCount = scores.filter((s) => s.status === 'Pass').length;
  const passPercent = scores.length ? Math.round((passCount / scores.length) * 100) : 0;

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div className="stats-grid">
        <div className="stat-card">
          <div>
            <div className="stat-label">Total Branches</div>
            <div className="stat-value">{branches.length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div>
            <div className="stat-label">Exam Records</div>
            <div className="stat-value">{scores.length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div>
            <div className="stat-label">Average Exam Score</div>
            <div className="stat-value">{avgScore}%</div>
          </div>
        </div>
        <div className="stat-card">
          <div>
            <div className="stat-label">Passed Exams</div>
            <div className="stat-value">
              {passCount}/{scores.length} ({passPercent}%)
            </div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h3>Student Distribution by Branch</h3>
        </div>
        <div className="panel-body" style={{ display: 'grid', gap: '0.9rem' }}>
          {byDept.map((item) => {
            const pct = Math.round((item.count / totalStudents) * 100);
            return (
              <div key={item._id}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.86rem',
                    marginBottom: '0.3rem',
                  }}
                >
                  <span>{item._id}</span>
                  <strong>
                    {item.count} students ({pct}%)
                  </strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
          {!byDept.length && <p className="student-sub">No student distribution data yet.</p>}
        </div>
      </div>
    </div>
  );
}

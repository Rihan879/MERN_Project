import { Download, BookMarked, ExternalLink, Printer } from 'lucide-react';
import { downloadSyllabusPdf } from '../utils/syllabusPdf';

export default function SyllabusView({ subjects, selectedSubject, onSelectSubject }) {
  const current = selectedSubject || subjects[0];

  if (!current) {
    return (
      <div className="panel panel-body empty-state">
        No syllabus data available. Seed academic subjects first.
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div className="panel">
        <div className="panel-header" style={{ flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
            <select
              className="select"
              style={{ maxWidth: 420 }}
              value={current._id}
              onChange={(e) => {
                const found = subjects.find((s) => s._id === e.target.value);
                if (found) onSelectSubject(found);
              }}
              aria-label="Select subject syllabus"
            >
              {subjects.map((sub) => (
                <option key={sub._id} value={sub._id}>
                  {sub.code} — {sub.name} (Sem {sub.semester})
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => window.print()}
            >
              <Printer size={16} />
              Print
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => downloadSyllabusPdf(current)}
            >
              <Download size={16} />
              Download PDF
            </button>
          </div>
        </div>

        <div className="panel-body">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>
            {current.code}: {current.name}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            <span className="pill pill-Active">Credits: {current.credits}</span>
            <span className="pill pill-Graduated">L-T-P: {current.ltp}</span>
            <span className="pill pill-Inactive">Semester {current.semester}</span>
            <span className="student-sub" style={{ alignSelf: 'center' }}>
              {current.branch} • {current.category}
            </span>
          </div>

          <h4 style={{ marginBottom: '0.45rem' }}>Course Objectives</h4>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            {current.objectives?.map((obj, idx) => (
              <li key={idx} style={{ marginBottom: '0.25rem' }}>
                {obj}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h3>Unit-wise Syllabus (Units 1–5)</h3>
        </div>
        <div className="panel-body">
          {current.units?.map((unit) => (
            <div key={unit.unitNumber} className="unit-card">
              <div className="unit-card-head">
                <strong>{unit.title}</strong>
                <span className="pill pill-Graduated">{unit.hours} Hours</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{unit.topics}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <h3>Recommended Books</h3>
            <BookMarked size={17} color="#10b981" />
          </div>
          <div className="panel-body" style={{ display: 'grid', gap: '0.65rem' }}>
            {current.books?.map((book, idx) => (
              <div key={idx} className="unit-card" style={{ marginBottom: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <strong>{book.title}</strong>
                  <span className="pill pill-Active">{book.category}</span>
                </div>
                <div className="student-sub">
                  {book.authors} • {book.edition} • {book.publisher} ({book.year})
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Web References</h3>
            <ExternalLink size={17} color="#6366f1" />
          </div>
          <div className="panel-body" style={{ display: 'grid', gap: '0.5rem' }}>
            {current.webReferences?.map((url, idx) => (
              <a
                key={idx}
                href={url}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--primary)', fontSize: '0.86rem', wordBreak: 'break-all' }}
              >
                {url}
              </a>
            ))}
          </div>
        </div>
      </div>

      {(current.courseOutcomes?.length > 0 || current.evaluationPattern) && (
        <div className="dashboard-grid">
          {current.courseOutcomes?.length > 0 && (
            <div className="panel">
              <div className="panel-header">
                <h3>Course Outcomes (COs)</h3>
              </div>
              <div className="panel-body" style={{ display: 'grid', gap: '0.55rem' }}>
                {current.courseOutcomes.map((co) => (
                  <div
                    key={co.coNumber}
                    className="unit-card"
                    style={{ marginBottom: 0, display: 'flex', justifyContent: 'space-between', gap: '0.6rem' }}
                  >
                    <div style={{ fontSize: '0.84rem' }}>
                      <strong>{co.coNumber}:</strong> {co.statement}
                    </div>
                    <span className="pill pill-Graduated" style={{ alignSelf: 'center' }}>
                      {co.knowledgeLevel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {current.evaluationPattern && (
            <div className="panel">
              <div className="panel-header">
                <h3>Evaluation Pattern</h3>
                <span className="pill pill-Active">Total: {current.evaluationPattern.total}</span>
              </div>
              <div className="panel-body" style={{ display: 'grid', gap: '0.6rem', fontSize: '0.86rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Mid Term – I (MT1)</span>
                  <strong>{current.evaluationPattern.mt1} Marks</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Mid Term – II (MT2)</span>
                  <strong>{current.evaluationPattern.mt2} Marks</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>End Term Examination</span>
                  <strong>{current.evaluationPattern.endTerm} Marks</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Internal Assessment (CIA)</span>
                  <strong>{current.evaluationPattern.cia} Marks</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

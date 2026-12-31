import { useState } from 'react';
import { GitBranch, Users, BookOpen, Search } from 'lucide-react';

export default function BranchesView({ branches, onSelectBranch }) {
  const [query, setQuery] = useState('');
  const filtered = branches.filter((b) => {
    const q = query.trim().toLowerCase();
    return !q || b.name.toLowerCase().includes(q) || b.code.toLowerCase().includes(q);
  });

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div className="panel">
        <div className="filter-bar" style={{ borderBottom: 'none' }}>
          <div className="search-box">
            <Search size={16} />
            <input
              type="search"
              className="input"
              placeholder="Filter branches by name or code..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <span className="pill pill-Active">{filtered.length} Branches</span>
        </div>
      </div>
      <div className="card-grid">
        {filtered.map((branch) => (
          <article key={branch._id} className="panel">
            <div className="panel-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div className="stat-badge" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
                  <GitBranch size={18} />
                </div>
                <div>
                  <h3>{branch.name}</h3>
                  <span className="student-sub">
                    {branch.shortName} ({branch.code})
                  </span>
                </div>
              </div>
              <span className="pill pill-Active">{branch.totalSeats} Seats</span>
            </div>

            <div className="panel-body" style={{ display: 'grid', gap: '0.75rem' }}>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {branch.description || 'Engineering & Academic Department'}
              </p>

              <div style={{ fontSize: '0.82rem' }}>
                <strong>HOD:</strong> {branch.hod}
              </div>

              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Users size={14} /> {branch.studentCount} Students
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <BookOpen size={14} /> {branch.subjectCount} Subjects
                </span>
              </div>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onSelectBranch(branch.name)}
              >
                View Branch Subjects
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

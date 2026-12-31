import { Bell } from 'lucide-react';

export default function NoticeBoard({ notices = [] }) {
  return (
    <div className="panel" style={{ marginTop: '1.25rem' }}>
      <div className="panel-header">
        <h3>Notice Board</h3>
        <Bell size={16} color="#10b981" />
      </div>
      <div className="panel-body" style={{ display: 'grid', gap: '0.65rem' }}>
        {notices.map((n) => (
          <div key={n._id} className="unit-card" style={{ marginBottom: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
              <strong>{n.title}</strong>
              <span className="pill pill-Graduated">{n.category}</span>
            </div>
            <p className="student-sub" style={{ marginTop: '0.25rem' }}>
              {n.message} — <em>{n.author}</em>
            </p>
          </div>
        ))}
        {!notices.length && <p className="student-sub">No notices posted yet.</p>}
      </div>
    </div>
  );
}

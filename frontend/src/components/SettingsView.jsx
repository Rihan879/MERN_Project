import { Moon, Sun, Server } from 'lucide-react';

export default function SettingsView({ theme, onToggleTheme, health }) {
  return (
    <div className="dashboard-grid">
      <div className="panel">
        <div className="panel-header">
          <h3>Appearance</h3>
        </div>
        <div className="panel-body" style={{ display: 'grid', gap: '0.85rem' }}>
          <p className="student-sub">
            Switch between the EduDash dark theme and light mode.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: 'fit-content' }}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h3>System &amp; Academic Info</h3>
          <Server size={17} color="#10b981" />
        </div>
        <div className="panel-body" style={{ display: 'grid', gap: '0.55rem', fontSize: '0.86rem' }}>
          <div>
            <strong>Institution:</strong> ABES Engineering College, Ghaziabad
          </div>
          <div>
            <strong>Program:</strong> B.Tech 2nd Year (CSE) — Academic Year 2026–27
          </div>
          <div>
            <strong>API Status:</strong>{' '}
            <span className="pill pill-Active">{health?.status || 'ok'}</span>
          </div>
          <div className="student-sub">
            Service: {health?.service || 'sms-backend'}
          </div>
        </div>
      </div>
    </div>
  );
}

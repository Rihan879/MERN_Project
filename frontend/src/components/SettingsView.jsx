import { Moon, Sun, Server, Database } from 'lucide-react';
import { useState } from 'react';

export default function SettingsView({ theme, onToggleTheme, health, onSeedDemo }) {
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState('');

  async function handleSeed() {
    if (!onSeedDemo) return;
    setSeeding(true);
    setSeedMessage('');
    try {
      const res = await onSeedDemo();
      const total =
        (res?.inserted?.branches || 0) +
        (res?.inserted?.subjects || 0) +
        (res?.inserted?.scores || 0) +
        (res?.inserted?.students || 0);
      setSeedMessage(
        total > 0
          ? `Loaded ${res.inserted.students} students, ${res.inserted.branches} branches, ${res.inserted.subjects} subjects, ${res.inserted.scores} scores.`
          : 'Database already has data — no duplicate records added.'
      );
    } catch {
      setSeedMessage('Failed to load demo data.');
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div className="dashboard-grid">
      <div className="panel">
        <div className="panel-header">
          <h3>Appearance &amp; Demo Data</h3>
        </div>
        <div className="panel-body" style={{ display: 'grid', gap: '0.85rem' }}>
          <p className="student-sub">
            Switch between the EduDash dark theme and light mode, or populate empty databases with ABES CSE demo data.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
            </button>

            {onSeedDemo && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSeed}
                disabled={seeding}
              >
                <Database size={16} />
                {seeding ? 'Loading...' : 'Load ABES Demo Data'}
              </button>
            )}
          </div>
          {seedMessage && <p className="student-sub">{seedMessage}</p>}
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

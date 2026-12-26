import {
  LayoutDashboard,
  Users,
  GitBranch,
  BookOpen,
  FileText,
  BarChart3,
  Settings,
  GraduationCap,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'branches', label: 'Branches', icon: GitBranch },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'syllabus', label: 'Syllabus', icon: FileText },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, onSelectTab }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <GraduationCap size={20} />
        </div>
        <div>
          <h1>Student MS</h1>
          <p>ABES CSE • 2026-27</p>
        </div>
      </div>

      <nav className="nav-list" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onSelectTab(item.id)}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <strong>Academic Year 2026–27</strong>
        <div>B.Tech 2nd Year (Sem III &amp; IV)</div>
      </div>
    </aside>
  );
}

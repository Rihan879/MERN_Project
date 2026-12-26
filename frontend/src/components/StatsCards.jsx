import { Users, UserCheck, Award, BookOpen } from 'lucide-react';

export default function StatsCards({ stats }) {
  const cards = [
    {
      label: 'Total Students',
      value: stats?.totalStudents ?? 0,
      icon: Users,
      bg: '#eff6ff',
      color: '#2563eb',
    },
    {
      label: 'Active Enrolled',
      value: stats?.activeStudents ?? 0,
      icon: UserCheck,
      bg: '#dcfce7',
      color: '#16a34a',
    },
    {
      label: 'Graduated',
      value: stats?.graduatedStudents ?? 0,
      icon: BookOpen,
      bg: '#fef3c7',
      color: '#d97706',
    },
    {
      label: 'Average GPA',
      value: stats?.averageGpa ? stats.averageGpa.toFixed(2) : '0.00',
      icon: Award,
      bg: '#f3e8ff',
      color: '#7c3aed',
    },
  ];

  return (
    <section className="stats-grid" aria-label="Student statistics">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article key={card.label} className="stat-card">
            <div>
              <div className="stat-label">{card.label}</div>
              <div className="stat-value">{card.value}</div>
            </div>
            <div
              className="stat-badge"
              style={{ backgroundColor: card.bg, color: card.color }}
            >
              <Icon size={20} />
            </div>
          </article>
        );
      })}
    </section>
  );
}

import { useState } from 'react';
import { BookOpen, FileText, Search } from 'lucide-react';

export default function SubjectsView({ subjects, initialBranch = 'All', onOpenSyllabus }) {
  const [search, setSearch] = useState('');
  const [semester, setSemester] = useState('All');
  const [branch, setBranch] = useState(initialBranch);

  const filtered = subjects.filter((sub) => {
    const matchesBranch = branch === 'All' || sub.branch === branch;
    const matchesSem = semester === 'All' || String(sub.semester) === semester;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q || sub.name.toLowerCase().includes(q) || sub.code.toLowerCase().includes(q);
    return matchesBranch && matchesSem && matchesQuery;
  });

  return (
    <section className="panel">
      <div className="panel-header">
        <h3>Subjects Catalog (ABES CSE 2026–27)</h3>
        <span className="pill pill-Active">{filtered.length} Subjects</span>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="search"
            className="input"
            placeholder="Search by subject code or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-controls">
          <select
            className="select"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          >
            <option value="All">All Branches</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
          </select>
          <select
            className="select"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >
            <option value="All">All Semesters</option>
            <option value="3">Semester III</option>
            <option value="4">Semester IV</option>
          </select>
          {(search || branch !== 'All' || semester !== 'All') && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSearch('');
                setBranch('All');
                setSemester('All');
              }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Subject Name</th>
              <th>Semester</th>
              <th>L-T-P</th>
              <th>Credits</th>
              <th>Category</th>
              <th>Syllabus</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((sub) => (
              <tr key={sub._id}>
                <td>
                  <strong>{sub.code}</strong>
                </td>
                <td>
                  <div className="student-name" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <BookOpen size={14} color="#10b981" />
                    {sub.name}
                  </div>
                  <div className="student-sub">{sub.branch}</div>
                </td>
                <td>Sem {sub.semester}</td>
                <td>{sub.ltp}</td>
                <td>{sub.credits}</td>
                <td>{sub.category}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onOpenSyllabus(sub)}
                  >
                    <FileText size={14} />
                    View Syllabus
                  </button>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan={7} className="empty-state">
                  No subjects match the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

import { Download, Search } from 'lucide-react';
import { DEPARTMENTS, STUDENT_STATUSES } from '../services/studentApi';

export default function FilterBar({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  onExportCsv,
}) {
  return (
    <div className="filter-bar">
      <div className="search-box">
        <Search size={16} />
        <input
          type="search"
          className="input"
          placeholder="Search by name, ID, or email..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-controls">
        <select
          className="select"
          value={department}
          onChange={(e) => onDepartmentChange(e.target.value)}
          aria-label="Filter by department"
        >
          <option value="All">All Departments</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          className="select"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          {STUDENT_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        {onSortByChange && (
          <select
            className="select"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            aria-label="Sort students"
          >
            <option value="createdAt">Newest First</option>
            <option value="fullName">Name (A-Z)</option>
            <option value="gpa">Highest GPA</option>
            <option value="semester">Semester</option>
            <option value="studentId">Student ID</option>
          </select>
        )}

        {onExportCsv && (
          <button type="button" className="btn btn-secondary" onClick={onExportCsv}>
            <Download size={15} />
            Export CSV
          </button>
        )}
      </div>
    </div>
  );
}

import { Eye, Pencil, Trash2 } from 'lucide-react';

export default function StudentTable({
  students,
  loading,
  pagination,
  onPageChange,
  onView,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return <div className="empty-state">Loading student records...</div>;
  }

  if (!students.length) {
    return (
      <div className="empty-state">
        No students match the current filters. Try adding a new student or clearing your search.
      </div>
    );
  }

  return (
    <>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name &amp; Email</th>
              <th>Department</th>
              <th>Semester</th>
              <th>GPA</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>
                  <strong>{student.studentId}</strong>
                </td>
                <td>
                  <div className="student-name">{student.fullName}</div>
                  <div className="student-sub">{student.email}</div>
                </td>
                <td>{student.department}</td>
                <td>Sem {student.semester}</td>
                <td>{Number(student.gpa ?? 0).toFixed(2)}</td>
                <td>
                  <span className={`pill pill-${student.status}`}>{student.status}</span>
                </td>
                <td>
                  <div className="actions-cell">
                    {onView && (
                      <button
                        type="button"
                        className="btn-icon"
                        title="View student details"
                        onClick={() => onView(student)}
                      >
                        <Eye size={15} />
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn-icon"
                      title="Edit student"
                      onClick={() => onEdit(student)}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-icon danger"
                      title="Delete student"
                      onClick={() => onDelete(student)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <span>
          Showing page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
        </span>
        <div className="pagination-btns">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={pagination.page <= 1}
            onClick={() => onPageChange(pagination.page - 1)}
          >
            Previous
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={pagination.page >= pagination.totalPages}
            onClick={() => onPageChange(pagination.page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

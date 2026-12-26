export default function ConfirmDialog({ student, onCancel, onConfirm, deleting }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal" style={{ maxWidth: 420 }}>
        <div className="modal-header">
          <h2>Delete Student</h2>
        </div>
        <div className="modal-body">
          <p>
            Are you sure you want to remove <strong>{student.fullName}</strong> (
            {student.studentId})? This action cannot be undone.
          </p>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

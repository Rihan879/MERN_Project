import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DEPARTMENTS, STUDENT_STATUSES } from '../services/studentApi';

const EMPTY_FORM = {
  studentId: '',
  fullName: '',
  email: '',
  phone: '',
  department: 'Computer Science',
  semester: 1,
  gpa: 0,
  status: 'Active',
  address: '',
};

export default function StudentModal({ isOpen, student, onClose, onSave, saving, error }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (student) {
      setForm({
        studentId: student.studentId || '',
        fullName: student.fullName || '',
        email: student.email || '',
        phone: student.phone || '',
        department: student.department || 'Computer Science',
        semester: student.semester ?? 1,
        gpa: student.gpa ?? 0,
        status: student.status || 'Active',
        address: student.address || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [student, isOpen]);

  if (!isOpen) return null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'semester' || name === 'gpa' ? Number(value) : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-header">
          <h2>{student ? 'Edit Student' : 'Add New Student'}</h2>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="alert alert-error">{error}</div>}

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="studentId">Student ID *</label>
                <input
                  id="studentId"
                  name="studentId"
                  className="input"
                  placeholder="STU-2026-001"
                  value={form.studentId}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  className="input"
                  placeholder="Aarav Sharma"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input"
                  placeholder="student@university.edu"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  className="input"
                  placeholder="+91 9876543210"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="department">Department *</label>
                <select
                  id="department"
                  name="department"
                  className="select"
                  value={form.department}
                  onChange={handleChange}
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="status">Status *</label>
                <select
                  id="status"
                  name="status"
                  className="select"
                  value={form.status}
                  onChange={handleChange}
                >
                  {STUDENT_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="semester">Semester (1-12) *</label>
                <input
                  id="semester"
                  name="semester"
                  type="number"
                  min={1}
                  max={12}
                  className="input"
                  value={form.semester}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="gpa">GPA (0.00 – 10.00)</label>
                <input
                  id="gpa"
                  name="gpa"
                  type="number"
                  step="0.01"
                  min={0}
                  max={10}
                  className="input"
                  value={form.gpa}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  rows={2}
                  className="textarea"
                  placeholder="City, State"
                  value={form.address}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : student ? 'Update Student' : 'Create Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

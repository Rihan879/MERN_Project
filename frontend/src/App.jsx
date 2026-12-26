import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import StatsCards from './components/StatsCards';
import FilterBar from './components/FilterBar';
import StudentTable from './components/StudentTable';
import StudentModal from './components/StudentModal';
import ConfirmDialog from './components/ConfirmDialog';
import {
  createStudent,
  deleteStudent,
  fetchStudents,
  fetchStudentStats,
  updateStudent,
} from './services/studentApi';

export default function App() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const [deletingStudent, setDeletingStudent] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [listRes, statsRes] = await Promise.all([
        fetchStudents({ page, limit: 8, search, department, status }),
        fetchStudentStats(),
      ]);
      setStudents(listRes.data);
      setPagination(listRes.pagination);
      setStats(statsRes);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load student records.');
    } finally {
      setLoading(false);
    }
  }, [page, search, department, status]);

  useEffect(() => {
    const timer = setTimeout(loadData, 200);
    return () => clearTimeout(timer);
  }, [loadData]);

  function openCreateModal() {
    setEditingStudent(null);
    setFormError('');
    setModalOpen(true);
  }

  function openEditModal(student) {
    setEditingStudent(student);
    setFormError('');
    setModalOpen(true);
  }

  async function handleSave(formData) {
    setSaving(true);
    setFormError('');
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, formData);
      } else {
        await createStudent(formData);
      }
      setModalOpen(false);
      await loadData();
    } catch (err) {
      const apiErr = err.response?.data;
      setFormError(
        apiErr?.errors?.join(', ') || apiErr?.message || 'Failed to save student record.'
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingStudent) return;
    setDeleting(true);
    try {
      await deleteStudent(deletingStudent._id);
      setDeletingStudent(null);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete student.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="app-shell">
      <Navbar onAddStudent={openCreateModal} />

      <main className="container">
        <StatsCards stats={stats} />

        {error && <div className="alert alert-error">{error}</div>}

        <section className="panel">
          <FilterBar
            search={search}
            onSearchChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            department={department}
            onDepartmentChange={(val) => {
              setDepartment(val);
              setPage(1);
            }}
            status={status}
            onStatusChange={(val) => {
              setStatus(val);
              setPage(1);
            }}
          />

          <StudentTable
            students={students}
            loading={loading}
            pagination={pagination}
            onPageChange={setPage}
            onEdit={openEditModal}
            onDelete={setDeletingStudent}
          />
        </section>
      </main>

      <StudentModal
        isOpen={modalOpen}
        student={editingStudent}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        saving={saving}
        error={formError}
      />

      <ConfirmDialog
        student={deletingStudent}
        onCancel={() => setDeletingStudent(null)}
        onConfirm={handleConfirmDelete}
        deleting={deleting}
      />
    </div>
  );
}

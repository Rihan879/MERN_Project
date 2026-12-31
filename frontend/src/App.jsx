import { useCallback, useEffect, useState } from 'react';
import { Moon, Plus, Sun } from 'lucide-react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import FilterBar from './components/FilterBar';
import StudentTable from './components/StudentTable';
import StudentModal from './components/StudentModal';
import ConfirmDialog from './components/ConfirmDialog';
import BranchesView from './components/BranchesView';
import SubjectsView from './components/SubjectsView';
import SyllabusView from './components/SyllabusView';
import AnalyticsView from './components/AnalyticsView';
import SettingsView from './components/SettingsView';
import StudentDetailDrawer from './components/StudentDetailDrawer';
import {
  createStudent,
  deleteStudent,
  downloadStudentsCsv,
  fetchStudents,
  fetchStudentStats,
  updateStudent,
} from './services/studentApi';
import {
  createExamScore,
  deleteExamScore,
  fetchAttendance,
  fetchBranches,
  fetchExamScores,
  fetchHealth,
  fetchNotices,
  fetchSubjects,
  seedDemoData,
} from './services/academicApi';

const TAB_TITLES = {
  dashboard: { title: 'Dashboard', subtitle: 'Overview, attendance & Student Exam Scoreboard' },
  students: { title: 'Students', subtitle: 'Manage student profiles, enrollment & GPA' },
  branches: { title: 'Branches', subtitle: 'Academic departments and seat capacity' },
  subjects: { title: 'Subjects', subtitle: 'B.Tech 2nd Year curriculum (Sem III & IV)' },
  syllabus: { title: 'Syllabus', subtitle: 'Unit-wise syllabus, books & PDF download' },
  analytics: { title: 'Analytics', subtitle: 'Branch distribution & exam performance' },
  settings: { title: 'Settings', subtitle: 'Appearance & system status' },
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState('dark');

  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [branches, setBranches] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [scores, setScores] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [notices, setNotices] = useState([]);
  const [health, setHealth] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const [deletingStudent, setDeletingStudent] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [viewingStudent, setViewingStudent] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const loadAcademics = useCallback(async () => {
    try {
      const [branchData, subjectData, scoreData, healthData, attendanceData, noticeData] = await Promise.all([
        fetchBranches(),
        fetchSubjects(),
        fetchExamScores(),
        fetchHealth(),
        fetchAttendance(),
        fetchNotices(),
      ]);
      setBranches(branchData);
      setSubjects(subjectData);
      setScores(scoreData);
      setHealth(healthData);
      setAttendance(attendanceData);
      setNotices(noticeData);
      if (!selectedSubject && subjectData.length) {
        setSelectedSubject(subjectData[0]);
      }
    } catch {
      // Handled gracefully if academic endpoints are still initializing
    }
  }, [selectedSubject]);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [listRes, statsRes] = await Promise.all([
        fetchStudents({ page, limit: 8, search, department, status, sortBy, order }),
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
  }, [page, search, department, status, sortBy, order]);

  useEffect(() => {
    loadAcademics();
  }, [loadAcademics]);

  useEffect(() => {
    const timer = setTimeout(loadStudents, 200);
    return () => clearTimeout(timer);
  }, [loadStudents]);

  async function handleSaveStudent(formData) {
    setSaving(true);
    setFormError('');
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, formData);
      } else {
        await createStudent(formData);
      }
      setModalOpen(false);
      await Promise.all([loadStudents(), loadAcademics()]);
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
      await Promise.all([loadStudents(), loadAcademics()]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete student.');
    } finally {
      setDeleting(false);
    }
  }

  async function handleAddScore(payload) {
    await createExamScore(payload);
    const updated = await fetchExamScores();
    setScores(updated);
  }

  async function handleDeleteScore(id) {
    await deleteExamScore(id);
    const updated = await fetchExamScores();
    setScores(updated);
  }

  const headerInfo = TAB_TITLES[activeTab] || TAB_TITLES.dashboard;

  return (
    <div className="layout">
      <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-title">
            <h2>{headerInfo.title}</h2>
            <p>{headerInfo.subtitle}</p>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="btn-icon"
              title="Toggle theme"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setEditingStudent(null);
                setFormError('');
                setModalOpen(true);
              }}
            >
              <Plus size={16} />
              Add Student
            </button>
          </div>
        </header>

        <main className="container">
          {error && <div className="alert alert-error">{error}</div>}

          {activeTab === 'dashboard' && (
            <DashboardView
              stats={stats}
              students={students}
              scores={scores}
              subjects={subjects}
              attendance={attendance}
              notices={notices}
              onAddScore={handleAddScore}
              onDeleteScore={handleDeleteScore}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'students' && (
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
                sortBy={sortBy}
                onSortByChange={(val) => {
                  setSortBy(val);
                  setPage(1);
                }}
                order={order}
                onToggleOrder={() => {
                  setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
                  setPage(1);
                }}
                onExportCsv={() => downloadStudentsCsv({ search, department, status })}
              />
              <StudentTable
                students={students}
                loading={loading}
                pagination={pagination}
                onPageChange={setPage}
                onView={setViewingStudent}
                onEdit={(student) => {
                  setEditingStudent(student);
                  setFormError('');
                  setModalOpen(true);
                }}
                onDelete={setDeletingStudent}
              />
            </section>
          )}

          {activeTab === 'branches' && (
            <BranchesView
              branches={branches}
              onSelectBranch={(branchName) => {
                setSelectedBranch(branchName);
                setActiveTab('subjects');
              }}
            />
          )}

          {activeTab === 'subjects' && (
            <SubjectsView
              subjects={subjects}
              initialBranch={selectedBranch}
              onOpenSyllabus={(sub) => {
                setSelectedSubject(sub);
                setActiveTab('syllabus');
              }}
            />
          )}

          {activeTab === 'syllabus' && (
            <SyllabusView
              subjects={subjects}
              selectedSubject={selectedSubject}
              onSelectSubject={setSelectedSubject}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView stats={stats} scores={scores} branches={branches} />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              theme={theme}
              onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              health={health}
              onSeedDemo={async () => {
                const res = await seedDemoData();
                await Promise.all([loadStudents(), loadAcademics()]);
                return res;
              }}
            />
          )}
        </main>
      </div>

      <StudentDetailDrawer
        student={viewingStudent}
        scores={scores}
        onClose={() => setViewingStudent(null)}
      />

      <StudentModal
        isOpen={modalOpen}
        student={editingStudent}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveStudent}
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

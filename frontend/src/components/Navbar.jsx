import { GraduationCap, Plus } from 'lucide-react';

export default function Navbar({ onAddStudent }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={22} />
          </div>
          <div>
            <h1>Student Management System</h1>
            <p>MERN Academic Directory &amp; Records</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary" onClick={onAddStudent}>
          <Plus size={16} />
          Add Student
        </button>
      </div>
    </header>
  );
}

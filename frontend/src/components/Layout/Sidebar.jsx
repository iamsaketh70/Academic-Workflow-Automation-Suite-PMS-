import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Users, UserCog, FolderKanban, FileText,
  ListChecks, BookOpen, ClipboardCheck, Award, Upload, Eye, GraduationCap,
  TrendingUp, Activity,
} from 'lucide-react';

const menuItems = {
  admin: [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/analytics', label: 'Analytics', icon: TrendingUp },
    { path: '/admin/activity', label: 'Activity Log', icon: Activity },
    { path: '/admin/students', label: 'Students', icon: Users },
    { path: '/admin/faculty', label: 'Faculty', icon: UserCog },
    { path: '/admin/projects', label: 'Projects', icon: FolderKanban },
    { path: '/admin/groups', label: 'Groups', icon: FileText },
    { path: '/admin/phases', label: 'Phases', icon: ListChecks },
  ],
  faculty: [
    { path: '/faculty/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/faculty/batches', label: 'My Batches', icon: BookOpen },
    { path: '/faculty/evaluate', label: 'Evaluate', icon: ClipboardCheck },
  ],
  student: [
    { path: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/student/project', label: 'My Project', icon: Eye },
    { path: '/student/submit', label: 'Submit Report', icon: Upload },
    { path: '/student/marks', label: 'View Marks', icon: Award },
  ],
};

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const items = menuItems[user?.role] || [];

  return (
    <>
      {open && <div className="fixed inset-0 z-20 bg-black/20 backdrop-blur-sm lg:hidden" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 bottom-0 w-[240px] z-30 overflow-y-auto transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        style={{ background: 'var(--sidebar-bg)', backdropFilter: 'blur(20px)', borderRight: `1px solid var(--border-color)` }}>

        <div className="h-16 px-5 flex items-center gap-3" style={{ borderBottom: `1px solid var(--border-color)` }}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--gradient-primary)' }}>
            <GraduationCap size={18} color="white" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>PMS Portal</p>
            <p className="text-[9px] font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Project Management
            </p>
          </div>
        </div>

        <div className="p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider mb-3 px-3"
            style={{ color: 'var(--text-secondary)' }}>Menu</p>
          <div className="space-y-1">
            {items.map(({ path, label, icon: Icon }) => (
              <NavLink key={path} to={path} onClick={onClose}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

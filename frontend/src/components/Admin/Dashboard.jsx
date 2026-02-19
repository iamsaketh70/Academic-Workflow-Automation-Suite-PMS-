import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Users, UserCog, FolderKanban, FileText, ListChecks, ArrowRight } from 'lucide-react';

const statConfig = [
  { key: 'students', label: 'Students', icon: Users, bg: 'linear-gradient(135deg, #0284C7, #0369A1)' },
  { key: 'faculty', label: 'Faculty', icon: UserCog, bg: 'linear-gradient(135deg, #0EA5E9, #0284C7)' },
  { key: 'projects', label: 'Projects', icon: FolderKanban, bg: 'linear-gradient(135deg, #B45309, #92400E)' },
  { key: 'groups', label: 'Groups', icon: FileText, bg: 'linear-gradient(135deg, #D97706, #B45309)' },
  { key: 'phases', label: 'Phases', icon: ListChecks, bg: 'linear-gradient(135deg, #0C4A6E, #0369A1)' },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getDashboard()
      .then(res => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-8 w-48 rounded-lg animate-pulse" style={{ background: 'var(--border-color)' }} />
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">
          {[...Array(5)].map((_, i) => <div key={i} className="h-36 rounded-2xl animate-pulse" style={{ background: 'rgba(2,132,199,0.06)' }} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          Welcome back, {user?.name?.split(' ')[0]}
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
          Here's an overview of your project management system.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">
        {statConfig.map(({ key, label, icon: Icon, bg }) => (
          <Link key={key} to={`/admin/${key}`}
            className="stat-card group" style={{ background: bg }}>
            <div className="flex items-center justify-between mb-6">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                <Icon size={19} color="white" />
              </div>
              <ArrowRight size={14} className="text-white/30 group-hover:text-white/70 transition-colors" />
            </div>
            <p className="text-3xl font-extrabold">{stats?.[key] || 0}</p>
            <p className="text-sm font-medium text-white/65 mt-1">{label}</p>
          </Link>
        ))}
      </div>

      <div className="card">
        <h3 className="text-base font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { label: 'Add Student', href: '/admin/students', icon: Users },
            { label: 'Add Faculty', href: '/admin/faculty', icon: UserCog },
            { label: 'New Project', href: '/admin/projects', icon: FolderKanban },
            { label: 'Create Group', href: '/admin/groups', icon: FileText },
            { label: 'Add Phase', href: '/admin/phases', icon: ListChecks },
          ].map(({ label, href, icon: Icon }) => (
            <Link key={label} to={href}
              className="flex items-center gap-3 p-4 rounded-2xl transition-all hover:scale-[1.02]"
              style={{ border: `1px solid var(--border-color)`, background: 'var(--bg-secondary)' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(2,132,199,0.08)' }}>
                <Icon size={16} style={{ color: 'var(--primary)' }} />
              </div>
              <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

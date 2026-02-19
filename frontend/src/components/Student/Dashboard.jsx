import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { studentAPI } from '../../services/api';
import { FolderKanban, FileText, CheckCircle, Clock, AlertCircle, ArrowUpRight, Upload } from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentAPI.getDashboard().then(r => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-24 rounded-xl" style={{ background: 'var(--bg-secondary)' }} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-36 rounded-xl" style={{ background: 'var(--bg-secondary)' }} />
          ))}
        </div>
      </div>
    );
  }

  if (!stats?.hasGroup) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center px-4">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8"
          style={{ background: 'var(--warning)' }}
        >
          <AlertCircle size={36} color="white" />
        </div>
        <h1 className="text-2xl font-extrabold mb-3" style={{ color: 'var(--text-primary)' }}>
          Not Assigned to a Group Yet
        </h1>
        <p className="max-w-md text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Please contact your administrator to be assigned to a project group. Once assigned, you'll be able to view your project, submit reports, and track your progress.
        </p>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Phases', value: stats.totalPhases, icon: FolderKanban, bg: 'linear-gradient(135deg, #0284C7, #0369A1)' },
    { label: 'Completed', value: stats.completedPhases, icon: CheckCircle, bg: 'linear-gradient(135deg, #0EA5E9, #0284C7)' },
    { label: 'Submitted', value: stats.submittedReports, icon: FileText, bg: 'linear-gradient(135deg, #D97706, #B45309)' },
    { label: 'Pending', value: stats.pendingPhases, icon: Clock, bg: 'linear-gradient(135deg, #B45309, #92400E)' },
  ];

  return (
    <div className="space-y-10">
      <div className="rounded-2xl p-8" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <h1 className="text-2xl font-extrabold mb-1" style={{ color: 'var(--text-primary)' }}>
          Hey, {user?.name?.split(' ')[0]}!
        </h1>
        <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
          Track your project progress and submit your reports on time.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map(({ label, value, icon: Icon, bg }) => (
          <div key={label} className="stat-card" style={{ background: bg }}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
                <Icon size={22} color="white" />
              </div>
              <ArrowUpRight size={18} style={{ color: 'rgba(255,255,255,0.6)' }} />
            </div>
            <p className="text-4xl font-extrabold text-white">{value}</p>
            <p className="text-sm font-semibold mt-1" style={{ color: 'rgba(255,255,255,0.9)' }}>{label}</p>
          </div>
        ))}
      </div>

      {stats.upcomingDeadline && (
        <Link
          to="/student/submit"
          className="card block p-6 hover:shadow-lg transition-shadow"
          style={{ borderLeft: '4px solid var(--danger)' }}
        >
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'var(--danger)' }}
              >
                <Clock size={20} color="white" />
              </div>
              <div>
                <p className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                  Upcoming Deadline: {stats.upcomingDeadline.name}
                </p>
                <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Due: {new Date(stats.upcomingDeadline.deadline).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="btn-primary flex items-center gap-2 shrink-0">
              <Upload size={16} /> Submit
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}

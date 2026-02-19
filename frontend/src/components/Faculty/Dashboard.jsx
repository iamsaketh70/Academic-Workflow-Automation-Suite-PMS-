import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { facultyAPI } from '../../services/api';
import { BookOpen, FileText, Users, ClipboardCheck, Clock, ArrowUpRight } from 'lucide-react';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    facultyAPI.getDashboard().then(r => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-10 animate-pulse">
        <div className="h-24 rounded-xl" style={{ background: 'var(--bg-secondary)' }} />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-36 rounded-xl" style={{ background: 'var(--bg-secondary)' }} />
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Batches', value: stats?.totalBatches || 0, icon: BookOpen, bg: 'linear-gradient(135deg, #0284C7, #0369A1)' },
    { label: 'My Students', value: stats?.totalStudents || 0, icon: Users, bg: 'linear-gradient(135deg, #0EA5E9, #0284C7)' },
    { label: 'Total Reports', value: stats?.totalReports || 0, icon: FileText, bg: 'linear-gradient(135deg, #0C4A6E, #0369A1)' },
    { label: 'Pending Review', value: stats?.pendingReports || 0, icon: Clock, bg: 'linear-gradient(135deg, #D97706, #B45309)' },
    { label: 'Evaluated', value: stats?.evaluatedReports || 0, icon: ClipboardCheck, bg: 'linear-gradient(135deg, #B45309, #92400E)' },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
          Welcome, {user?.name?.split(' ')[0]}
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
          Review and evaluate your assigned student batches.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {statCards.map(({ label, value, icon: Icon, bg }) => (
          <div key={label} className="stat-card" style={{ background: bg }}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
                <Icon size={22} color="white" />
              </div>
              <ArrowUpRight size={18} style={{ color: 'rgba(255,255,255,0.6)' }} />
            </div>
            <p className="text-4xl font-extrabold" style={{ color: 'white' }}>{value}</p>
            <p className="text-sm font-semibold mt-1" style={{ color: 'rgba(255,255,255,0.9)' }}>{label}</p>
          </div>
        ))}
      </div>

      {(stats?.pendingReports || 0) > 0 && (
        <Link to="/faculty/evaluate" className="card block p-6 hover:shadow-lg transition-shadow"
          style={{ borderLeft: '4px solid var(--warning)' }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'var(--warning)' }}>
              <Clock size={20} color="white" />
            </div>
            <div>
              <p className="font-bold" style={{ color: 'var(--text-primary)' }}>
                You have {stats.pendingReports} report(s) pending evaluation
              </p>
              <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                Click here to review and grade them
              </p>
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}

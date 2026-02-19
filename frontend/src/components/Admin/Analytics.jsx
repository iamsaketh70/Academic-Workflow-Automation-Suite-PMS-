import { useState, useEffect } from 'react';
import { analyticsAPI } from '../../services/api';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, RadialBarChart, RadialBar, Legend,
} from 'recharts';
import { TrendingUp, Users, FileText, FolderKanban, Clock, Activity, AlertCircle } from 'lucide-react';

const COLORS = ['#0284C7', '#0EA5E9', '#38BDF8', '#B45309', '#D97706', '#92400E'];

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsAPI.getDashboard()
      .then(r => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-56 rounded-lg" style={{ background: 'var(--border-color)' }} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[...Array(4)].map((_, i) => <div key={i} className="h-28 rounded-2xl" style={{ background: 'rgba(2,132,199,0.06)' }} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => <div key={i} className="h-72 rounded-2xl" style={{ background: 'rgba(2,132,199,0.04)' }} />)}
        </div>
      </div>
    );
  }

  const ov = data?.overview || {};
  const miniCards = [
    { label: 'Total Students', value: ov.totalStudents, icon: Users, gradient: 'linear-gradient(135deg, #0284C7, #0369A1)' },
    { label: 'Total Reports', value: ov.totalReports, icon: FileText, gradient: 'linear-gradient(135deg, #0EA5E9, #0284C7)' },
    { label: 'Projects', value: ov.totalProjects, icon: FolderKanban, gradient: 'linear-gradient(135deg, #B45309, #92400E)' },
    { label: 'Active Phases', value: ov.totalPhases, icon: Clock, gradient: 'linear-gradient(135deg, #D97706, #B45309)' },
  ];

  const reportStatusData = (data?.reportsByStatus || []).map(r => ({
    name: r.status?.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Unknown',
    value: r.count,
  }));

  const projectStatusData = (data?.projectsByStatus || []).map(p => ({
    name: p.status?.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Unknown',
    value: p.count,
  }));

  const deptData = (data?.studentsByDept || []).map(d => ({ name: d._id || 'Unknown', students: d.count }));
  const gradeData = data?.gradeDistribution || [];
  const timelineData = data?.submissionTimeline || [];
  const phaseData = (data?.phaseCompletion || []).map(p => ({
    name: p.name?.length > 15 ? p.name.slice(0, 15) + '...' : p.name,
    submitted: p.totalReports,
    evaluated: p.evaluated,
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '10px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
        <p className="text-xs font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-xs" style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0284C7, #B45309)' }}>
            <TrendingUp size={18} color="white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>Analytics Dashboard</h1>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Real-time insights & performance metrics</p>
          </div>
        </div>
      </div>

      {/* Mini stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {miniCards.map(({ label, value, icon: Icon, gradient }) => (
          <div key={label} className="stat-card" style={{ background: gradient }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                <Icon size={18} color="white" />
              </div>
            </div>
            <p className="text-3xl font-extrabold">{value || 0}</p>
            <p className="text-xs font-medium text-white/70 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submission Timeline */}
        <div className="card">
          <h3 className="text-sm font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Submission Timeline</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={timelineData}>
              <defs>
                <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284C7" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0284C7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="submissions" stroke="#0284C7" fill="url(#colorSub)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Grade Distribution */}
        <div className="card">
          <h3 className="text-sm font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={gradeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="grade" tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Students" radius={[6, 6, 0, 0]}>
                {gradeData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Status Pie */}
        <div className="card">
          <h3 className="text-sm font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Report Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={reportStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                {reportStatusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Students by Department */}
        <div className="card">
          <h3 className="text-sm font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Students by Department</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={deptData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} width={100} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="students" name="Students" fill="#0284C7" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Phase Completion */}
        <div className="card">
          <h3 className="text-sm font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Phase Progress</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={phaseData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: 'var(--text-secondary)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="submitted" name="Submitted" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
              <Bar dataKey="evaluated" name="Evaluated" fill="#B45309" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming deadlines + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <AlertCircle size={15} style={{ color: '#DC2626' }} /> Upcoming Deadlines
          </h3>
          {(data?.deadlinesUpcoming || []).length === 0 ? (
            <p className="text-sm py-8 text-center" style={{ color: 'var(--text-secondary)' }}>No upcoming deadlines</p>
          ) : (
            <div className="space-y-3">
              {data.deadlinesUpcoming.map((d, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(220,38,38,0.1)' }}>
                    <Clock size={15} style={{ color: '#DC2626' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>{d.name}</p>
                    <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{d.project?.title}</p>
                  </div>
                  <span className="text-[11px] font-semibold shrink-0" style={{ color: '#DC2626' }}>
                    {new Date(d.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Activity size={15} style={{ color: 'var(--primary)' }} /> Recent Activity
          </h3>
          {(data?.recentActivity || []).length === 0 ? (
            <p className="text-sm py-8 text-center" style={{ color: 'var(--text-secondary)' }}>No recent activity</p>
          ) : (
            <div className="space-y-2.5">
              {data.recentActivity.slice(0, 8).map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: 'var(--primary)' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="text-xs font-medium truncate" style={{ color: 'var(--text-primary)' }}>{a.description}</p>
                    <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                      {a.user?.name} &middot; {new Date(a.createdAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { analyticsAPI } from '../../services/api';
import {
  Activity, LogIn, UserPlus, FolderPlus, FileText, Award,
  Users, Layers, Trash, Edit, Clock,
} from 'lucide-react';

const actionConfig = {
  login: { icon: LogIn, color: '#0284C7', label: 'Login' },
  student_added: { icon: UserPlus, color: '#0EA5E9', label: 'Student Added' },
  faculty_added: { icon: UserPlus, color: '#B45309', label: 'Faculty Added' },
  user_deleted: { icon: Trash, color: '#DC2626', label: 'User Deleted' },
  project_created: { icon: FolderPlus, color: '#0369A1', label: 'Project Created' },
  project_updated: { icon: Edit, color: '#D97706', label: 'Project Updated' },
  project_deleted: { icon: Trash, color: '#DC2626', label: 'Project Deleted' },
  group_created: { icon: Users, color: '#0C4A6E', label: 'Group Created' },
  group_updated: { icon: Edit, color: '#D97706', label: 'Group Updated' },
  group_deleted: { icon: Trash, color: '#DC2626', label: 'Group Deleted' },
  phase_created: { icon: Layers, color: '#0284C7', label: 'Phase Created' },
  report_submitted: { icon: FileText, color: '#0EA5E9', label: 'Report Submitted' },
  report_evaluated: { icon: Award, color: '#B45309', label: 'Report Evaluated' },
  marks_finalized: { icon: Award, color: '#92400E', label: 'Marks Finalized' },
  certificate_generated: { icon: Award, color: '#0284C7', label: 'Certificate' },
};

export default function ActivityTimeline() {
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    setLoading(true);
    analyticsAPI.getActivity({ page, limit: 25, action: filter || undefined })
      .then(r => { setLogs(r.data.logs); setTotal(r.data.total); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, filter]);

  const totalPages = Math.ceil(total / 25);

  const groupByDate = (items) => {
    const groups = {};
    items.forEach(item => {
      const date = new Date(item.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      if (!groups[date]) groups[date] = [];
      groups[date].push(item);
    });
    return groups;
  };

  const grouped = groupByDate(logs);

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0284C7, #B45309)' }}>
            <Activity size={18} color="white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>Activity Timeline</h1>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{total} total events tracked</p>
          </div>
        </div>

        <select value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }}
          className="input-field" style={{ width: 'auto', fontSize: '13px', padding: '8px 14px' }}>
          <option value="">All Actions</option>
          {Object.entries(actionConfig).map(([key, { label }]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="space-y-4 animate-pulse">
          {[...Array(6)].map((_, i) => <div key={i} className="h-16 rounded-xl" style={{ background: 'var(--bg-secondary)' }} />)}
        </div>
      ) : logs.length === 0 ? (
        <div className="py-20 text-center">
          <Activity size={40} style={{ color: 'var(--border-color)', margin: '0 auto 12px' }} />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No activity recorded yet</p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(grouped).map(([date, items]) => (
            <div key={date}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--primary)' }} />
                <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>{date}</h3>
                <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
              </div>

              <div className="space-y-2 ml-4" style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '20px' }}>
                {items.map((log) => {
                  const cfg = actionConfig[log.action] || { icon: Activity, color: '#64748B', label: log.action };
                  const Icon = cfg.icon;
                  return (
                    <div key={log._id} className="flex items-start gap-3 py-2.5 relative">
                      <div className="absolute -left-[27px] top-3 w-3 h-3 rounded-full border-2" style={{ background: 'var(--bg-primary)', borderColor: cfg.color }} />
                      <div className="shrink-0 mt-0.5" style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${cfg.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={14} style={{ color: cfg.color }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{log.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: `${cfg.color}12`, color: cfg.color }}>{cfg.label}</span>
                          <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                            {log.user?.name} &middot; {new Date(log.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}
                className="btn-secondary disabled:opacity-30" style={{ padding: '8px 16px', fontSize: '12px' }}>Previous</button>
              <span className="text-xs font-medium px-3" style={{ color: 'var(--text-secondary)' }}>Page {page} of {totalPages}</span>
              <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}
                className="btn-secondary disabled:opacity-30" style={{ padding: '8px 16px', fontSize: '12px' }}>Next</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

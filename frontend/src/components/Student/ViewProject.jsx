import { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import { FolderKanban, Users, UserCog, Calendar, Loader } from 'lucide-react';

export default function ViewProject() {
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentAPI.getGroup().then(r => setGroup(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader size={32} className="animate-spin" style={{ color: 'var(--primary)' }} />
      </div>
    );
  }

  if (!group) {
    return (
      <div className="text-center py-24" style={{ color: 'var(--text-secondary)' }}>
        No group assigned yet.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
        My Project
      </h1>

      <div className="card p-6">
        <div className="flex items-start gap-4">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'var(--primary)' }}
          >
            <FolderKanban size={28} color="white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              {group.project?.title}
            </h3>
            <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              {group.project?.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className={`badge ${group.project?.status === 'completed' ? 'badge-success' : 'badge-info'}`}>
                {group.project?.status}
              </span>
              {group.project?.category && (
                <span
                  className="text-xs px-3 py-1 rounded-full font-medium"
                  style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                >
                  {group.project.category}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h4 className="font-semibold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
            <Users size={20} style={{ color: 'var(--primary)' }} /> Team Members
          </h4>
          <div className="space-y-3">
            {group.students?.map(s => (
              <div
                key={s._id}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{ background: 'var(--bg-secondary)' }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ background: 'var(--primary)' }}
                >
                  {s.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{s.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.rollNumber || s.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h4 className="font-semibold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
            <UserCog size={20} style={{ color: 'var(--primary)' }} /> Faculty Guide
          </h4>
          {group.faculty ? (
            <div
              className="flex items-center gap-4 p-4 rounded-xl mb-6"
              style={{ background: 'var(--bg-secondary)' }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                style={{ background: 'var(--primary)' }}
              >
                {group.faculty.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{group.faculty.name}</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{group.faculty.email}</p>
              </div>
            </div>
          ) : (
            <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>No faculty assigned yet</p>
          )}

          <div className="pt-6" style={{ borderTop: '1px solid var(--border-color)' }}>
            <h4 className="font-semibold flex items-center gap-2 mb-3" style={{ color: 'var(--text-primary)' }}>
              <Calendar size={18} style={{ color: 'var(--primary)' }} /> Batch Info
            </h4>
            <p className="text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
              <strong>Batch:</strong> {group.batchName}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
              <strong>Year:</strong> {group.year}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

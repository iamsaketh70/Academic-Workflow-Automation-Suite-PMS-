import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { facultyAPI } from '../../services/api';
import { FolderKanban, Filter, ChevronRight } from 'lucide-react';

export default function ViewBatches() {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [yearFilter, setYearFilter] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    facultyAPI.getBatches(yearFilter || undefined)
      .then(r => setBatches(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [yearFilter]);

  const years = [...new Set(batches.map(b => b.year))].sort((a, b) => b - a);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            My Batches
          </h1>
          <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
            {batches.length} batches assigned
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} style={{ color: 'var(--text-secondary)' }} />
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="input-field w-auto min-w-[140px]"
          >
            <option value="">All Years</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-44" />
          ))
        ) : batches.map(b => (
          <div
            key={b._id}
            className="card cursor-pointer transition-shadow hover:shadow-lg"
            onClick={() => navigate(`/faculty/evaluate?projectId=${b.project?._id}&groupId=${b._id}`)}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
                  {b.batchName}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <FolderKanban size={14} style={{ color: 'var(--primary)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
                    {b.project?.title}
                  </span>
                </div>
              </div>
              <span className={`badge ${b.project?.status === 'completed' ? 'badge-success' : 'badge-info'}`}>
                {b.project?.status}
              </span>
            </div>

            <div className="mb-4">
              <p className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                Students
              </p>
              <div className="flex flex-wrap gap-2">
                {b.students?.map(s => (
                  <span
                    key={s._id}
                    className="text-xs px-3 py-1 rounded-full"
                    style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="flex items-center justify-between pt-4"
              style={{ borderTop: '1px solid var(--border-color)' }}
            >
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Year: {b.year}
              </span>
              <span className="flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--primary)' }}>
                View & Evaluate <ChevronRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

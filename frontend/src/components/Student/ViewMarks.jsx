import { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import { Award, TrendingUp } from 'lucide-react';

export default function ViewMarks() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentAPI.getMarks().then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 rounded-xl" style={{ background: 'var(--bg-secondary)' }} />
          ))}
        </div>
        <div className="h-64 rounded-xl" style={{ background: 'var(--bg-secondary)' }} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold mb-1" style={{ color: 'var(--text-primary)' }}>
          My Marks
        </h1>
        <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
          View your phase-wise marks and overall performance
        </p>
      </div>

      {data?.summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="stat-card p-6" style={{ background: 'linear-gradient(135deg, #0284C7, #0369A1)' }}>
            <Award size={24} style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '0.5rem' }} />
            <p className="text-3xl font-extrabold text-white">
              {data.summary.totalMarks}
              <span className="text-lg font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>
                /{data.summary.totalMaxMarks}
              </span>
            </p>
            <p className="text-sm font-medium mt-1" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Total Marks
            </p>
          </div>
          <div className="stat-card p-6" style={{ background: 'linear-gradient(135deg, #0EA5E9, #0284C7)' }}>
            <TrendingUp size={24} style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '0.5rem' }} />
            <p className="text-3xl font-extrabold text-white">{data.summary.percentage}%</p>
            <p className="text-sm font-medium mt-1" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Overall Percentage
            </p>
          </div>
          <div className="stat-card p-6" style={{ background: 'linear-gradient(135deg, #D97706, #B45309)' }}>
            <Award size={24} style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '0.5rem' }} />
            <p className="text-3xl font-extrabold text-white">{data.reports?.length || 0}</p>
            <p className="text-sm font-medium mt-1" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Phases Evaluated
            </p>
          </div>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Phase</th>
              <th>Marks</th>
              <th>Max Marks</th>
              <th>Percentage</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {!data?.reports?.length ? (
              <tr>
                <td colSpan={5} className="text-center py-12" style={{ color: 'var(--text-secondary)' }}>
                  No marks available yet
                </td>
              </tr>
            ) : (
              data.reports.map(r => {
                const pct = r.phase?.maxMarks ? ((r.marks / r.phase.maxMarks) * 100).toFixed(1) : 0;
                return (
                  <tr key={r._id}>
                    <td className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {r.phase?.name || `Phase ${r.phase?.order}`}
                    </td>
                    <td className="font-bold" style={{ color: 'var(--primary)' }}>{r.marks}</td>
                    <td style={{ color: 'var(--text-primary)' }}>{r.phase?.maxMarks}</td>
                    <td>
                      <span style={{ color: 'var(--text-primary)' }}>{pct}%</span>
                      <div
                        className="mt-1 h-1.5 rounded-full overflow-hidden"
                        style={{ background: 'var(--bg-secondary)', maxWidth: '80px' }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, pct)}%`,
                            background: 'var(--primary)',
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${r.isFinalized ? 'badge-success' : 'badge-info'}`}>
                        {r.isFinalized ? 'Finalized' : r.status}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

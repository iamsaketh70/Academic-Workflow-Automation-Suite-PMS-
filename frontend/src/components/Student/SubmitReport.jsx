import { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import { Upload, FileText, Calendar, CheckCircle, AlertTriangle, Download } from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export default function SubmitReport() {
  const [phases, setPhases] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(null);

  const load = async () => {
    try {
      const [ph, rp] = await Promise.all([studentAPI.getPhases(), studentAPI.getReports()]);
      setPhases(ph.data);
      setReports(rp.data);
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (phaseId, file) => {
    setUploading(phaseId);
    try {
      await studentAPI.submitReport(phaseId, file);
      toast.success('Report submitted successfully!');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally { setUploading(null); }
  };

  const getReportForPhase = (phaseId) => reports.find(r => r.phase?._id === phaseId || r.phase === phaseId);
  const isExpired = (deadline) => new Date(deadline) < new Date();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold mb-1" style={{ color: 'var(--text-primary)' }}>
          Submit Reports
        </h1>
        <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
          Upload your phase-wise project reports
        </p>
      </div>

      <div className="space-y-6">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-32" />
          ))
        ) : phases.length === 0 ? (
          <div className="card text-center py-16" style={{ color: 'var(--text-secondary)' }}>
            No phases created for your project yet.
          </div>
        ) : phases.map(phase => {
          const report = getReportForPhase(phase._id);
          const expired = isExpired(phase.deadline);
          const daysLeft = Math.ceil((new Date(phase.deadline) - new Date()) / (1000 * 60 * 60 * 24));

          return (
            <div
              key={phase._id}
              className="card p-6"
              style={{
                borderLeft: '4px solid',
                borderLeftColor: expired ? 'var(--danger)' : report ? 'var(--success)' : 'var(--primary)',
              }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: report ? 'rgba(2, 132, 199, 0.12)' : expired ? 'rgba(220, 38, 38, 0.12)' : 'rgba(2, 132, 199, 0.15)',
                  }}
                >
                  {report ? (
                    <CheckCircle size={22} style={{ color: 'var(--success)' }} />
                  ) : expired ? (
                    <AlertTriangle size={22} style={{ color: 'var(--danger)' }} />
                  ) : (
                    <FileText size={22} style={{ color: 'var(--primary)' }} />
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
                      Phase {phase.order}: {phase.name}
                    </h3>
                    {expired && !report && <span className="badge badge-danger">Deadline Passed</span>}
                    {report && (
                      <span className={`badge ${report.status === 'evaluated' ? 'badge-success' : 'badge-info'}`}>
                        {report.status}
                      </span>
                    )}
                  </div>
                  {phase.description && (
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{phase.description}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} /> Deadline: {new Date(phase.deadline).toLocaleDateString()}
                    </span>
                    {!expired && (
                      <span
                        className="font-medium"
                        style={{ color: daysLeft <= 3 ? 'var(--danger)' : 'var(--text-secondary)' }}
                      >
                        {daysLeft} days left
                      </span>
                    )}
                    <span>Max Marks: {phase.maxMarks}</span>
                  </div>
                  {report && (
                    <div className="pt-2 space-y-1">
                      <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        Submitted: {report.fileName}
                      </p>
                      {report.marks != null && (
                        <p className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
                          Marks: {report.marks}/{phase.maxMarks}
                        </p>
                      )}
                      {report.feedback && (
                        <div
                          className="p-3 rounded-xl text-sm mt-2"
                          style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                        >
                          <strong style={{ color: 'var(--text-primary)' }}>Feedback:</strong>{' '}
                          <span style={{ color: 'var(--text-secondary)' }}>{report.feedback}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="shrink-0 flex flex-wrap gap-3">
                  {phase.sampleDocument && (
                    <a
                      href={`${API_BASE}/${phase.sampleDocument}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary flex items-center gap-2"
                    >
                      <Download size={16} /> Sample
                    </a>
                  )}
                  {!expired && report && (
                    <label
                      className={`btn-primary flex items-center gap-2 cursor-pointer ${uploading === phase._id ? 'opacity-60 pointer-events-none' : ''}`}
                    >
                      <Upload size={16} /> Resubmit
                      <input
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        disabled={uploading === phase._id}
                        onChange={(e) => e.target.files[0] && handleSubmit(phase._id, e.target.files[0])}
                      />
                    </label>
                  )}
                </div>
              </div>

              {!report && !expired && (
                <div
                  className="mt-6 p-8 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3"
                  style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
                >
                  <Upload size={28} style={{ color: 'var(--text-secondary)' }} />
                  <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Drag and drop your PDF here, or click to browse
                  </p>
                  <label className="btn-primary flex items-center gap-2 cursor-pointer">
                    <Upload size={16} /> Choose File
                    <input
                      type="file"
                      accept=".pdf"
                      className="hidden"
                      disabled={uploading === phase._id}
                      onChange={(e) => e.target.files[0] && handleSubmit(phase._id, e.target.files[0])}
                    />
                  </label>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

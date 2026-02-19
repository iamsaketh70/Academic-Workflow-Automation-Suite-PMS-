import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { facultyAPI } from '../../services/api';
import { FileText, Download, Award, Upload, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export default function EvaluateReports() {
  const [searchParams] = useSearchParams();
  const [batches, setBatches] = useState([]);
  const [phases, setPhases] = useState([]);
  const [reports, setReports] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState(searchParams.get('groupId') || '');
  const [selectedPhase, setSelectedPhase] = useState('');
  const [evaluating, setEvaluating] = useState(null);
  const [marks, setMarks] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);
  const [marksData, setMarksData] = useState(null);

  useEffect(() => {
    facultyAPI.getBatches().then(r => setBatches(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (selectedBatch) {
      const batch = batches.find(b => b._id === selectedBatch);
      if (batch?.project?._id) {
        facultyAPI.getPhases(batch.project._id).then(r => setPhases(r.data)).catch(() => {});
        facultyAPI.getBatchMarks(selectedBatch).then(r => setMarksData(r.data)).catch(() => {});
      }
    }
  }, [selectedBatch, batches]);

  useEffect(() => {
    if (selectedPhase) {
      facultyAPI.getReports(selectedPhase).then(r => setReports(r.data)).catch(() => {});
    }
  }, [selectedPhase]);

  const handleEvaluate = async (reportId) => {
    try {
      await facultyAPI.evaluateReport(reportId, { marks: Number(marks), feedback });
      toast.success('Report evaluated');
      setEvaluating(null);
      setMarks('');
      setFeedback('');
      facultyAPI.getReports(selectedPhase).then(r => setReports(r.data));
      if (selectedBatch) facultyAPI.getBatchMarks(selectedBatch).then(r => setMarksData(r.data));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleUploadFeedback = async (reportId, file) => {
    try {
      await facultyAPI.uploadFeedback(reportId, file);
      toast.success('Feedback file uploaded');
      facultyAPI.getReports(selectedPhase).then(r => setReports(r.data));
    } catch {
      toast.error('Upload failed');
    }
  };

  const statusColors = {
    submitted: 'badge-info',
    'under-review': 'badge-warning',
    evaluated: 'badge-success',
    resubmit: 'badge-danger',
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
          Evaluate Reports
        </h1>
        <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
          Review and grade student submissions
        </p>
      </div>

      <div className="flex flex-wrap gap-4">
        <select
          value={selectedBatch}
          onChange={(e) => { setSelectedBatch(e.target.value); setSelectedPhase(''); }}
          className="input-field w-auto min-w-[220px]"
        >
          <option value="">Select Batch</option>
          {batches.map(b => (
            <option key={b._id} value={b._id}>
              {b.batchName} — {b.project?.title}
            </option>
          ))}
        </select>
        {phases.length > 0 && (
          <select
            value={selectedPhase}
            onChange={(e) => setSelectedPhase(e.target.value)}
            className="input-field w-auto min-w-[200px]"
          >
            <option value="">Select Phase</option>
            {phases.map(p => (
              <option key={p._id} value={p._id}>
                Phase {p.order}: {p.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedPhase && (
        <div className="space-y-6">
          {reports.length === 0 ? (
            <div className="card text-center py-12" style={{ color: 'var(--text-secondary)' }}>
              No reports submitted for this phase yet.
            </div>
          ) : reports.map(r => (
            <div key={r._id} className="card">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'var(--bg-secondary)' }}
                >
                  <FileText size={18} style={{ color: 'var(--primary)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {r.student?.name}
                    </h3>
                    <span className={`badge ${statusColors[r.status]}`}>{r.status}</span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {r.fileName} · Submitted: {new Date(r.submittedAt).toLocaleDateString()}
                  </p>
                  {r.marks != null && (
                    <p className="text-sm font-medium mt-1" style={{ color: 'var(--text-primary)' }}>
                      Marks: <span style={{ color: 'var(--primary)' }}>{r.marks}/{r.phase?.maxMarks}</span>
                    </p>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  <a
                    href={`${API_BASE}/${r.filePath}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary flex items-center gap-2 text-sm"
                  >
                    <Download size={14} /> View PDF
                  </a>
                  {!r.isFinalized && (
                    <button
                      onClick={() => {
                        setEvaluating(r._id);
                        setMarks(r.marks ?? '');
                        setFeedback(r.feedback ?? '');
                      }}
                      className="btn-primary flex items-center gap-2 text-sm"
                    >
                      <Award size={14} /> Evaluate
                    </button>
                  )}
                  {r.isFinalized && (
                    <span className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--success)' }}>
                      <CheckCircle size={14} /> Finalized
                    </span>
                  )}
                </div>
              </div>

              {evaluating === r._id && (
                <div
                  className="mt-6 pt-6 space-y-4"
                  style={{ borderTop: '1px solid var(--border-color)' }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold mb-2 block" style={{ color: 'var(--text-primary)' }}>
                        Marks (max: {r.phase?.maxMarks})
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={r.phase?.maxMarks}
                        value={marks}
                        onChange={(e) => setMarks(e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-2 block" style={{ color: 'var(--text-primary)' }}>
                        Feedback File
                      </label>
                      <label className="btn-secondary flex items-center gap-2 text-sm cursor-pointer w-full justify-center py-3">
                        <Upload size={14} /> Upload
                        <input
                          type="file"
                          accept=".pdf"
                          className="hidden"
                          onChange={(e) => e.target.files[0] && handleUploadFeedback(r._id, e.target.files[0])}
                        />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block" style={{ color: 'var(--text-primary)' }}>
                      Feedback Notes
                    </label>
                    <textarea
                      rows={3}
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEvaluate(r._id)}
                      className="btn-primary flex items-center gap-2"
                    >
                      <CheckCircle size={14} /> Submit Evaluation
                    </button>
                    <button onClick={() => setEvaluating(null)} className="btn-secondary">
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {marksData && (
        <div className="space-y-6">
          <h3 className="text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
            Batch Marks Overview
          </h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  {marksData[0]?.phases.map(p => <th key={p.phase}>{p.phase}</th>)}
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {marksData.map(row => {
                  const total = row.phases.reduce((sum, p) => sum + (p.marks ?? 0), 0);
                  const maxTotal = row.phases.reduce((sum, p) => sum + p.maxMarks, 0);
                  return (
                    <tr key={row.student.rollNumber}>
                      <td className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        {row.student.name}
                        <br />
                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                          {row.student.rollNumber}
                        </span>
                      </td>
                      {row.phases.map(p => (
                        <td key={p.phase}>
                          {p.marks != null ? (
                            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                              {p.marks}
                              <span style={{ color: 'var(--text-secondary)' }}>/{p.maxMarks}</span>
                            </span>
                          ) : (
                            <span className={`badge ${p.status === 'not-submitted' ? 'badge-danger' : 'badge-warning'}`}>
                              {p.status}
                            </span>
                          )}
                        </td>
                      ))}
                      <td className="font-bold" style={{ color: 'var(--text-primary)' }}>
                        {total}
                        <span style={{ color: 'var(--text-secondary)' }}>/{maxTotal}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

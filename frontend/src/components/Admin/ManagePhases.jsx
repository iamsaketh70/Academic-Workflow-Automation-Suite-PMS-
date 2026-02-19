import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { Plus, Upload, X, ListChecks, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ManagePhases() {
  const [phases, setPhases] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [filterProject, setFilterProject] = useState('');
  const [form, setForm] = useState({ name: '', description: '', deadline: '', projectId: '', order: 1, maxMarks: 100 });

  const load = async () => {
    try {
      const [ph, pr] = await Promise.all([adminAPI.getPhases(filterProject || undefined), adminAPI.getProjects()]);
      setPhases(ph.data);
      setProjects(pr.data);
    } catch {} finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [filterProject]);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addPhase(form);
      toast.success('Phase added');
      setShowAdd(false);
      setForm({ name: '', description: '', deadline: '', projectId: '', order: 1, maxMarks: 100 });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleUploadSample = async (phaseId, file) => {
    try {
      await adminAPI.uploadSample(phaseId, file);
      toast.success('Sample document uploaded');
      load();
    } catch {
      toast.error('Upload failed');
    }
  };

  const isExpired = (deadline) => new Date(deadline) < new Date();

  return (
    <div style={{ padding: '1.5rem 0' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          marginBottom: '2rem',
        }}
      >
        <div>
          <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
            Manage Phases
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{phases.length} phases</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Plus size={16} /> Add Phase
        </button>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <select
          value={filterProject}
          onChange={(e) => setFilterProject(e.target.value)}
          className="input-field"
          style={{ maxWidth: '18rem' }}
        >
          <option value="">All Projects</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="card animate-pulse"
              style={{ height: '7rem', background: 'var(--border-color)', opacity: 0.4 }}
            />
          ))
        ) : (
          phases.map((p) => (
            <div key={p._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      width: '2.5rem',
                      height: '2.5rem',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      background: isExpired(p.deadline) ? 'rgba(220, 38, 38, 0.12)' : 'rgba(2, 132, 199, 0.12)',
                    }}
                  >
                    <ListChecks
                      size={18}
                      style={{ color: isExpired(p.deadline) ? 'var(--danger)' : 'var(--success)' }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                      <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '1rem' }}>{p.name}</h3>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '6px',
                          background: 'var(--bg-secondary)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-color)',
                        }}
                      >
                        Phase {p.order}
                      </span>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          padding: '0.2rem 0.5rem',
                          borderRadius: '6px',
                          background: isExpired(p.deadline) ? 'rgba(220, 38, 38, 0.12)' : 'rgba(2, 132, 199, 0.12)',
                          color: isExpired(p.deadline) ? 'var(--danger)' : 'var(--success)',
                        }}
                      >
                        {isExpired(p.deadline) ? 'Deadline passed' : 'Upcoming'}
                      </span>
                    </div>
                    {p.description && (
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        {p.description}
                      </p>
                    )}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap',
                        fontSize: '0.8rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={12} /> {new Date(p.deadline).toLocaleDateString()}
                      </span>
                      <span>Max Marks: {p.maxMarks}</span>
                      <span>{p.project?.title || 'No project'}</span>
                    </div>
                  </div>
                </div>
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1rem',
                    borderRadius: 'var(--radius)',
                    border: '1.5px solid var(--border-color)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--primary)';
                    e.currentTarget.style.background = 'rgba(2, 132, 199, 0.04)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.background = 'var(--bg-secondary)';
                  }}
                >
                  <Upload size={14} /> Upload Sample
                  <input
                    type="file"
                    accept=".pdf"
                    style={{ display: 'none' }}
                    onChange={(e) => e.target.files[0] && handleUploadSample(p._id, e.target.files[0])}
                  />
                </label>
              </div>
            </div>
          ))
        )}
      </div>

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem',
              }}
            >
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 700 }}>Add Phase</h3>
              <button
                onClick={() => setShowAdd(false)}
                style={{
                  padding: '0.5rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--bg-secondary)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label
                  style={{
                    display: 'block',
                    color: 'var(--text-primary)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                  }}
                >
                  Phase Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label
                  style={{
                    display: 'block',
                    color: 'var(--text-primary)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                  }}
                >
                  Project
                </label>
                <select
                  required
                  value={form.projectId}
                  onChange={(e) => setForm({ ...form, projectId: e.target.value })}
                  className="input-field"
                >
                  <option value="">Select project</option>
                  {projects.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  style={{
                    display: 'block',
                    color: 'var(--text-primary)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                  }}
                >
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field"
                  style={{ resize: 'vertical', minHeight: '4rem' }}
                />
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1rem',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      color: 'var(--text-primary)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      marginBottom: '0.5rem',
                    }}
                  >
                    Deadline
                  </label>
                  <input
                    type="date"
                    required
                    value={form.deadline}
                    onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      color: 'var(--text-primary)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      marginBottom: '0.5rem',
                    }}
                  >
                    Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      color: 'var(--text-primary)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      marginBottom: '0.5rem',
                    }}
                  >
                    Max Marks
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.maxMarks}
                    onChange={(e) => setForm({ ...form, maxMarks: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                Add Phase
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

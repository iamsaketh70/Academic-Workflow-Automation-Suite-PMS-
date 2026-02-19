import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { Plus, Trash2, Edit2, X, FolderKanban } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', category: '' });

  const load = () => {
    adminAPI.getProjects().then(r => setProjects(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await adminAPI.updateProject(editId, form);
        toast.success('Project updated!');
      } else {
        await adminAPI.addProject(form);
        toast.success('Project created!');
      }
      setShowAdd(false);
      setEditId(null);
      setForm({ title: '', description: '', category: '' });
      load();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleEdit = (p) => {
    setForm({ title: p.title, description: p.description || '', category: p.category || '' });
    setEditId(p._id);
    setShowAdd(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    try { await adminAPI.deleteProject(id); toast.success('Project deleted'); load(); }
    catch { toast.error('Delete failed'); }
  };

  const statusConfig = {
    pending: { badge: 'badge-warning', label: 'Pending' },
    'in-progress': { badge: 'badge-warning', label: 'In Progress' },
    completed: { badge: 'badge-success', label: 'Completed' },
    evaluated: { badge: 'badge-success', label: 'Evaluated' },
  };

  return (
    <div style={{ padding: '2rem 0', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
              Project Titles
            </h1>
            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              {projects.length} projects
            </p>
          </div>
          <button
            onClick={() => { setForm({ title: '', description: '', category: '' }); setEditId(null); setShowAdd(true); }}
            className="btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Plus size={18} /> New Project
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {loading ? (
          [...Array(3)].map((_, i) => (
            <div key={i} className="card animate-pulse" style={{ minHeight: '180px' }} />
          ))
        ) : projects.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem' }}>
            <FolderKanban size={48} style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: 'block', marginLeft: 'auto', marginRight: 'auto' }} />
            <p className="font-semibold text-lg" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>No projects yet</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Create your first project to get started</p>
          </div>
        ) : projects.map((p) => (
          <div key={p._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem' }}>
              <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)', flex: 1 }}>
                {p.title}
              </h3>
              <span className={`badge ${statusConfig[p.status]?.badge || 'badge-warning'}`} style={{ flexShrink: 0 }}>
                {statusConfig[p.status]?.label || p.status}
              </span>
            </div>
            {p.description && (
              <p className="text-sm line-clamp-2" style={{ color: 'var(--text-secondary)', flex: 1 }}>
                {p.description}
              </p>
            )}
            {p.category && (
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ background: 'var(--bg-secondary)', color: 'var(--primary)', width: 'fit-content' }}
              >
                {p.category}
              </span>
            )}
            <div
              style={{
                display: 'flex',
                gap: '1rem',
                paddingTop: '1rem',
                marginTop: 'auto',
                borderTop: '1px solid var(--border-color)',
              }}
            >
              <button
                onClick={() => handleEdit(p)}
                className="btn-secondary"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.8125rem' }}
              >
                <Edit2 size={14} /> Edit
              </button>
              <button
                onClick={() => handleDelete(p._id)}
                className="btn-danger"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.8125rem' }}
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '480px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                {editId ? 'Edit' : 'New'} Project
              </h3>
              <button
                onClick={() => setShowAdd(false)}
                style={{
                  padding: '0.5rem',
                  borderRadius: 'var(--radius)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={20} style={{ color: 'var(--text-secondary)' }} />
              </button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label className="text-sm font-semibold block mb-2" style={{ color: 'var(--text-primary)' }}>
                  Project Title
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="input-field"
                  placeholder="Enter project title"
                />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-2" style={{ color: 'var(--text-primary)' }}>
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field"
                  placeholder="Brief description of the project"
                  style={{ resize: 'vertical', minHeight: '80px' }}
                />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-2" style={{ color: 'var(--text-primary)' }}>
                  Category
                </label>
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="input-field"
                  placeholder="e.g., Web Development, AI/ML"
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.875rem 1.5rem', marginTop: '0.5rem' }}>
                {editId ? 'Update' : 'Create'} Project
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { Plus, Trash2, UserMinus, X, Users } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ManageGroups() {
  const [groups, setGroups] = useState([]);
  const [projects, setProjects] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [unassigned, setUnassigned] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ batchName: '', projectId: '', studentIds: [], facultyId: '', year: new Date().getFullYear(), password: '' });

  const load = async () => {
    try {
      const [g, p, f, u] = await Promise.all([
        adminAPI.getGroups(), adminAPI.getProjects(), adminAPI.getFaculty(), adminAPI.getUnassignedStudents()
      ]);
      setGroups(g.data); setProjects(p.data); setFaculty(f.data); setUnassigned(u.data);
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (form.studentIds.length > 4) { toast.error('Max 4 students per group'); return; }
    try {
      await adminAPI.createGroup(form);
      toast.success('Group created!');
      setShowAdd(false);
      setForm({ batchName: '', projectId: '', studentIds: [], facultyId: '', year: new Date().getFullYear(), password: '' });
      load();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this group?')) return;
    try { await adminAPI.deleteGroup(id); toast.success('Group deleted'); load(); }
    catch { toast.error('Delete failed'); }
  };

  const handleRemoveStudent = async (groupId, studentId) => {
    try { await adminAPI.removeStudentFromGroup(groupId, studentId); toast.success('Student removed'); load(); }
    catch { toast.error('Failed'); }
  };

  const toggleStudent = (id) => {
    setForm(prev => ({
      ...prev,
      studentIds: prev.studentIds.includes(id)
        ? prev.studentIds.filter(s => s !== id)
        : prev.studentIds.length < 4 ? [...prev.studentIds, id] : prev.studentIds,
    }));
  };

  return (
    <div style={{ padding: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
        <div>
          <h1 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
            Project Groups
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>
            {groups.length} groups created
          </p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={18} /> Create Group
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {loading ? (
          [...Array(2)].map((_, i) => (
            <div key={i} className="card" style={{ minHeight: '220px', opacity: 0.6 }} />
          ))
        ) : groups.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem' }}>
            <Users size={48} style={{ color: 'var(--text-secondary)', marginBottom: '1rem', opacity: 0.6 }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 600 }}>No groups yet</p>
          </div>
        ) : groups.map((g) => (
          <div key={g._id} className="card">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>
                  {g.batchName}
                </h3>
                <p style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600 }}>
                  {g.project?.title || 'No project'}
                </p>
              </div>
              <button
                onClick={() => handleDelete(g._id)}
                style={{
                  padding: '0.5rem',
                  borderRadius: '8px',
                  color: 'var(--danger)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s',
                }}
                onMouseOver={(e) => { e.currentTarget.style.opacity = '0.8'; }}
                onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; }}
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div style={{
              padding: '0.875rem 1rem',
              borderRadius: '10px',
              background: 'var(--bg-secondary)',
              marginBottom: '1.25rem',
            }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.375rem' }}>
                Faculty Guide
              </p>
              <p style={{ color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 600 }}>
                {g.faculty?.name || 'Not assigned'}
              </p>
            </div>

            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                Students ({g.students?.length || 0}/4)
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {g.students?.map(s => (
                  <div
                    key={s._id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '10px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div
                        style={{
                          width: '2rem',
                          height: '2rem',
                          borderRadius: '50%',
                          background: 'var(--primary)',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                        }}
                      >
                        {s.name?.charAt(0)}
                      </div>
                      <span style={{ color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 500 }}>{s.name}</span>
                    </div>
                    <button
                      onClick={() => handleRemoveStudent(g._id, s._id)}
                      style={{
                        padding: '0.25rem',
                        color: 'var(--danger)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseOver={(e) => { e.currentTarget.style.opacity = '0.8'; }}
                      onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; }}
                    >
                      <UserMinus size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600, marginTop: '1rem' }}>
              Year: {g.year}
            </p>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 700 }}>Create Group</h3>
              <button
                onClick={() => setShowAdd(false)}
                style={{
                  padding: '0.5rem',
                  borderRadius: '8px',
                  color: 'var(--text-secondary)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Batch Name
                </label>
                <input
                  required
                  value={form.batchName}
                  onChange={(e) => setForm({ ...form, batchName: e.target.value })}
                  className="input-field"
                  placeholder="e.g., Batch A-2026"
                />
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Project
                </label>
                <select
                  required
                  value={form.projectId}
                  onChange={(e) => setForm({ ...form, projectId: e.target.value })}
                  className="input-field"
                >
                  <option value="">Select project</option>
                  {projects.map(p => <option key={p._id} value={p._id}>{p.title}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Faculty
                </label>
                <select
                  required
                  value={form.facultyId}
                  onChange={(e) => setForm({ ...form, facultyId: e.target.value })}
                  className="input-field"
                >
                  <option value="">Select faculty</option>
                  {faculty.map(f => <option key={f._id} value={f._id}>{f.name} ({f.department || 'N/A'})</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Students ({form.studentIds.length}/4)
                </label>
                <div
                  style={{
                    maxHeight: '10rem',
                    overflowY: 'auto',
                    padding: '0.75rem',
                    borderRadius: '10px',
                    border: '1.5px solid var(--border-color)',
                    background: 'var(--bg-primary)',
                  }}
                >
                  {unassigned.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textAlign: 'center', padding: '0.75rem' }}>
                      No unassigned students
                    </p>
                  ) : unassigned.map(s => (
                    <label
                      key={s._id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.5rem 0',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={form.studentIds.includes(s._id)}
                        onChange={() => toggleStudent(s._id)}
                        style={{ accentColor: 'var(--primary)' }}
                      />
                      <span style={{ color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 500 }}>
                        {s.name} <span style={{ color: 'var(--text-secondary)' }}>({s.rollNumber || s.email})</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                    Year
                  </label>
                  <input
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                    Batch Password
                  </label>
                  <input
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="input-field"
                    placeholder="Optional"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.875rem' }}>
                Create Group
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

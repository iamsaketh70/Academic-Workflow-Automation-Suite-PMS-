import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { Trash2, Search, X, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ManageFaculty() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', department: '' });

  const load = () => {
    adminAPI.getFaculty().then(r => setFaculty(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addFaculty(form);
      toast.success('Faculty added successfully!');
      setShowAdd(false);
      setForm({ name: '', email: '', password: '', phone: '', department: '' });
      load();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this faculty member?')) return;
    try { await adminAPI.deleteUser(id); toast.success('Faculty deleted'); load(); }
    catch { toast.error('Delete failed'); }
  };

  const filtered = faculty.filter(f =>
    f.name?.toLowerCase().includes(search.toLowerCase()) ||
    f.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>Manage Faculty</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {faculty.length} faculty members
          </p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2 !text-sm">
          <UserPlus size={15} /> Add Faculty
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="input-field pl-10" />
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr><th>Faculty</th><th>Email</th><th>Department</th><th>Phone</th><th></th></tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}><td colSpan={5}><div className="h-5 rounded animate-pulse" style={{ background: 'var(--border-color)', opacity: 0.3 }} /></td></tr>
              ))
            ) : filtered.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-16">
                <p className="font-medium text-sm" style={{ color: 'var(--text-secondary)' }}>No faculty found</p>
              </td></tr>
            ) : filtered.map((f) => (
              <tr key={f._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0"
                      style={{ background: 'var(--primary)' }}>
                      {f.name?.charAt(0)}
                    </div>
                    <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{f.name}</span>
                  </div>
                </td>
                <td className="text-sm" style={{ color: 'var(--text-secondary)' }}>{f.email}</td>
                <td><span className="badge badge-info text-sm">{f.department || '—'}</span></td>
                <td className="text-sm" style={{ color: 'var(--text-secondary)' }}>{f.phone || '—'}</td>
                <td>
                  <button onClick={() => handleDelete(f._id)}
                    className="p-2 rounded-lg transition-colors" style={{ color: 'var(--danger)' }}>
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Add New Faculty</h3>
              <button onClick={() => setShowAdd(false)} className="p-1.5 rounded-lg" style={{ color: 'var(--text-secondary)' }}><X size={18} /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              {[
                { key: 'name', label: 'Full Name', type: 'text', required: true },
                { key: 'email', label: 'Email Address', type: 'email', required: true },
                { key: 'password', label: 'Password', type: 'password' },
                { key: 'department', label: 'Department', type: 'text' },
                { key: 'phone', label: 'Phone Number', type: 'text' },
              ].map(({ key, label, type, required }) => (
                <div key={key}>
                  <label className="text-sm font-semibold mb-1.5 block" style={{ color: 'var(--text-primary)' }}>{label}</label>
                  <input type={type} required={required} value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="input-field" placeholder={key === 'password' ? 'Default: faculty123' : ''} />
                </div>
              ))}
              <button type="submit" className="btn-primary w-full !py-3 mt-2">Add Faculty</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

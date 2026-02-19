import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { Plus, Trash2, Search, X, Users, UserPlus, FileSpreadsheet } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', department: '', rollNumber: '' });
  const [csvText, setCsvText] = useState('');

  const loadStudents = () => {
    adminAPI.getStudents().then(r => setStudents(r.data)).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { loadStudents(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addStudent(form);
      toast.success('Student added');
      setShowAdd(false);
      setForm({ name: '', email: '', password: '', phone: '', department: '', rollNumber: '' });
      loadStudents();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleImport = async () => {
    try {
      const lines = csvText.trim().split('\n');
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const data = lines.slice(1).map(line => {
        const vals = line.split(',').map(v => v.trim());
        const obj = {};
        headers.forEach((h, i) => { obj[h] = vals[i]; });
        return obj;
      });
      const res = await adminAPI.importStudents(data);
      toast.success(res.data.message);
      setShowImport(false);
      setCsvText('');
      loadStudents();
    } catch { toast.error('Import failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this student?')) return;
    try { await adminAPI.deleteUser(id); toast.success('Deleted'); loadStudents(); }
    catch { toast.error('Delete failed'); }
  };

  const filtered = students.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>Students</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {students.length} registered
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowImport(true)} className="btn-secondary flex items-center gap-2 !text-sm">
            <FileSpreadsheet size={15} /> Import CSV
          </button>
          <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2 !text-sm">
            <UserPlus size={15} /> Add Student
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, or roll number..."
          className="input-field pl-10" />
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr><th>Student</th><th>Email</th><th>Roll No</th><th>Department</th><th>Phone</th><th></th></tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}><td colSpan={6}><div className="h-5 rounded animate-pulse" style={{ background: 'var(--border-color)', opacity: 0.3 }} /></td></tr>
              ))
            ) : filtered.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-16">
                <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>No students found</p>
              </td></tr>
            ) : filtered.map((s) => (
              <tr key={s._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0"
                      style={{ background: 'var(--primary)' }}>
                      {s.name?.charAt(0)}
                    </div>
                    <span className="font-semibold text-sm">{s.name}</span>
                  </div>
                </td>
                <td>{s.email}</td>
                <td><span className="badge badge-info">{s.rollNumber || '—'}</span></td>
                <td>{s.department || '—'}</td>
                <td>{s.phone || '—'}</td>
                <td>
                  <button onClick={() => handleDelete(s._id)}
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
              <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Add Student</h3>
              <button onClick={() => setShowAdd(false)} className="p-1.5 rounded-lg" style={{ color: 'var(--text-secondary)' }}><X size={18} /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              {[
                { key: 'name', label: 'Full Name', type: 'text', required: true },
                { key: 'email', label: 'Email', type: 'email', required: true },
                { key: 'password', label: 'Password', type: 'password' },
                { key: 'rollNumber', label: 'Roll Number', type: 'text' },
                { key: 'department', label: 'Department', type: 'text' },
                { key: 'phone', label: 'Phone', type: 'text' },
              ].map(({ key, label, type, required }) => (
                <div key={key}>
                  <label className="text-sm font-semibold mb-1.5 block" style={{ color: 'var(--text-primary)' }}>{label}</label>
                  <input type={type} required={required} value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="input-field" placeholder={key === 'password' ? 'Default: student123' : ''} />
                </div>
              ))}
              <button type="submit" className="btn-primary w-full !py-3 mt-2">Add Student</button>
            </form>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImport && (
        <div className="modal-overlay" onClick={() => setShowImport(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Import CSV</h3>
              <button onClick={() => setShowImport(false)} className="p-1.5 rounded-lg" style={{ color: 'var(--text-secondary)' }}><X size={18} /></button>
            </div>
            <p className="text-sm mb-4 p-3 rounded-lg" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
              Headers: <strong>name, email, password, rollNumber, department, phone</strong>
            </p>
            <textarea value={csvText} onChange={(e) => setCsvText(e.target.value)} rows={6}
              className="input-field font-mono text-sm"
              placeholder="name,email,password,rollNumber,department,phone" />
            <button onClick={handleImport} className="btn-primary w-full mt-4 !py-3">Import</button>
          </div>
        </div>
      )}
    </div>
  );
}

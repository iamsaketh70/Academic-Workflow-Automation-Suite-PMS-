import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyticsAPI } from '../../services/api';
import { Search, Users, UserCog, FolderKanban, FileText, X } from 'lucide-react';

const typeConfig = {
  student: { icon: Users, color: '#0284C7', label: 'Student' },
  faculty: { icon: UserCog, color: '#B45309', label: 'Faculty' },
  project: { icon: FolderKanban, color: '#0EA5E9', label: 'Project' },
  group: { icon: FileText, color: '#D97706', label: 'Group' },
};

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const navigate = useNavigate();
  const debounceRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => { if (open && inputRef.current) inputRef.current.focus(); }, [open]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.length < 2) { setResults([]); return; }
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await analyticsAPI.search(query);
        setResults(res.data.results || []);
      } catch { setResults([]); }
      setLoading(false);
    }, 300);
  }, [query]);

  const handleClick = (result) => {
    navigate(result.link);
    setOpen(false);
    setQuery('');
  };

  if (!open) {
    return (
      <button onClick={() => setOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
        style={{ color: 'var(--text-secondary)', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
        <Search size={13} />
        <span>Search...</span>
        <kbd className="ml-2 text-[10px] px-1.5 py-0.5 rounded font-mono" style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}>Ctrl+K</kbd>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]"
      style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) { setOpen(false); setQuery(''); } }}>
      <div ref={panelRef} className="w-full max-w-[520px] mx-4 rounded-2xl overflow-hidden animate-slide-in"
        style={{ background: 'var(--bg-primary)', boxShadow: '0 24px 80px rgba(0,0,0,0.2)', border: '1px solid var(--border-color)' }}>

        <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: '1px solid var(--border-color)' }}>
          <Search size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
          <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search students, faculty, projects, groups..."
            className="flex-1 text-sm font-medium bg-transparent outline-none"
            style={{ color: 'var(--text-primary)' }} />
          <button onClick={() => { setOpen(false); setQuery(''); }}
            className="p-1 rounded-md" style={{ color: 'var(--text-secondary)' }}>
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[320px] overflow-y-auto scrollbar-thin">
          {loading ? (
            <div className="py-12 text-center">
              <div className="animate-spin w-6 h-6 border-2 rounded-full mx-auto" style={{ borderColor: 'var(--border-color)', borderTopColor: 'var(--primary)' }} />
            </div>
          ) : results.length > 0 ? (
            results.map((r, i) => {
              const cfg = typeConfig[r.type] || typeConfig.student;
              const Icon = cfg.icon;
              return (
                <div key={i} onClick={() => handleClick(r)}
                  className="flex items-center gap-3 px-5 py-3 cursor-pointer transition-colors"
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(2,132,199,0.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <div className="shrink-0" style={{ width: '34px', height: '34px', borderRadius: '10px', background: `${cfg.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={15} style={{ color: cfg.color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="text-[13px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{r.title}</p>
                    <p className="text-[11px] truncate" style={{ color: 'var(--text-secondary)' }}>{r.subtitle}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md shrink-0"
                    style={{ background: `${cfg.color}12`, color: cfg.color }}>{cfg.label}</span>
                </div>
              );
            })
          ) : query.length >= 2 ? (
            <div className="py-12 text-center">
              <Search size={28} style={{ color: 'var(--border-color)', margin: '0 auto 8px' }} />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No results for "{query}"</p>
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Type at least 2 characters to search</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

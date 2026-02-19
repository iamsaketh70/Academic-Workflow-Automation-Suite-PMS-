import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, Menu, X, GraduationCap, ChevronDown } from 'lucide-react';
import NotificationPanel from './NotificationPanel';
import GlobalSearch from './GlobalSearch';

export default function Navbar({ onToggleSidebar, sidebarOpen }) {
  const { user, logout } = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const close = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setShowProfile(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <nav className="fixed top-0 right-0 z-20 h-16 max-lg:!left-0"
      style={{ left: '240px', background: 'var(--nav-bg)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: `1px solid var(--border-color)` }}>
      <div className="h-full flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button onClick={onToggleSidebar} className="lg:hidden p-2 rounded-lg"
            style={{ color: 'var(--text-secondary)' }}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="lg:hidden flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--gradient-primary)' }}>
              <GraduationCap size={16} color="white" />
            </div>
            <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>PMS</span>
          </div>
          <GlobalSearch />
        </div>

        <div className="flex items-center gap-2">
          <NotificationPanel />

          <div ref={menuRef} className="relative">
            <button onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: 'var(--gradient-primary)' }}>
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                <p className="text-[11px] capitalize" style={{ color: 'var(--text-secondary)' }}>{user?.role}</p>
              </div>
              <ChevronDown size={14} style={{ color: 'var(--text-secondary)' }} className="hidden md:block" />
            </button>

            {showProfile && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl py-1 z-50 animate-slide-in"
                style={{ background: 'var(--bg-primary)', border: `1px solid var(--border-color)`, boxShadow: '0 12px 40px rgba(0,0,0,0.1)' }}>
                <div className="px-4 py-3" style={{ borderBottom: `1px solid var(--border-color)` }}>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{user?.email}</p>
                </div>
                <button onClick={logout}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium"
                  style={{ color: 'var(--danger)' }}>
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

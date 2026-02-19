import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { notificationAPI } from '../../services/api';
import { Bell, Check, CheckCheck, Trash2, FileText, Users, Award, Clock, AlertCircle, Settings } from 'lucide-react';

const typeIcons = {
  report_submitted: FileText,
  report_evaluated: Award,
  phase_created: Clock,
  deadline_warning: AlertCircle,
  group_assigned: Users,
  marks_finalized: Award,
  system: Settings,
};

const typeColors = {
  report_submitted: '#0284C7',
  report_evaluated: '#B45309',
  phase_created: '#0EA5E9',
  deadline_warning: '#DC2626',
  group_assigned: '#0369A1',
  marks_finalized: '#D97706',
  system: '#64748B',
};

export default function NotificationPanel() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({ notifications: [], unreadCount: 0 });
  const [loading, setLoading] = useState(false);
  const panelRef = useRef(null);
  const navigate = useNavigate();

  const fetch = async () => {
    try {
      const res = await notificationAPI.getAll();
      setData(res.data);
    } catch {}
  };

  useEffect(() => { fetch(); const i = setInterval(fetch, 30000); return () => clearInterval(i); }, []);

  useEffect(() => {
    const close = (e) => { if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const markRead = async (id) => {
    await notificationAPI.markRead(id);
    setData(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => n._id === id ? { ...n, read: true } : n),
      unreadCount: Math.max(0, prev.unreadCount - 1),
    }));
  };

  const markAllRead = async () => {
    await notificationAPI.markAllRead();
    setData(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => ({ ...n, read: true })),
      unreadCount: 0,
    }));
  };

  const handleClick = (notif) => {
    if (!notif.read) markRead(notif._id);
    if (notif.link) navigate(notif.link);
    setOpen(false);
  };

  const timeAgo = (date) => {
    const s = Math.floor((Date.now() - new Date(date)) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return `${Math.floor(s / 60)}m ago`;
    if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
    return `${Math.floor(s / 86400)}d ago`;
  };

  return (
    <div ref={panelRef} className="relative">
      <button onClick={() => { setOpen(!open); if (!open) fetch(); }}
        className="p-2 rounded-lg relative transition-colors"
        style={{ color: 'var(--text-secondary)' }}>
        <Bell size={17} />
        {data.unreadCount > 0 && (
          <div className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1"
            style={{ background: 'linear-gradient(135deg, #DC2626, #B91C1C)', fontSize: '10px', fontWeight: 700, color: 'white' }}>
            {data.unreadCount > 9 ? '9+' : data.unreadCount}
          </div>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-[380px] max-h-[480px] rounded-2xl z-50 animate-slide-in overflow-hidden"
          style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>

          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Notifications</h3>
              {data.unreadCount > 0 && (
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{data.unreadCount} unread</p>
              )}
            </div>
            {data.unreadCount > 0 && (
              <button onClick={markAllRead} className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                style={{ color: 'var(--primary)', background: 'rgba(2,132,199,0.08)' }}>
                <CheckCheck size={13} /> Mark all read
              </button>
            )}
          </div>

          <div className="overflow-y-auto scrollbar-thin" style={{ maxHeight: '380px' }}>
            {data.notifications.length === 0 ? (
              <div className="py-16 text-center">
                <Bell size={32} style={{ color: 'var(--border-color)', margin: '0 auto 12px' }} />
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No notifications yet</p>
              </div>
            ) : (
              data.notifications.map((n) => {
                const Icon = typeIcons[n.type] || Bell;
                const color = typeColors[n.type] || '#64748B';
                return (
                  <div key={n._id} onClick={() => handleClick(n)}
                    className="flex gap-3 px-5 py-3.5 cursor-pointer transition-colors"
                    style={{ background: n.read ? 'transparent' : 'rgba(2,132,199,0.03)', borderBottom: '1px solid var(--border-color)' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(2,132,199,0.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = n.read ? 'transparent' : 'rgba(2,132,199,0.03)'}>
                    <div className="shrink-0 mt-0.5" style={{ width: '34px', height: '34px', borderRadius: '10px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={15} style={{ color }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[13px] font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>{n.title}</p>
                        {!n.read && <div className="w-2 h-2 rounded-full shrink-0 mt-1.5" style={{ background: 'var(--primary)' }} />}
                      </div>
                      <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{n.message}</p>
                      <p className="text-[10px] mt-1 font-medium" style={{ color: 'var(--text-secondary)', opacity: 0.7 }}>{timeAgo(n.createdAt)}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

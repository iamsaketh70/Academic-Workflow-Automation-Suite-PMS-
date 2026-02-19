import { useState, useRef, useEffect } from 'react';
import { aiAPI } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';
import { MessageCircle, Send, X, Eye, Wand2, RotateCcw, MapPin, Moon, Sun, Waves, Palette } from 'lucide-react';

const quickActions = [
  { label: 'Dark', cmd: 'dark mode', icon: Moon },
  { label: 'Ocean', cmd: 'ocean theme', icon: Waves },
  { label: 'Sunset', cmd: 'sunset theme', icon: Sun },
  { label: 'Rose', cmd: 'rose theme', icon: Palette },
  { label: 'Colorblind', cmd: 'colorblind mode', icon: Eye },
  { label: 'Glass', cmd: 'glassmorphism', icon: Wand2 },
  { label: 'Find', cmd: 'show all components', icon: MapPin },
  { label: 'Reset', cmd: 'reset', icon: RotateCcw },
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I can customize this entire website.\n\nTry:\n- "dark mode"\n- "ocean theme"\n- "change color to pink"\n- "where is the sidebar?"' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const { applyTheme, resetTheme } = useTheme();

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async (message) => {
    const msg = message || input.trim();
    if (!msg) return;
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await aiAPI.sendCommand(msg);
      if ((data.type === 'themeChange' || data.type === 'effectChange') && data.data?.variables) {
        applyTheme(data.data.variables);
      } else if (data.type === 'reset') {
        resetTheme();
      }
      let text = data.response;
      if (data.type === 'componentList' && data.data) {
        text = data.data.map(c => `${c.name} — ${c.location}\n${c.description}`).join('\n\n');
      }
      setMessages(prev => [...prev, { role: 'bot', text }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Something went wrong. Please try again.' }]);
    } finally { setLoading(false); }
  };

  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };

  const renderText = (text) => text.split('\n').map((line, j) => (
    <span key={j}>
      {line.split(/(\*\*.*?\*\*)/).map((part, k) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={k} style={{ fontWeight: 600 }}>{part.slice(2, -2)}</strong>
          : part
      )}
      {j < text.split('\n').length - 1 && <br />}
    </span>
  ));

  return (
    <>
      <button onClick={() => setOpen(!open)}
        className="fixed z-50 flex items-center justify-center transition-all duration-200 hover:scale-105"
        style={{ bottom: '32px', right: '32px', width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #0284C7, #B45309)', boxShadow: '0 8px 28px rgba(2, 132, 199, 0.35)' }}>
        {open ? <X size={22} color="white" /> : <MessageCircle size={22} color="white" />}
      </button>

      {open && (
        <div className="fixed z-50"
          style={{ bottom: '100px', right: '32px', width: '380px', maxWidth: 'calc(100vw - 32px)', borderRadius: '20px', overflow: 'hidden', background: 'var(--bg-primary)', border: `1px solid var(--border-color)`, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>

          {/* Header */}
          <div style={{ padding: '18px 22px', background: 'linear-gradient(135deg, #0C4A6E, #0284C7, #B45309)' }}>
            <div className="flex items-center" style={{ gap: '14px' }}>
              <div className="flex items-center justify-center shrink-0"
                style={{ width: '42px', height: '42px', borderRadius: '14px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
                <Palette size={18} color="white" />
              </div>
              <div style={{ flex: 1 }}>
                <div className="font-bold text-white" style={{ fontSize: '15px' }}>AI Design Assistant</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', marginTop: '3px' }}>Customize themes in real-time</div>
              </div>
              <div className="flex items-center shrink-0" style={{ gap: '6px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7DD3FC' }} />
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)' }}>Live</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="scrollbar-thin" style={{ height: '280px', overflowY: 'auto', padding: '22px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{
                    maxWidth: '85%',
                    padding: '14px 18px',
                    borderRadius: '16px',
                    fontSize: '13px',
                    lineHeight: '1.7',
                    background: msg.role === 'user' ? 'linear-gradient(135deg, #0284C7, #0369A1)' : 'var(--bg-secondary)',
                    color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                    border: msg.role === 'user' ? 'none' : `1px solid var(--border-color)`,
                  }}>
                    {renderText(msg.text)}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{ padding: '14px 18px', borderRadius: '16px', background: 'var(--bg-secondary)', border: `1px solid var(--border-color)` }}>
                    <div className="flex" style={{ gap: '6px' }}>
                      {[0,1,2].map(i => (
                        <div key={i} className="animate-bounce"
                          style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', animationDelay: `${i*150}ms` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ padding: '14px 22px', borderTop: `1px solid var(--border-color)` }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {quickActions.map(({ label, cmd, icon: Icon }) => (
                <button key={label} onClick={() => send(cmd)} disabled={loading}
                  className="disabled:opacity-40"
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
                    padding: '10px 4px', borderRadius: '12px', fontSize: '10px', fontWeight: 600,
                    color: 'var(--text-secondary)', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}>
                  <Icon size={14} style={{ color: 'var(--primary)' }} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div style={{ padding: '14px 22px', borderTop: `1px solid var(--border-color)` }}>
            <div className="flex" style={{ gap: '10px' }}>
              <input value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey} placeholder="Type a command..." disabled={loading}
                className="input-field"
                style={{ flex: 1, fontSize: '13px', padding: '12px 16px' }} />
              <button onClick={() => send()} disabled={loading || !input.trim()}
                className="disabled:opacity-30 shrink-0 flex items-center justify-center"
                style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'linear-gradient(135deg, #0284C7, #0EA5E9)', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(2,132,199,0.25)' }}>
                <Send size={16} color="white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

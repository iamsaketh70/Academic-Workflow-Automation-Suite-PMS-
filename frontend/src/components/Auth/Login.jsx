import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { GraduationCap, Mail, Lock, Eye, EyeOff, Shield, BookOpen, Users, ArrowRight, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const roles = ['admin', 'faculty', 'student'];
const roleConfig = {
  admin: { icon: Shield, tagline: 'Administrator', desc: 'Full system control & management' },
  faculty: { icon: BookOpen, tagline: 'Faculty Portal', desc: 'Evaluate reports & guide batches' },
  student: { icon: Users, tagline: 'Student Portal', desc: 'Submit reports & track progress' },
};

export default function Login() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const current = roles[roleIndex];
  const config = roleConfig[current];
  const RoleIcon = config.icon;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(email, password);
      toast.success(`Welcome, ${data.name}!`);
      navigate(`/${data.role}/dashboard`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 30%, #38BDF8 55%, #92400E 80%, #B45309 100%)' }}>

      {/* Left Panel */}
      <div className="hidden lg:flex" style={{ width: '50%', alignItems: 'center', justifyContent: 'center', padding: '48px 64px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '60px', left: '60px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: '80px', right: '40px', width: '130px', height: '130px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />

        <div style={{ maxWidth: '440px', position: 'relative', zIndex: 1, color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '40px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <GraduationCap size={24} color="white" strokeWidth={1.5} />
            </div>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '2px' }}>PMS Portal</span>
          </div>

          <h1 style={{ fontSize: '42px', fontWeight: 800, lineHeight: 1.15, marginBottom: '24px', letterSpacing: '-0.02em' }}>
            Project<br />Management<br />System
          </h1>

          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: '40px', maxWidth: '360px' }}>
            Streamline your graduating student progress monitoring with our intelligent platform.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '40px' }}>
            {['Real-time project tracking & evaluation', 'Phase-wise report submission & feedback', 'AI-powered theme & accessibility controls'].map((text) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle size={16} style={{ color: '#7DD3FC', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 500 }}>{text}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '40px' }}>
            {[{ num: '500+', label: 'Students' }, { num: '120+', label: 'Projects' }, { num: '98%', label: 'Success' }].map(({ num, label }) => (
              <div key={label}>
                <div style={{ fontSize: '22px', fontWeight: 800 }}>{num}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: '2px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
        className="lg:!w-1/2">
        <div style={{
          width: '100%', maxWidth: '440px', background: 'white', borderRadius: '24px',
          padding: '36px 36px 32px', boxShadow: '0 32px 80px rgba(0,0,0,0.2)',
        }}>

          {/* Logo + Heading combined */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'linear-gradient(135deg, #0284C7, #92400E)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <GraduationCap size={18} color="white" />
            </div>
            <span style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>PMS Portal</span>
          </div>

          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#111827', letterSpacing: '-0.02em', marginTop: '18px', marginBottom: '4px' }}>
            Welcome back
          </h2>
          <p style={{ fontSize: '13px', color: '#9CA3AF', marginBottom: '22px' }}>
            Sign in to your account to continue
          </p>

          {/* Role Tabs */}
          <div style={{ display: 'flex', gap: '4px', padding: '4px', borderRadius: '12px', background: '#F3F4F6', marginBottom: '18px' }}>
            {roles.map((r, i) => {
              const Icon = roleConfig[r].icon;
              const active = i === roleIndex;
              return (
                <button key={r} onClick={() => setRoleIndex(i)}
                  style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                    padding: '9px 0', borderRadius: '9px', fontSize: '12px', fontWeight: 600, border: 'none', cursor: 'pointer',
                    background: active ? 'linear-gradient(135deg, #0284C7, #0EA5E9)' : 'transparent',
                    color: active ? 'white' : '#6B7280',
                    boxShadow: active ? '0 3px 12px rgba(2, 132, 199, 0.3)' : 'none',
                    transition: 'all 0.2s',
                  }}>
                  <Icon size={13} />
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              );
            })}
          </div>

          {/* Role Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderRadius: '12px', background: '#F0F9FF', border: '1px solid #BAE6FD', marginBottom: '22px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0284C7, #0EA5E9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <RoleIcon size={16} color="white" />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>{config.tagline}</div>
              <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '2px' }}>{config.desc}</div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '32px', height: '32px', borderRadius: '8px', background: '#F0F9FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={14} style={{ color: '#0284C7' }} />
                </div>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder={`${current}@pms.com`}
                  style={{
                    width: '100%', padding: '12px 14px 12px 54px',
                    border: '2px solid #E5E7EB', borderRadius: '12px',
                    fontSize: '13px', fontWeight: 500, background: '#FAFAFA', color: '#111827',
                    outline: 'none', transition: 'border-color 0.2s, background 0.2s',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#0284C7'; e.target.style.background = '#FFFFFF'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#E5E7EB'; e.target.style.background = '#FAFAFA'; }}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '22px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '32px', height: '32px', borderRadius: '8px', background: '#F0F9FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Lock size={14} style={{ color: '#0284C7' }} />
                </div>
                <input type={showPw ? 'text' : 'password'} required value={password}
                  onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password"
                  style={{
                    width: '100%', padding: '12px 48px 12px 54px',
                    border: '2px solid #E5E7EB', borderRadius: '12px',
                    fontSize: '13px', fontWeight: 500, background: '#FAFAFA', color: '#111827',
                    outline: 'none', transition: 'border-color 0.2s, background 0.2s',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#0284C7'; e.target.style.background = '#FFFFFF'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#E5E7EB'; e.target.style.background = '#FAFAFA'; }}
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', padding: '4px', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              style={{
                width: '100%', padding: '13px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg, #0284C7, #0EA5E9)', color: 'white',
                fontSize: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                boxShadow: '0 6px 20px rgba(2, 132, 199, 0.3)', opacity: loading ? 0.6 : 1, transition: 'all 0.2s',
              }}>
              {loading ? (
                <svg className="animate-spin" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24"><circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              ) : (
                <>Sign In <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          {/* Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '20px' }}>
            <a href="/forgot-password" style={{ fontSize: '12px', fontWeight: 600, color: '#0284C7', textDecoration: 'none' }}>
              Forgot password?
            </a>
            <div style={{ display: 'flex', gap: '5px' }}>
              {roles.map((_, i) => (
                <div key={i} style={{ height: '5px', borderRadius: '3px', transition: 'all 0.3s', width: i === roleIndex ? '20px' : '7px', background: i === roleIndex ? '#0284C7' : '#E5E7EB' }} />
              ))}
            </div>
          </div>

          <p style={{ fontSize: '10px', textAlign: 'center', color: '#9CA3AF', marginTop: '20px' }}>
            &copy; {new Date().getFullYear()} Project Management System
          </p>
        </div>
      </div>
    </div>
  );
}

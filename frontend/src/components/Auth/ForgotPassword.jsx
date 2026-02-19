import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../../services/api';
import { Mail, ArrowLeft, GraduationCap, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.forgotPassword(email);
      setSent(true);
      toast.success('Reset email sent!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8"
      style={{ background: 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 30%, #38BDF8 55%, #92400E 80%, #B45309 100%)' }}>
      <div style={{ width: '100%', maxWidth: '460px', background: 'white', borderRadius: '28px', padding: '52px 44px', boxShadow: '0 32px 80px rgba(0,0,0,0.2)' }}>

        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #0284C7, #92400E)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '28px' }}>
            <GraduationCap size={26} color="white" />
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#111827', marginBottom: '12px' }}>Reset Password</h1>
          <p style={{ fontSize: '15px', color: '#9CA3AF' }}>We'll send you a reset link to your email</p>
        </div>

        {sent ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #0284C7, #0EA5E9)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '28px' }}>
              <CheckCircle size={24} color="white" />
            </div>
            <h2 style={{ fontSize: '22px', fontWeight: 700, color: '#111827', marginBottom: '12px' }}>Email Sent!</h2>
            <p style={{ fontSize: '14px', color: '#9CA3AF', marginBottom: '36px' }}>Check your inbox for the reset link.</p>
            <Link to="/login"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '14px 28px', borderRadius: '14px',
                background: 'linear-gradient(135deg, #0284C7, #0EA5E9)', color: 'white', fontWeight: 700, fontSize: '14px',
                textDecoration: 'none', boxShadow: '0 8px 24px rgba(2,132,199,0.3)',
              }}>
              <ArrowLeft size={16} /> Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '32px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '10px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', borderRadius: '10px', background: '#F0F9FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={16} style={{ color: '#0284C7' }} />
                </div>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  style={{
                    width: '100%', padding: '16px 18px 16px 62px',
                    border: '2px solid #E5E7EB', borderRadius: '14px',
                    fontSize: '14px', fontWeight: 500, background: '#FAFAFA', color: '#111827',
                    outline: 'none', transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#0284C7'; e.target.style.background = '#FFFFFF'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#E5E7EB'; e.target.style.background = '#FAFAFA'; }}
                />
              </div>
            </div>

            <button type="submit" disabled={loading}
              style={{
                width: '100%', padding: '16px', borderRadius: '14px', border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg, #0284C7, #0EA5E9)', color: 'white',
                fontSize: '15px', fontWeight: 700, boxShadow: '0 8px 24px rgba(2,132,199,0.3)',
                opacity: loading ? 0.6 : 1, marginBottom: '28px',
              }}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>

            <Link to="/login"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: '#0284C7', textDecoration: 'none' }}>
              <ArrowLeft size={15} /> Back to Login
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}

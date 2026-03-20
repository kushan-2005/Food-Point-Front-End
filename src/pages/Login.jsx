import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ useremail: '', userpassword: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.useremail || !form.userpassword) {
      alert('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:9000/auth/login', form);
      if (res.data.success) {
        localStorage.setItem('mytoken', res.data.token);
        navigate('/');
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      alert(error.response ? error.response.data.message : 'Server Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      {/* Left Panel */}
      <div style={s.left}>
        <div style={s.brand}>
          <span style={s.brandIcon}>🍔</span>
          <span style={s.brandName}>FOOD-POINT</span>
        </div>
        <h1 style={s.heroText}>Delicious food,<br />delivered fast.</h1>
        <p style={s.heroSub}>Order from hundreds of categories and get your meal delivered fresh to your door.</p>
        <div style={s.features}>
          <div style={s.feat}><span>⚡</span> Fast Delivery</div>
          <div style={s.feat}><span>🔒</span> Secure Payments</div>
          <div style={s.feat}><span>🌟</span> Top Rated</div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={s.right}>
        <div style={s.card}>
          <button style={s.backBtn} onClick={() => navigate('/')}>← Back to Home</button>

          <h2 style={s.title}>Welcome Back!</h2>
          <p style={s.subtitle}>Sign in to your FOOD-POINT account</p>

          <div style={s.formGroup}>
            <label style={s.label}>📧 Email Address</label>
            <input
              style={s.input}
              type="email"
              name="useremail"
              placeholder="you@example.com"
              value={form.useremail}
              onChange={handleChange}
            />
          </div>

          <div style={s.formGroup}>
            <label style={s.label}>🔒 Password</label>
            <div style={s.passWrap}>
              <input
                style={{ ...s.input, paddingRight: 44 }}
                type={showPass ? 'text' : 'password'}
                name="userpassword"
                placeholder="Enter your password"
                value={form.userpassword}
                onChange={handleChange}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              />
              <button style={s.eyeBtn} onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button style={{ ...s.submitBtn, opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
            {loading ? '⏳ Signing in...' : 'Sign In →'}
          </button>

          <div style={s.divider}><span>or</span></div>

          <p style={s.switchText}>
            Don't have an account?{' '}
            <span style={s.link} onClick={() => navigate('/myregister')}>Create one here</span>
          </p>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    fontFamily: "'Inter','Segoe UI',sans-serif",
  },
  left: {
    flex: 1,
    background: 'linear-gradient(145deg, #ff5733 0%, #c0392b 60%, #922b21 100%)',
    padding: '60px 48px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    color: '#fff',
    minWidth: 0,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 },
  brandIcon: { fontSize: 32 },
  brandName: { fontSize: 22, fontWeight: 800, letterSpacing: 3 },
  heroText: { fontSize: 42, fontWeight: 800, lineHeight: 1.2, margin: '0 0 16px' },
  heroSub: { fontSize: 16, opacity: 0.85, lineHeight: 1.7, maxWidth: 360, margin: '0 0 36px' },
  features: { display: 'flex', gap: 16, flexWrap: 'wrap' },
  feat: {
    display: 'flex', alignItems: 'center', gap: 8,
    background: 'rgba(255,255,255,0.15)', borderRadius: 30,
    padding: '10px 18px', fontSize: 14, fontWeight: 600,
  },
  right: {
    flex: 1,
    background: '#f8fafc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 24px',
    minWidth: 320,
  },
  card: {
    background: '#fff',
    borderRadius: 24,
    padding: '40px 36px',
    width: '100%',
    maxWidth: 420,
    boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
  },
  backBtn: {
    background: 'none', border: 'none', color: '#64748b',
    cursor: 'pointer', fontSize: 14, fontWeight: 600,
    padding: 0, marginBottom: 24,
  },
  title: { margin: '0 0 6px', fontSize: 28, fontWeight: 800, color: '#0f172a' },
  subtitle: { margin: '0 0 28px', color: '#64748b', fontSize: 15 },
  formGroup: { marginBottom: 18 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 7 },
  input: {
    width: '100%', padding: '13px 16px', borderRadius: 12,
    border: '2px solid #e2e8f0', fontSize: 15, outline: 'none',
    boxSizing: 'border-box', color: '#0f172a', transition: 'border 0.2s',
    fontFamily: 'inherit',
  },
  passWrap: { position: 'relative' },
  eyeBtn: {
    position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
    background: 'none', border: 'none', cursor: 'pointer', fontSize: 18,
  },
  submitBtn: {
    width: '100%', padding: '15px', marginTop: 6,
    background: 'linear-gradient(135deg,#ff5733,#c0392b)',
    color: '#fff', border: 'none', borderRadius: 12,
    fontSize: 16, fontWeight: 700, cursor: 'pointer',
    boxShadow: '0 4px 16px rgba(255,87,51,0.35)',
    letterSpacing: 0.5,
  },
  divider: {
    textAlign: 'center', margin: '20px 0', position: 'relative',
    color: '#94a3b8', fontSize: 13,
  },
  switchText: { textAlign: 'center', color: '#64748b', fontSize: 14, margin: 0 },
  link: { color: '#ff5733', fontWeight: 700, cursor: 'pointer' },
};

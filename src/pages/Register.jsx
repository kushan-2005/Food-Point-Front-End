import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', useremail: '', userphone: '', userpassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.username || !form.useremail || !form.userphone || !form.userpassword) {
      alert('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:9000/auth/register', form);
      if (res.data.success) {
        alert('Registered Successfully! Please login.');
        navigate('/mylogin');
      } else {
        alert(res.data.message || 'Registration failed');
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
        <h1 style={s.heroText}>Join thousands<br />of food lovers!</h1>
        <p style={s.heroSub}>Create your free account and start ordering delicious food from your favorite categories.</p>
        <div style={s.steps}>
          <div style={s.step}><span style={s.stepNum}>1</span> Sign up for free</div>
          <div style={s.step}><span style={s.stepNum}>2</span> Browse categories</div>
          <div style={s.step}><span style={s.stepNum}>3</span> Place your order</div>
          <div style={s.step}><span style={s.stepNum}>4</span> Enjoy your meal!</div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={s.right}>
        <div style={s.card}>
          <button style={s.backBtn} onClick={() => navigate('/')}>← Back to Home</button>

          <h2 style={s.title}>Create Account</h2>
          <p style={s.subtitle}>Start your food journey with FOOD-POINT</p>

          <div style={s.row}>
            <div style={{ ...s.formGroup, flex: 1 }}>
              <label style={s.label}>👤 Full Name</label>
              <input style={s.input} name="username" placeholder="John Doe" value={form.username} onChange={handleChange} />
            </div>
            <div style={{ ...s.formGroup, flex: 1 }}>
              <label style={s.label}>📞 Phone</label>
              <input style={s.input} name="userphone" placeholder="+91 98765 43210" value={form.userphone} onChange={handleChange} />
            </div>
          </div>

          <div style={s.formGroup}>
            <label style={s.label}>📧 Email Address</label>
            <input style={s.input} type="email" name="useremail" placeholder="you@example.com" value={form.useremail} onChange={handleChange} />
          </div>

          <div style={s.formGroup}>
            <label style={s.label}>🔒 Password</label>
            <div style={s.passWrap}>
              <input
                style={{ ...s.input, paddingRight: 44 }}
                type={showPass ? 'text' : 'password'}
                name="userpassword"
                placeholder="Create a strong password"
                value={form.userpassword}
                onChange={handleChange}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              />
              <button style={s.eyeBtn} onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <p style={s.terms}>
            By registering, you agree to our{' '}
            <span style={s.link}>Terms of Service</span> and{' '}
            <span style={s.link}>Privacy Policy</span>.
          </p>

          <button style={{ ...s.submitBtn, opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
            {loading ? '⏳ Creating account...' : 'Create Account →'}
          </button>

          <p style={s.switchText}>
            Already have an account?{' '}
            <span style={s.linkBold} onClick={() => navigate('/mylogin')}>Sign in here</span>
          </p>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', display: 'flex', fontFamily: "'Inter','Segoe UI',sans-serif" },
  left: {
    flex: 1,
    background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    padding: '60px 48px',
    display: 'flex', flexDirection: 'column', justifyContent: 'center',
    color: '#fff', minWidth: 0,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 },
  brandIcon: { fontSize: 32 },
  brandName: { fontSize: 22, fontWeight: 800, letterSpacing: 3 },
  heroText: { fontSize: 40, fontWeight: 800, lineHeight: 1.2, margin: '0 0 16px' },
  heroSub: { fontSize: 15, opacity: 0.8, lineHeight: 1.7, maxWidth: 360, margin: '0 0 36px' },
  steps: { display: 'flex', flexDirection: 'column', gap: 14 },
  step: { display: 'flex', alignItems: 'center', gap: 14, fontSize: 15, fontWeight: 600 },
  stepNum: {
    width: 32, height: 32, borderRadius: '50%',
    background: '#ff5733', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontWeight: 800, fontSize: 14, flexShrink: 0,
  },
  right: {
    flex: 1.2, background: '#f8fafc',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '40px 24px', minWidth: 320,
  },
  card: {
    background: '#fff', borderRadius: 24,
    padding: '36px 36px', width: '100%', maxWidth: 480,
    boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
  },
  backBtn: {
    background: 'none', border: 'none', color: '#64748b',
    cursor: 'pointer', fontSize: 14, fontWeight: 600, padding: 0, marginBottom: 20,
  },
  title: { margin: '0 0 6px', fontSize: 26, fontWeight: 800, color: '#0f172a' },
  subtitle: { margin: '0 0 24px', color: '#64748b', fontSize: 14 },
  row: { display: 'flex', gap: 14 },
  formGroup: { marginBottom: 16 },
  label: { display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 },
  input: {
    width: '100%', padding: '12px 14px', borderRadius: 10,
    border: '2px solid #e2e8f0', fontSize: 14, outline: 'none',
    boxSizing: 'border-box', color: '#0f172a', fontFamily: 'inherit',
  },
  passWrap: { position: 'relative' },
  eyeBtn: {
    position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
    background: 'none', border: 'none', cursor: 'pointer', fontSize: 16,
  },
  terms: { fontSize: 12, color: '#94a3b8', margin: '0 0 16px' },
  link: { color: '#ff5733', cursor: 'pointer' },
  submitBtn: {
    width: '100%', padding: '14px', marginBottom: 14,
    background: 'linear-gradient(135deg,#ff5733,#c0392b)',
    color: '#fff', border: 'none', borderRadius: 12,
    fontSize: 15, fontWeight: 700, cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(255,87,51,0.35)',
    letterSpacing: 0.5,
  },
  switchText: { textAlign: 'center', color: '#64748b', fontSize: 13, margin: 0 },
  linkBold: { color: '#ff5733', fontWeight: 700, cursor: 'pointer' },
};

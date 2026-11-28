import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { MdEmail, MdLock, MdPerson, MdPhone, MdVolunteerActivism, MdLogin, MdPersonAdd } from 'react-icons/md';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('citizen');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    await new Promise(r => setTimeout(r, 1000));
    toast.success(mode === 'login' ? 'Welcome back!' : 'Account created successfully!');
  };

  return (
    <div style={{
      minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, var(--blue) 0%, #0D2347 100%)', padding: '60px 20px'
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 440px', gap: 0, maxWidth: 920, width: '100%', borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.4)' }}>
        {/* Left panel */}
        <div style={{
          background: 'linear-gradient(160deg, var(--saffron) 0%, var(--saffron-dark) 100%)',
          padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'center', color: '#fff'
        }}>
          <MdVolunteerActivism style={{ fontSize: 48, marginBottom: 20 }} />
          <h2 style={{ color: '#fff', fontSize: 28, marginBottom: 12 }}>Join SevaSetu</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
            सेवासेतु में शामिल हों — Be part of India's largest civic emergency response network.
          </p>
          {['Instant emergency alerts', 'Verified volunteer network', 'AI-powered urgency matching', 'Real-time location tracking'].map(f => (
            <div key={f} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14 }}>
              <span style={{ color: '#fff' }}>✓</span> {f}
            </div>
          ))}
        </div>

        {/* Right form */}
        <div style={{ background: '#fff', padding: 44 }}>
          <div className="tab-list" style={{ marginBottom: 28, width: '100%' }}>
            <button className={`tab-btn ${mode === 'login' ? 'active' : ''}`} style={{ flex: 1 }} onClick={() => setMode('login')}>Login</button>
            <button className={`tab-btn ${mode === 'register' ? 'active' : ''}`} style={{ flex: 1 }} onClick={() => setMode('register')}>Register</button>
          </div>

          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">I want to register as</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {['citizen', 'volunteer'].map(r => (
                  <button key={r} onClick={() => setRole(r)} style={{
                    padding: '12px', borderRadius: 10, textTransform: 'capitalize',
                    border: `2px solid ${role === r ? 'var(--saffron)' : 'var(--gray-100)'}`,
                    background: role === r ? 'var(--saffron-pale)' : '#fff',
                    color: role === r ? 'var(--saffron-dark)' : 'var(--gray-600)',
                    fontWeight: 600, fontSize: 14, cursor: 'pointer'
                  }}>{r}</button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={submit}>
            {mode === 'register' && (
              <div className="form-group">
                <label className="form-label"><MdPerson style={{ verticalAlign: -2 }} /> Full Name</label>
                <input className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
              </div>
            )}
            <div className="form-group">
              <label className="form-label"><MdEmail style={{ verticalAlign: -2 }} /> Email</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
            </div>
            {mode === 'register' && (
              <div className="form-group">
                <label className="form-label"><MdPhone style={{ verticalAlign: -2 }} /> Phone Number</label>
                <input className="form-input" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required />
              </div>
            )}
            <div className="form-group">
              <label className="form-label"><MdLock style={{ verticalAlign: -2 }} /> Password</label>
              <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
            </div>
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
              {mode === 'login' ? <><MdLogin /> Login</> : <><MdPersonAdd /> Create Account</>}
            </button>
          </form>
          <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--gray-400)', marginTop: 20 }}>
            By continuing, you agree to SevaSetu's Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

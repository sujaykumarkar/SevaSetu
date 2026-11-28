import React, { useState } from 'react';
import toast from 'react-hot-toast';

const TASK_TYPES = [
  { id: 'medicine',  label: 'Medicine Pickup',      color: '#1A7A4A', emoji: '💊' },
  { id: 'grocery',   label: 'Grocery Shopping',     color: '#D4870A', emoji: '🛒' },
  { id: 'hospital',  label: 'Hospital Visit',        color: '#C0392B', emoji: '🏥' },
  { id: 'company',   label: 'Companionship Visit',  color: '#2457A7', emoji: '🤝' },
  { id: 'checkin',   label: 'Daily Welfare Call',   color: '#8E44AD', emoji: '📞' },
];

const ACTIVE_REQUESTS = [
  { name: 'Smt. Lakshmi Devi', age: 78, task: 'Medicine Pickup',    area: 'Saheed Nagar', time: 'Today, 4 PM',      status: 'Assigned', volunteer: 'Rohit K.' },
  { name: 'Sri Gopal Mishra',  age: 81, task: 'Hospital Visit',     area: 'Patia',        time: 'Tomorrow, 10 AM', status: 'Pending',  volunteer: null },
  { name: 'Smt. Kanak Lata',   age: 74, task: 'Daily Welfare Call', area: 'Nayapalli',    time: 'Daily, 9 AM',     status: 'Active',   volunteer: 'Sneha P.' },
];

export default function ElderlyAssist() {
  const [tab, setTab]   = useState('request');
  const [form, setForm] = useState({ task: '', elderName: '', age: '', area: '', date: '', notes: '', phone: '' });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!form.task || !form.elderName) {
      toast.error('Select task type and enter elder name');
      return;
    }
    await new Promise(r => setTimeout(r, 1200));
    toast.success('Request submitted! A volunteer will be assigned shortly.');
    setForm({ task: '', elderName: '', age: '', area: '', date: '', notes: '', phone: '' });
  };

  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0D2347 0%, #2457A7 100%)', padding: '72px 0 48px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>
              👴
            </div>
            <div>
              <h1 style={{ color: '#fff', fontSize: 'clamp(24px,4vw,40px)' }}>Elderly Assistance</h1>
              <p style={{ color: 'rgba(255,255,255,0.75)', margin: 0, fontSize: 16 }}>वरिष्ठ सहायता — Daily support for senior citizens</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container section-pad-sm">
        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid var(--gray-100)', marginBottom: 32 }}>
          {[['request', '📋 Request Assistance'], ['active', '📌 Active Requests']].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              padding: '12px 24px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 15,
              fontWeight: tab === id ? 700 : 400,
              color: tab === id ? 'var(--blue-mid)' : 'var(--gray-400)',
              borderBottom: tab === id ? '2px solid var(--blue-mid)' : '2px solid transparent',
              marginBottom: -2
            }}>{label}</button>
          ))}
        </div>

        {tab === 'request' ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 28 }}>
            {/* Form */}
            <div className="card">
              <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--gray-100)' }}>
                <h2 style={{ fontSize: 20 }}>Request Assistance for an Elder</h2>
                <p style={{ fontSize: 14, color: 'var(--gray-400)', marginTop: 4 }}>Verified volunteers will be matched based on your needs.</p>
              </div>
              <div style={{ padding: 28 }}>
                {/* Task type */}
                <label className="form-label" style={{ marginBottom: 12, display: 'block' }}>Select Task Type *</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 24 }}>
                  {TASK_TYPES.map(t => (
                    <button key={t.id} onClick={() => set('task', t.id)} style={{
                      padding: '14px 10px', borderRadius: 12, textAlign: 'center', cursor: 'pointer',
                      border: '2px solid ' + (form.task === t.id ? t.color : 'var(--gray-100)'),
                      background: form.task === t.id ? t.color + '15' : 'var(--white)',
                      transition: 'all 0.15s'
                    }}>
                      <div style={{ fontSize: 22, marginBottom: 4 }}>{t.emoji}</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: form.task === t.id ? t.color : 'var(--gray-800)' }}>{t.label}</div>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div className="form-group">
                    <label className="form-label">Elder's Name *</label>
                    <input className="form-input" placeholder="Full name" value={form.elderName} onChange={e => set('elderName', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Age</label>
                    <input className="form-input" type="number" placeholder="Age" value={form.age} onChange={e => set('age', e.target.value)} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">📍 Area / Address</label>
                  <input className="form-input" placeholder="Locality, landmark" value={form.area} onChange={e => set('area', e.target.value)} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div className="form-group">
                    <label className="form-label">Preferred Date/Time</label>
                    <input className="form-input" type="datetime-local" value={form.date} onChange={e => set('date', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact Phone</label>
                    <input className="form-input" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => set('phone', e.target.value)} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Additional Notes</label>
                  <textarea className="form-input" rows={3} placeholder="Specific medicines, mobility issues, instructions..." value={form.notes} onChange={e => set('notes', e.target.value)} style={{ resize: 'vertical' }} />
                </div>

                <button className="btn btn-primary btn-lg" onClick={submit} style={{ width: '100%', justifyContent: 'center' }}>
                  ✅ Submit Request
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="card" style={{ height: 'fit-content' }}>
              <div className="card-body">
                <h3 style={{ fontSize: 15, marginBottom: 16 }}>Why SevaSetu Elderly Care?</h3>
                {[
                  'Background-verified volunteers',
                  'Free for BPL families',
                  'Recurring daily welfare calls',
                  'Family gets live status updates',
                  'Rated 4.8★ by 2,100+ families'
                ].map((t, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 12, fontSize: 13, color: 'var(--gray-600)' }}>
                    <span style={{ color: 'var(--green)', flexShrink: 0 }}>✅</span> {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {ACTIVE_REQUESTS.map((r, i) => (
              <div key={i} className="card">
                <div style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                  <div className="avatar" style={{ width: 48, height: 48, fontSize: 16 }}>
                    {r.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>
                      {r.name} <span style={{ fontWeight: 400, color: 'var(--gray-400)', fontSize: 13 }}>({r.age} yrs)</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--gray-600)' }}>
                      {r.task} · 📍 {r.area}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--gray-400)' }}>⏰ {r.time}</div>
                  <span className={`badge badge-${r.status === 'Pending' ? 'amber' : r.status === 'Assigned' ? 'blue' : 'green'}`}>
                    {r.status}
                  </span>
                  {r.volunteer && (
                    <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>Volunteer: {r.volunteer}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

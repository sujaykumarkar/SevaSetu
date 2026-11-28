import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { MdFavorite, MdLocalHospital, MdBloodtype, MdNaturePeople, MdCheckCircle } from 'react-icons/md';

const FUND_CAUSES = [
  { icon: <MdLocalHospital />, title: 'Free Treatment for Poor Patients', color: '#C0392B', raised: 412000, goal: 600000 },
  { icon: <MdBloodtype />, title: 'Emergency Blood Transport', color: '#E74C3C', raised: 178000, goal: 250000 },
  { icon: <MdNaturePeople />, title: 'Disaster Victim Relief', color: '#1A7A4A', raised: 890000, goal: 1000000 },
];

const AMOUNTS = [100, 500, 1000, 2500, 5000];

const DONORS = [
  { name: 'Anonymous', amount: 5000, time: '2 hours ago' },
  { name: 'Suresh Mohanty', amount: 1000, time: '5 hours ago' },
  { name: 'Priya Singh', amount: 2500, time: '1 day ago' },
  { name: 'Anonymous', amount: 500, time: '1 day ago' },
];

export default function CommunityFund() {
  const [amount, setAmount] = useState(500);
  const [custom, setCustom] = useState('');
  const [cause, setCause] = useState(0);

  const donate = async () => {
    const amt = custom || amount;
    await new Promise(r => setTimeout(r, 1200));
    toast.success(`Thank you! ₹${amt} donated to ${FUND_CAUSES[cause].title}`);
    setCustom('');
  };

  return (
    <>
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, var(--saffron-dark) 0%, var(--blue) 100%)' }}>
        <div className="container page-hero-content text-center">
          <MdFavorite style={{ fontSize: 48, color: '#fff', marginBottom: 16 }} />
          <h1>Community Emergency Fund</h1>
          <p>सामुदायिक आपातकालीन फंड — Every rupee saves a life</p>
        </div>
      </div>

      <div className="container section-pad-sm">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32 }}>
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 20 }}>Active Causes</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {FUND_CAUSES.map((c, i) => {
                const pct = Math.round((c.raised / c.goal) * 100);
                return (
                  <div key={i} className={`card ${cause === i ? '' : ''}`} onClick={() => setCause(i)} style={{ cursor: 'pointer', border: cause === i ? `2px solid ${c.color}` : '1px solid var(--gray-100)' }}>
                    <div className="card-body">
                      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                        <div style={{ width: 48, height: 48, borderRadius: 12, background: `${c.color}15`, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{c.icon}</div>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontSize: 16, marginBottom: 10 }}>{c.title}</h3>
                          <div className="progress-bar" style={{ marginBottom: 8 }}>
                            <div className="progress-fill" style={{ width: `${pct}%`, background: c.color }} />
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                            <span style={{ fontWeight: 700, color: c.color }}>₹{c.raised.toLocaleString()} raised</span>
                            <span style={{ color: 'var(--gray-400)' }}>Goal: ₹{c.goal.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <h2 style={{ fontSize: 20, margin: '36px 0 20px' }}>Recent Donors</h2>
            <div className="card">
              {DONORS.map((d, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 20px', borderBottom: i < DONORS.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <MdFavorite style={{ color: 'var(--saffron)' }} />
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{d.name}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--green)' }}>₹{d.amount}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{d.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Donate box */}
          <div className="card" style={{ height: 'fit-content', position: 'sticky', top: 90 }}>
            <div className="card-body">
              <h3 style={{ fontSize: 16, marginBottom: 4 }}>Donate to: {FUND_CAUSES[cause].title}</h3>
              <p style={{ fontSize: 13, color: 'var(--gray-400)', marginBottom: 20 }}>100% goes directly to verified beneficiaries</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
                {AMOUNTS.map(a => (
                  <button key={a} onClick={() => { setAmount(a); setCustom(''); }} style={{
                    padding: '12px', borderRadius: 10,
                    border: `2px solid ${amount === a && !custom ? 'var(--saffron)' : 'var(--gray-100)'}`,
                    background: amount === a && !custom ? 'var(--saffron-pale)' : '#fff',
                    color: amount === a && !custom ? 'var(--saffron-dark)' : 'var(--gray-800)',
                    fontWeight: 700, fontSize: 14, cursor: 'pointer'
                  }}>₹{a}</button>
                ))}
              </div>
              <input className="form-input" placeholder="Custom amount (₹)" value={custom} onChange={e => setCustom(e.target.value)} style={{ marginBottom: 20 }} type="number" />
              <button className="btn btn-primary btn-lg" onClick={donate} style={{ width: '100%', justifyContent: 'center', marginBottom: 12 }}>
                <MdFavorite /> Donate ₹{custom || amount}
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--gray-400)', justifyContent: 'center' }}>
                <MdCheckCircle style={{ color: 'var(--green)' }} /> Tax exempt under 80G
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

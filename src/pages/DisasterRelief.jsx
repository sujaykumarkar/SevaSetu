import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { MdNaturePeople, MdWarning, MdLocationOn, MdAdd, MdGroups, MdCampaign, MdHome, MdWaterDrop, MdLocalFireDepartment } from 'react-icons/md';

const DISASTERS = [
  { id: 1, type: 'Cyclone', name: 'Cyclone Biparjoy Alert', area: 'Coastal Odisha (Puri, Ganjam)', severity: 'High', affected: '12,000+', camps: 18, icon: <MdWaterDrop />, color: '#2980B9' },
  { id: 2, type: 'Flood', name: 'Mahanadi Flood Situation', area: 'Cuttack, Jagatsinghpur', severity: 'Medium', affected: '4,500+', camps: 7, icon: <MdWaterDrop />, color: '#1A5276' },
  { id: 3, type: 'Fire', name: 'Forest Fire — Similipal', area: 'Mayurbhanj District', severity: 'Low', affected: '300+', camps: 2, icon: <MdLocalFireDepartment />, color: '#E67E22' },
];

const SEV_COLOR = { High: '#C0392B', Medium: '#D4870A', Low: '#1E8449' };

export default function DisasterRelief() {
  const [tab, setTab] = useState('active');
  const [form, setForm] = useState({ type: '', area: '', people: '', need: '' });

  const submit = async () => {
    if (!form.type || !form.area) { toast.error('Fill disaster type and area'); return; }
    await new Promise(r => setTimeout(r, 1200));
    toast.success('Disaster relief request submitted! Relief teams notified.');
    setForm({ type: '', area: '', people: '', need: '' });
  };

  return (
    <>
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, #0B3D24 0%, #1A7A4A 70%)' }}>
        <div className="container page-hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: '#fff' }}>
              <MdNaturePeople />
            </div>
            <div>
              <h1>Disaster Relief Coordination</h1>
              <p style={{ margin: 0 }}>आपदा राहत समन्वय — Real-time relief mapping</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 16 }}>
            {[['27', 'Active Relief Camps'], ['16,800+', 'People Assisted'], ['340+', 'NGO Teams Deployed']].map(([v, l]) => (
              <div key={l} style={{ color: '#fff' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--saffron)' }}>{v}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container section-pad-sm">
        <div style={{ display: 'flex', gap: 0, marginBottom: 32, borderBottom: '2px solid var(--gray-100)' }}>
          {[['active', <MdCampaign />, 'Active Disasters'], ['request', <MdAdd />, 'Request Relief']].map(([id, icon, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              padding: '12px 24px', border: 'none', background: 'none',
              borderBottom: tab === id ? '2px solid var(--green)' : '2px solid transparent',
              marginBottom: -2, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
              color: tab === id ? 'var(--green)' : 'var(--gray-400)', fontWeight: tab === id ? 700 : 400, fontSize: 15
            }}>{icon} {label}</button>
          ))}
        </div>

        {tab === 'active' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {DISASTERS.map(d => (
              <div key={d.id} className="card">
                <div style={{ padding: 24, display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 16, background: `${d.color}15`, color: d.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0
                  }}>{d.icon}</div>
                  <div style={{ flex: 1, minWidth: 220 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <h3 style={{ fontSize: 17 }}>{d.name}</h3>
                      <span className="badge" style={{ background: `${SEV_COLOR[d.severity]}15`, color: SEV_COLOR[d.severity], fontSize: 10 }}>{d.severity} Severity</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--gray-400)' }}><MdLocationOn style={{ verticalAlign: -2 }} />{d.area}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--blue)' }}>{d.affected}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>Affected</div>
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--blue)' }}>{d.camps}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>Relief Camps</div>
                    </div>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={() => toast('Opening relief camp map…')}>
                    <MdHome /> View Camps
                  </button>
                </div>
              </div>
            ))}
            <div className="alert alert-info" style={{ marginTop: 8 }}>
              <MdGroups /> Want to volunteer for disaster relief? <a href="/volunteer" style={{ color: 'var(--blue)', fontWeight: 600, marginLeft: 4 }}>Join the response team →</a>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: 560, margin: '0 auto' }}>
            <div className="card">
              <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--gray-100)' }}>
                <h2 style={{ fontSize: 20 }}>Request Disaster Relief</h2>
                <p style={{ fontSize: 14, color: 'var(--gray-400)', marginTop: 4 }}>Report your situation — relief teams will be dispatched.</p>
              </div>
              <div style={{ padding: 28 }}>
                <div className="form-group">
                  <label className="form-label">Disaster Type *</label>
                  <select className="form-input form-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                    <option value="">Select type</option>
                    <option>Flood</option><option>Cyclone</option><option>Fire</option><option>Earthquake</option><option>Landslide</option><option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label"><MdLocationOn style={{ verticalAlign: -2 }} /> Affected Area *</label>
                  <input className="form-input" placeholder="Village/area, district" value={form.area} onChange={e => setForm(f => ({ ...f, area: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label"><MdGroups style={{ verticalAlign: -2 }} /> Approx. People Affected</label>
                  <input className="form-input" type="number" placeholder="Number of people" value={form.people} onChange={e => setForm(f => ({ ...f, people: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Urgent Needs</label>
                  <textarea className="form-input" rows={3} placeholder="Food, shelter, medical aid, rescue, evacuation…" value={form.need} onChange={e => setForm(f => ({ ...f, need: e.target.value }))} style={{ resize: 'vertical' }} />
                </div>
                <button className="btn btn-primary btn-lg" onClick={submit} style={{ width: '100%', justifyContent: 'center', background: 'var(--green)' }}>
                  <MdWarning /> Submit Relief Request
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { MdPersonSearch, MdAdd, MdSearch, MdLocationOn, MdAccessTime, MdPerson, MdPhone, MdPhoto, MdWarning, MdCheckCircle, MdShare } from 'react-icons/md';

const MOCK_MISSING = [
  { id: 1, name: 'Ramesh Jena', age: 72, gender: 'Male', missing_since: '2 days ago', last_seen: 'Lingaraj Temple, Bhubaneswar', description: 'Wearing white dhoti, blue shirt. Has memory issues.', status: 'Missing', urgency: 'High' },
  { id: 2, name: 'Sunita Kumari', age: 8, gender: 'Female', missing_since: '6 hours ago', last_seen: 'Baramunda Bus Stand', description: 'School uniform, red ribbons. Lost after school.', status: 'Missing', urgency: 'Critical' },
  { id: 3, name: 'Biren Das', age: 45, gender: 'Male', missing_since: '5 days ago', last_seen: 'Cuttack Railway Station', description: 'Mental health condition. Family searching.', status: 'Found', urgency: 'Low' },
  { id: 4, name: 'Kavita Nayak', age: 16, gender: 'Female', missing_since: '1 day ago', last_seen: 'Puri Sea Beach', description: 'Tourist. Red dupatta, jeans. Family in Raipur.', status: 'Missing', urgency: 'High' },
];

const URGENCY_COLOR = { Critical: '#C0392B', High: '#E67E22', Medium: '#D4AC0D', Low: '#1E8449' };

export default function MissingPerson() {
  const [tab, setTab] = useState('search');
  const [query, setQuery] = useState('');
  const [reportForm, setReportForm] = useState({ name: '', age: '', gender: '', lastSeen: '', description: '', reporterPhone: '', date: '' });
  const [submitted, setSubmitted] = useState(false);

  const filtered = MOCK_MISSING.filter(m => m.name.toLowerCase().includes(query.toLowerCase()) || m.last_seen.toLowerCase().includes(query.toLowerCase()));
  const handleField = (k, v) => setReportForm(f => ({ ...f, [k]: v }));

  const submitReport = async () => {
    if (!reportForm.name || !reportForm.lastSeen) { toast.error('Name and last seen location are required'); return; }
    await new Promise(r => setTimeout(r, 1200));
    setSubmitted(true);
    toast.success('Missing person report filed. Community alert sent!');
  };

  return (
    <>
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, #7D5800 0%, #D4870A 60%, #BA7517 100%)' }}>
        <div className="container page-hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: '#fff' }}><MdPersonSearch /></div>
            <div><h1>Missing Persons</h1><p style={{ margin: 0 }}>लापता व्यक्ति — Report & Search</p></div>
          </div>
          <div className="alert alert-warning" style={{ marginTop: 16, maxWidth: 520 }}><MdWarning /><span>For urgent cases: Police — <strong>100</strong> | Child helpline — <strong>1098</strong></span></div>
        </div>
      </div>

      <div className="container section-pad-sm">
        <div style={{ display: 'flex', gap: 0, marginBottom: 32, borderBottom: '2px solid var(--gray-100)' }}>
          {[['search', <MdSearch />, 'Search Missing Persons'], ['report', <MdAdd />, 'File a Report']].map(([id, icon, label]) => (
            <button key={id} onClick={() => { setTab(id); setSubmitted(false); }} style={{ padding: '12px 24px', border: 'none', background: 'none', borderBottom: tab === id ? '2px solid var(--amber)' : '2px solid transparent', marginBottom: -2, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, color: tab === id ? 'var(--amber)' : 'var(--gray-400)', fontWeight: tab === id ? 700 : 400, fontSize: 15 }}>{icon} {label}</button>
          ))}
        </div>

        {tab === 'search' ? (
          <div>
            <div style={{ maxWidth: 520, marginBottom: 28 }}>
              <div style={{ position: 'relative' }}>
                <MdSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)', fontSize: 20 }} />
                <input className="form-input" style={{ paddingLeft: 42 }} placeholder="Search by name or last seen location…" value={query} onChange={e => setQuery(e.target.value)} />
              </div>
            </div>
            <h3 style={{ fontSize: 16, marginBottom: 20 }}>{filtered.length} record{filtered.length !== 1 ? 's' : ''} found{query && <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}> for "{query}"</span>}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
              {filtered.map(m => <MissingCard key={m.id} person={m} />)}
            </div>
          </div>
        ) : submitted ? (
          <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
            <div className="card" style={{ padding: 48 }}>
              <MdCheckCircle style={{ fontSize: 64, color: 'var(--green)', marginBottom: 16 }} />
              <h2 style={{ color: 'var(--green)', marginBottom: 8 }}>Report Filed Successfully</h2>
              <p style={{ color: 'var(--gray-400)', marginBottom: 24 }}>Your report has been submitted. A community-wide alert has been sent to 12,400+ volunteers in the area.</p>
              <div style={{ background: 'var(--gray-50)', borderRadius: 12, padding: 16, marginBottom: 24 }}>
                <div style={{ fontSize: 13, color: 'var(--gray-600)' }}>Report ID</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: 'var(--blue)' }}>#MP-{Math.random().toString(36).substring(2, 8).toUpperCase()}</div>
              </div>
              <button onClick={() => { setSubmitted(false); setReportForm({ name: '', age: '', gender: '', lastSeen: '', description: '', reporterPhone: '', date: '' }); }} className="btn btn-outline btn-md" style={{ width: '100%', justifyContent: 'center' }}>File Another Report</button>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <div className="card">
              <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--gray-100)' }}>
                <h2 style={{ fontSize: 20 }}>File a Missing Person Report</h2>
                <p style={{ fontSize: 14, color: 'var(--gray-400)', marginTop: 4 }}>Community alert will be sent immediately to nearby volunteers.</p>
              </div>
              <div style={{ padding: 28 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div className="form-group"><label className="form-label">Missing Person's Name *</label><input className="form-input" placeholder="Full name" value={reportForm.name} onChange={e => handleField('name', e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">Age</label><input className="form-input" type="number" min={1} max={120} placeholder="Age" value={reportForm.age} onChange={e => handleField('age', e.target.value)} /></div>
                  <div className="form-group">
                    <label className="form-label">Gender</label>
                    <select className="form-input form-select" value={reportForm.gender} onChange={e => handleField('gender', e.target.value)}>
                      <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Date Missing</label><input className="form-input" type="date" value={reportForm.date} onChange={e => handleField('date', e.target.value)} /></div>
                </div>
                <div className="form-group"><label className="form-label"><MdLocationOn style={{ verticalAlign: -2 }} /> Last Known Location *</label><input className="form-input" placeholder="Area, landmark or address" value={reportForm.lastSeen} onChange={e => handleField('lastSeen', e.target.value)} /></div>
                <div className="form-group"><label className="form-label">Physical Description</label><textarea className="form-input" rows={3} placeholder="Height, clothing, identifying marks, medical conditions…" value={reportForm.description} onChange={e => handleField('description', e.target.value)} style={{ resize: 'vertical' }} /></div>
                <div className="form-group"><label className="form-label"><MdPhoto style={{ verticalAlign: -2 }} /> Upload Photo</label><input className="form-input" type="file" accept="image/*" style={{ padding: '8px 14px' }} /></div>
                <div className="form-group"><label className="form-label"><MdPhone style={{ verticalAlign: -2 }} /> Your Contact Number</label><input className="form-input" type="tel" placeholder="For volunteers to reach you" value={reportForm.reporterPhone} onChange={e => handleField('reporterPhone', e.target.value)} /></div>
                <button className="btn btn-primary btn-lg" onClick={submitReport} style={{ width: '100%', justifyContent: 'center', background: 'var(--amber)', boxShadow: '0 4px 16px rgba(212,135,10,0.35)' }}><MdShare /> Submit & Alert Community</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function MissingCard({ person }) {
  const urgColor = URGENCY_COLOR[person.urgency] || '#7F8C8D';
  return (
    <div className="card" style={{ position: 'relative', overflow: 'visible' }}>
      {person.urgency === 'Critical' && <div className="ribbon">URGENT</div>}
      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 12, background: 'var(--blue-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 28, color: 'var(--blue)' }}><MdPerson /></div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 3 }}>{person.name}</div>
            <div style={{ fontSize: 13, color: 'var(--gray-400)' }}>{person.gender}, {person.age} yrs</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <span className={`badge ${person.status === 'Found' ? 'badge-green' : 'badge-red'}`} style={{ fontSize: 10 }}>{person.status}</span>
              <span className="badge" style={{ fontSize: 10, background: `${urgColor}15`, color: urgColor }}>{person.urgency}</span>
            </div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: 'var(--gray-600)', marginBottom: 10, display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div><MdLocationOn style={{ verticalAlign: -2, fontSize: 14 }} /> <strong>Last seen:</strong> {person.last_seen}</div>
          <div><MdAccessTime style={{ verticalAlign: -2, fontSize: 14 }} /> Missing since {person.missing_since}</div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--gray-600)', lineHeight: 1.55, marginBottom: 14 }}>{person.description}</p>
        <button onClick={() => toast.success('Information shared with volunteers!')} className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}><MdShare /> Share Alert</button>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import {
  MdEmergency, MdLocalHospital, MdFireTruck, MdDirectionsCar, MdLocationOn, MdPhone,
  MdWarning, MdCheckCircle, MdAccessTime, MdPerson, MdDescription, MdSend, MdGroups
} from 'react-icons/md';

const EMERGENCY_TYPES = [
  { id: 'medical', icon: <MdLocalHospital />, label: 'Medical', color: '#C0392B', desc: 'Heart attack, accident, injury' },
  { id: 'fire', icon: <MdFireTruck />, label: 'Fire', color: '#E67E22', desc: 'Building fire, gas leak' },
  { id: 'road', icon: <MdDirectionsCar />, label: 'Road Accident', color: '#8E44AD', desc: 'Vehicle collision' },
  { id: 'drowning', icon: <MdWarning />, label: 'Drowning', color: '#2980B9', desc: 'Water emergency' },
  { id: 'other', icon: <MdEmergency />, label: 'Other', color: '#7F8C8D', desc: 'Any other emergency' },
];

const RECENT_ALERTS = [
  { type: 'Medical', location: 'Saheed Nagar, Bhubaneswar', status: 'Resolved', time: '8 min ago', responders: 2 },
  { type: 'Road Accident', location: 'NH-16, Cuttack', status: 'Active', time: '3 min ago', responders: 4 },
  { type: 'Medical', location: 'Puri Beach Road', status: 'En Route', time: '6 min ago', responders: 1 },
];

export default function EmergencySOS() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ type: '', name: '', phone: '', location: '', description: '', people: 1 });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handle = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!form.type || !form.location) { toast.error('Please select emergency type and location'); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
    toast.success('SOS Alert Sent! Volunteers notified.');
  };

  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, #7B0000 0%, #C0392B 100%)', padding: '72px 0 56px', textAlign: 'center' }}>
        <div className="container">
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, color: '#fff', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: -6, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.25)', animation: 'pulse-ring 1.8s ease-out infinite' }} />
            <MdEmergency />
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(28px, 4vw, 48px)', marginBottom: 10 }}>Emergency SOS</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 16 }}>आपातकालीन SOS</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>
            Send an instant distress signal. Nearest volunteers, ambulances & hospitals will be notified in seconds.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap' }}>
            <a href="tel:112" className="btn btn-ghost btn-lg"><MdPhone /> Call 112 Directly</a>
            <a href="tel:102" className="btn btn-ghost btn-lg"><MdLocalHospital /> Ambulance: 102</a>
          </div>
        </div>
      </div>

      <div className="container section-pad-sm">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 36, alignItems: 'start' }}>
          <div>
            {submitted ? (
              <SOSConfirmation form={form} onReset={() => { setSubmitted(false); setForm({ type: '', name: '', phone: '', location: '', description: '', people: 1 }); setStep(1); }} />
            ) : (
              <div className="card">
                <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--gray-100)' }}>
                  <h2 style={{ fontSize: 22, color: 'var(--blue)' }}>Submit Emergency Alert</h2>
                  <p style={{ fontSize: 14, color: 'var(--gray-400)', marginTop: 4 }}>Fill details for faster volunteer dispatch</p>
                  <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
                    {['Type', 'Location', 'Details'].map((s, i) => (
                      <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: step > i ? 'var(--green)' : step === i + 1 ? 'var(--red)' : 'var(--gray-100)', color: step >= i + 1 ? '#fff' : 'var(--gray-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>
                          {step > i ? <MdCheckCircle style={{ fontSize: 16 }} /> : i + 1}
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 500, color: step === i + 1 ? 'var(--red)' : 'var(--gray-400)' }}>{s}</span>
                        {i < 2 && <div style={{ width: 24, height: 1, background: 'var(--gray-200)' }} />}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ padding: 28 }}>
                  {step === 1 && (
                    <>
                      <h3 style={{ fontSize: 16, marginBottom: 16, color: 'var(--blue)' }}>Select Emergency Type</h3>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 28 }}>
                        {EMERGENCY_TYPES.map(t => (
                          <button key={t.id} onClick={() => handle('type', t.id)} style={{ padding: '16px 12px', borderRadius: 12, textAlign: 'center', border: `2px solid ${form.type === t.id ? t.color : 'var(--gray-100)'}`, background: form.type === t.id ? `${t.color}10` : 'var(--white)', cursor: 'pointer' }}>
                            <div style={{ fontSize: 28, color: t.color, marginBottom: 6 }}>{t.icon}</div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: form.type === t.id ? t.color : 'var(--gray-800)' }}>{t.label}</div>
                            <div style={{ fontSize: 10, color: 'var(--gray-400)', marginTop: 2 }}>{t.desc}</div>
                          </button>
                        ))}
                      </div>
                      <button className="btn btn-primary btn-md" disabled={!form.type} onClick={() => setStep(2)} style={{ width: '100%', justifyContent: 'center' }}>Next: Location →</button>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <h3 style={{ fontSize: 16, marginBottom: 16, color: 'var(--blue)' }}>Your Location</h3>
                      <div className="form-group">
                        <label className="form-label"><MdLocationOn style={{ verticalAlign: -2 }} /> Location / Address</label>
                        <input className="form-input" placeholder="Area, landmark, or address" value={form.location} onChange={e => handle('location', e.target.value)} />
                      </div>
                      <div className="alert alert-info" style={{ marginBottom: 20 }}><MdLocationOn /><span>For fastest response, allow browser location access or enter a nearby landmark.</span></div>
                      <div className="form-group">
                        <label className="form-label"><MdGroups style={{ verticalAlign: -2 }} /> Number of people affected</label>
                        <input className="form-input" type="number" min={1} max={100} value={form.people} onChange={e => handle('people', e.target.value)} />
                      </div>
                      <div style={{ display: 'flex', gap: 12 }}>
                        <button className="btn btn-outline btn-md" onClick={() => setStep(1)}>← Back</button>
                        <button className="btn btn-primary btn-md" disabled={!form.location} onClick={() => setStep(3)} style={{ flex: 1, justifyContent: 'center' }}>Next: Details →</button>
                      </div>
                    </>
                  )}
                  {step === 3 && (
                    <>
                      <h3 style={{ fontSize: 16, marginBottom: 16, color: 'var(--blue)' }}>Contact & Details</h3>
                      <div className="form-group">
                        <label className="form-label"><MdPerson style={{ verticalAlign: -2 }} /> Your Name</label>
                        <input className="form-input" placeholder="Full name (optional)" value={form.name} onChange={e => handle('name', e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label"><MdPhone style={{ verticalAlign: -2 }} /> Phone Number</label>
                        <input className="form-input" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => handle('phone', e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label"><MdDescription style={{ verticalAlign: -2 }} /> Brief Description</label>
                        <textarea className="form-input" rows={3} placeholder="What happened? Any specific needs?" value={form.description} onChange={e => handle('description', e.target.value)} style={{ resize: 'vertical' }} />
                      </div>
                      <div className="alert alert-warning" style={{ marginBottom: 20 }}><MdWarning /><span>For life-threatening situations, call <strong>112</strong> immediately.</span></div>
                      <div style={{ display: 'flex', gap: 12 }}>
                        <button className="btn btn-outline btn-md" onClick={() => setStep(2)}>← Back</button>
                        <button className="btn btn-primary btn-md" onClick={submit} disabled={submitting} style={{ flex: 1, justifyContent: 'center', background: 'var(--red)', boxShadow: '0 4px 16px rgba(192,57,43,0.35)' }}>
                          {submitting ? 'Sending Alert…' : <><MdSend /> Send SOS Alert</>}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 16, marginBottom: 16, color: 'var(--blue)' }}>Quick Emergency Dial</h3>
                {[
                  { num: '112', label: 'National Emergency', color: 'var(--red)' },
                  { num: '102', label: 'Ambulance', color: '#E67E22' },
                  { num: '101', label: 'Fire Brigade', color: '#E74C3C' },
                  { num: '100', label: 'Police', color: 'var(--blue)' },
                  { num: '1098', label: 'Child Helpline', color: 'var(--green)' },
                ].map(d => (
                  <a key={d.num} href={`tel:${d.num}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-100)', textDecoration: 'none' }}>
                    <span style={{ fontSize: 14, color: 'var(--gray-600)' }}>{d.label}</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: d.color }}>{d.num}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 16, marginBottom: 16, color: 'var(--blue)' }}>Recent Alerts Near You</h3>
                {RECENT_ALERTS.map((a, i) => (
                  <div key={i} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: i < RECENT_ALERTS.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-800)' }}>{a.type}</span>
                      <span className={`badge badge-${a.status === 'Resolved' ? 'green' : a.status === 'Active' ? 'red' : 'amber'}`} style={{ fontSize: 10, padding: '2px 8px' }}>{a.status}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--gray-400)' }}><MdLocationOn style={{ verticalAlign: -2 }} />{a.location}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 3 }}>{a.time} · {a.responders} volunteer{a.responders > 1 ? 's' : ''}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function SOSConfirmation({ form, onReset }) {
  const type = EMERGENCY_TYPES.find(t => t.id === form.type);
  return (
    <div className="card" style={{ textAlign: 'center', padding: 48 }}>
      <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--green-light)', color: 'var(--green)', fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><MdCheckCircle /></div>
      <h2 style={{ color: 'var(--green)', fontSize: 26, marginBottom: 8 }}>SOS Alert Sent!</h2>
      <p style={{ color: 'var(--gray-400)', marginBottom: 28 }}>SOS संकेत भेजा गया</p>
      <div style={{ background: 'var(--gray-50)', borderRadius: 12, padding: 20, marginBottom: 24, textAlign: 'left' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--gray-400)', fontSize: 13 }}>Emergency type</span><span style={{ fontSize: 13, fontWeight: 600 }}>{type?.label}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--gray-400)', fontSize: 13 }}>Location</span><span style={{ fontSize: 13, fontWeight: 600 }}>{form.location}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--gray-400)', fontSize: 13 }}>Volunteers notified</span><span style={{ fontSize: 13, fontWeight: 600, color: 'var(--green)' }}>7 nearby</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--gray-400)', fontSize: 13 }}>Est. response time</span><span style={{ fontSize: 13, fontWeight: 600, color: 'var(--saffron)' }}>~4 minutes</span></div>
        </div>
      </div>
      <div className="alert alert-info" style={{ marginBottom: 24, textAlign: 'left' }}><MdAccessTime /> Stay at your location. A volunteer will contact you shortly.</div>
      <a href="tel:112" className="btn btn-primary btn-md" style={{ marginBottom: 12, width: '100%', justifyContent: 'center', background: 'var(--red)' }}><MdPhone /> Still need help? Call 112</a>
      <button onClick={onReset} className="btn btn-outline btn-md" style={{ width: '100%', justifyContent: 'center' }}>Submit Another Alert</button>
    </div>
  );
}

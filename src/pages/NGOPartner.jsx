import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { MdHandshake, MdVerified, MdLocationOn, MdBusiness, MdSend } from 'react-icons/md';

const PARTNERS = [
  { name: 'Red Cross Society — Odisha', type: 'NGO', city: 'Bhubaneswar', since: '2019', focus: 'Disaster Relief, Blood Donation' },
  { name: 'AIIMS Bhubaneswar', type: 'Hospital', city: 'Bhubaneswar', since: '2021', focus: 'Emergency Medical Care' },
  { name: 'NDRF — Odisha Unit', type: 'Govt. Body', city: 'Cuttack', since: '2020', focus: 'Disaster Response' },
  { name: 'Lions Club International', type: 'NGO', city: 'Multiple', since: '2018', focus: 'Community Welfare' },
  { name: 'TATA Trusts', type: 'Foundation', city: 'Multiple', since: '2022', focus: 'Funding & CSR' },
  { name: 'City Ambulance Services', type: 'Ambulance', city: 'Multiple', since: '2019', focus: 'Emergency Transport' },
];

export default function NGOPartner() {
  const [form, setForm] = useState({ org: '', type: '', contact: '', email: '', city: '', message: '' });

  const submit = async () => {
    if (!form.org || !form.email) { toast.error('Fill organization name and email'); return; }
    await new Promise(r => setTimeout(r, 1200));
    toast.success('Partnership request submitted! Our team will reach out within 48 hours.');
    setForm({ org: '', type: '', contact: '', email: '', city: '', message: '' });
  };

  return (
    <>
      <div className="page-hero">
        <div className="container page-hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,107,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: '#fff' }}>
              <MdHandshake />
            </div>
            <div>
              <h1>NGO & Partner Network</h1>
              <p style={{ margin: 0 }}>भागीदार नेटवर्क — 340+ organizations strong</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container section-pad-sm">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 32 }}>
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 20 }}>Our Trusted Partners</h2>
            <div className="grid-2">
              {PARTNERS.map((p, i) => (
                <div key={i} className="card">
                  <div className="card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 10, background: 'var(--blue-pale)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, color: 'var(--blue)'
                      }}><MdBusiness /></div>
                      <MdVerified style={{ color: 'var(--blue-mid)', fontSize: 18 }} />
                    </div>
                    <h3 style={{ fontSize: 15, marginBottom: 6 }}>{p.name}</h3>
                    <span className="badge badge-blue" style={{ marginBottom: 10 }}>{p.type}</span>
                    <div style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 4 }}>
                      <MdLocationOn style={{ verticalAlign: -2 }} />{p.city} · Partner since {p.since}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--gray-600)' }}>{p.focus}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Partnership form */}
          <div className="card" style={{ height: 'fit-content' }}>
            <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--gray-100)' }}>
              <h2 style={{ fontSize: 18 }}>Become a Partner</h2>
              <p style={{ fontSize: 13, color: 'var(--gray-400)', marginTop: 4 }}>NGOs, hospitals & ambulance services welcome</p>
            </div>
            <div style={{ padding: 28 }}>
              <div className="form-group">
                <label className="form-label">Organization Name *</label>
                <input className="form-input" placeholder="Your organization" value={form.org} onChange={e => setForm(f => ({ ...f, org: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Organization Type</label>
                <select className="form-input form-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                  <option value="">Select type</option>
                  <option>NGO</option><option>Hospital</option><option>Ambulance Service</option><option>Government Body</option><option>Corporate / CSR</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Contact Person</label>
                <input className="form-input" placeholder="Name" value={form.contact} onChange={e => setForm(f => ({ ...f, contact: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input className="form-input" type="email" placeholder="contact@org.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" placeholder="City" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input" rows={3} placeholder="How would you like to partner with us?" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} style={{ resize: 'vertical' }} />
              </div>
              <button className="btn btn-primary btn-lg" onClick={submit} style={{ width: '100%', justifyContent: 'center' }}>
                <MdSend /> Submit Partnership Request
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

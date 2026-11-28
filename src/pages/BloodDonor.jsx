import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { MdBloodtype, MdLocationOn, MdPhone, MdVerified, MdSearch, MdAdd, MdFavorite, MdAccessTime } from 'react-icons/md';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const MOCK_DONORS = [
  { name: 'Suresh Kumar', bg: 'O+', city: 'Bhubaneswar', area: 'Saheed Nagar', last: '3 months ago', phone: '98765XXXXX', verified: true, dist: '1.2 km' },
  { name: 'Ananya Patel', bg: 'A+', city: 'Bhubaneswar', area: 'Patia', last: '6 months ago', phone: '99876XXXXX', verified: true, dist: '3.4 km' },
  { name: 'Ravi Mohanty', bg: 'B+', city: 'Cuttack', area: 'Buxi Bazar', last: '2 months ago', phone: '91234XXXXX', verified: false, dist: '12 km' },
  { name: 'Priya Devi', bg: 'O-', city: 'Bhubaneswar', area: 'Chandrasekharpur', last: '4 months ago', phone: '97654XXXXX', verified: true, dist: '5.1 km' },
  { name: 'Amit Singh', bg: 'AB+', city: 'Bhubaneswar', area: 'Nayapalli', last: '5 months ago', phone: '95432XXXXX', verified: true, dist: '2.8 km' },
  { name: 'Meena Sahu', bg: 'A-', city: 'Puri', area: 'Swargadwar', last: '7 months ago', phone: '93210XXXXX', verified: false, dist: '62 km' },
];

const BG_COLORS = { 'O+': '#C0392B', 'O-': '#922B21', 'A+': '#1A5276', 'A-': '#154360', 'B+': '#1E8449', 'B-': '#196F3D', 'AB+': '#7D3C98', 'AB-': '#6C3483' };

export default function BloodDonor() {
  const [tab, setTab] = useState('find');
  const [search, setSearch] = useState({ bg: '', city: '' });
  const [results, setResults] = useState(MOCK_DONORS);
  const [registerForm, setRegisterForm] = useState({ name: '', phone: '', bg: '', city: '', area: '', age: '', lastDonated: '' });

  const doSearch = () => {
    const filtered = MOCK_DONORS.filter(d => {
      if (search.bg && d.bg !== search.bg) return false;
      if (search.city && !d.city.toLowerCase().includes(search.city.toLowerCase())) return false;
      return true;
    });
    setResults(filtered);
    toast.success(`Found ${filtered.length} donors`);
  };

  const handleReg = (k, v) => setRegisterForm(f => ({ ...f, [k]: v }));
  const submitReg = async () => {
    if (!registerForm.name || !registerForm.phone || !registerForm.bg) { toast.error('Fill required fields'); return; }
    await new Promise(r => setTimeout(r, 1000));
    toast.success('You are now registered as a blood donor! 🩸');
    setRegisterForm({ name: '', phone: '', bg: '', city: '', area: '', age: '', lastDonated: '' });
  };

  return (
    <>
      <div className="page-hero">
        <div className="container page-hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(192,57,43,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: '#fff' }}><MdBloodtype /></div>
            <div><h1>Blood Donor Network</h1><p style={{ margin: 0 }}>रक्तदाता नेटवर्क — Find donors within minutes</p></div>
          </div>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {[['8,200+', 'Registered Donors'], ['48 min', 'Avg Match Time'], ['99%', 'Donor Verified']].map(([v, l]) => (
              <div key={l} style={{ color: 'rgba(255,255,255,0.9)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--saffron)' }}>{v}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container section-pad-sm">
        <div style={{ display: 'flex', gap: 0, marginBottom: 32, borderBottom: '2px solid var(--gray-100)' }}>
          {[['find', <MdSearch />, 'Find a Donor'], ['register', <MdAdd />, 'Register as Donor']].map(([id, icon, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{ padding: '12px 24px', border: 'none', background: 'none', borderBottom: tab === id ? '2px solid var(--red)' : '2px solid transparent', marginBottom: -2, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, color: tab === id ? 'var(--red)' : 'var(--gray-400)', fontWeight: tab === id ? 700 : 400, fontSize: 15 }}>{icon} {label}</button>
          ))}
        </div>

        {tab === 'find' ? (
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 28, alignItems: 'start' }}>
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 16, marginBottom: 20 }}>Search Filters</h3>
                <div className="form-group">
                  <label className="form-label">Blood Group Required</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
                    {BLOOD_GROUPS.map(bg => (
                      <button key={bg} onClick={() => setSearch(s => ({ ...s, bg: s.bg === bg ? '' : bg }))} style={{ padding: '8px 4px', borderRadius: 8, border: `2px solid ${search.bg === bg ? BG_COLORS[bg] : 'var(--gray-100)'}`, background: search.bg === bg ? BG_COLORS[bg] : 'var(--white)', color: search.bg === bg ? '#fff' : 'var(--gray-800)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>{bg}</button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">City / Area</label>
                  <input className="form-input" placeholder="e.g. Bhubaneswar" value={search.city} onChange={e => setSearch(s => ({ ...s, city: e.target.value }))} />
                </div>
                <button className="btn btn-primary btn-md" onClick={doSearch} style={{ width: '100%', justifyContent: 'center' }}><MdSearch /> Search Donors</button>
                <div className="divider" />
                <div className="alert alert-danger" style={{ fontSize: 13 }}><MdFavorite /><span>Urgent need? Call <strong>Blood Bank: 0674-2590064</strong></span></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: 16 }}>{results.length} Donors Found</h3>
                <span style={{ fontSize: 13, color: 'var(--gray-400)' }}>Sorted by distance</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {results.map((d, i) => <DonorCard key={i} donor={d} />)}
                {results.length === 0 && (
                  <div style={{ textAlign: 'center', padding: 48, color: 'var(--gray-400)' }}>
                    <MdBloodtype style={{ fontSize: 48, opacity: 0.3, marginBottom: 12 }} />
                    <p>No donors found for this search. Try a different blood group or area.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <div className="card">
              <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--gray-100)' }}>
                <h2 style={{ fontSize: 20 }}>Register as a Blood Donor</h2>
                <p style={{ fontSize: 14, color: 'var(--gray-400)', marginTop: 4 }}>One donation can save 3 lives. Register and be a hero in your community.</p>
              </div>
              <div style={{ padding: 28 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" placeholder="Your name" value={registerForm.name} onChange={e => handleReg('name', e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">Phone Number *</label><input className="form-input" type="tel" placeholder="+91 XXXXX XXXXX" value={registerForm.phone} onChange={e => handleReg('phone', e.target.value)} /></div>
                  <div className="form-group">
                    <label className="form-label">Blood Group *</label>
                    <select className="form-input form-select" value={registerForm.bg} onChange={e => handleReg('bg', e.target.value)}>
                      <option value="">Select group</option>
                      {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Age</label><input className="form-input" type="number" min={18} max={65} placeholder="18-65" value={registerForm.age} onChange={e => handleReg('age', e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">City</label><input className="form-input" placeholder="e.g. Bhubaneswar" value={registerForm.city} onChange={e => handleReg('city', e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">Area / Locality</label><input className="form-input" placeholder="e.g. Saheed Nagar" value={registerForm.area} onChange={e => handleReg('area', e.target.value)} /></div>
                </div>
                <div className="form-group"><label className="form-label">Last Donated</label><input className="form-input" type="date" value={registerForm.lastDonated} onChange={e => handleReg('lastDonated', e.target.value)} /></div>
                <div className="alert alert-info" style={{ marginBottom: 20 }}><MdVerified /> Your contact details will only be shared when someone urgently needs your blood group.</div>
                <button className="btn btn-primary btn-lg" onClick={submitReg} style={{ width: '100%', justifyContent: 'center', background: 'var(--red)' }}><MdBloodtype /> Register as Donor</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function DonorCard({ donor }) {
  return (
    <div className="card" style={{ cursor: 'default' }}>
      <div style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 52, height: 52, borderRadius: 12, flexShrink: 0, background: BG_COLORS[donor.bg] || '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', fontSize: 16 }}>{donor.bg}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>{donor.name}</span>
            {donor.verified && <MdVerified style={{ color: 'var(--blue-mid)', fontSize: 16 }} />}
          </div>
          <div style={{ fontSize: 13, color: 'var(--gray-400)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <span><MdLocationOn style={{ verticalAlign: -2, fontSize: 14 }} />{donor.area}, {donor.city}</span>
            <span><MdAccessTime style={{ verticalAlign: -2, fontSize: 14 }} />Last donated: {donor.last}</span>
            <span style={{ color: 'var(--green)', fontWeight: 600 }}>{donor.dist}</span>
          </div>
        </div>
        <a href={`tel:${donor.phone}`} className="btn btn-secondary btn-sm"><MdPhone /> Call</a>
      </div>
    </div>
  );
}

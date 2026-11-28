import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdEmergency, MdClose } from 'react-icons/md';

export default function SOSButton() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const actions = [
    { label: 'Emergency SOS', color: '#e24634', href: '/emergency' },
    { label: 'Need Blood', color: '#E74C3C', href: '/blood-donor' },
    { label: 'Call 112', color: '#2457A7', href: 'tel:112', external: true },
  ];

  return (
    <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 500 }}>
      {open && (
        <div style={{ position: 'absolute', bottom: 72, right: 0, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end' }}>
          {actions.map((a, i) => (
            <button key={i} onClick={() => { setOpen(false); if (a.external) window.location.href = a.href; else navigate(a.href); }} style={{
              background: a.color, color: '#fff', border: 'none', borderRadius: 24, padding: '9px 18px',
              fontSize: 13, fontWeight: 600, boxShadow: '0 4px 16px rgba(0,0,0,0.25)', cursor: 'pointer', whiteSpace: 'nowrap',
              animation: `fadeUp 0.2s ease ${i * 0.05}s both`
            }}>{a.label}</button>
          ))}
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="sos-pulse" style={{
        width: 58, height: 58, borderRadius: '50%', background: open ? 'var(--gray-600)' : 'var(--red)', color: '#fff',
        border: 'none', fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(192,57,43,0.5)', cursor: 'pointer', transition: 'background 0.2s', position: 'relative', zIndex: 1
      }} aria-label="Emergency SOS">
        {open ? <MdClose /> : <MdEmergency />}
      </button>
    </div>
  );
}

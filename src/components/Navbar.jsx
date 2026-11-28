import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  MdVolunteerActivism, MdEmergency, MdBloodtype,
  MdPersonSearch, MdNaturePeople, MdElderly,
  MdDashboard, MdHandshake, MdFavorite, MdMenu, MdClose, MdLogin
} from 'react-icons/md';

const NAV_LINKS = [
  { to: '/emergency',      label: 'Emergency',       hi: 'आपातकाल',       icon: <MdEmergency />,    accent: '#C0392B' },
  { to: '/blood-donor',    label: 'Blood Donor',     hi: 'रक्तदाता',      icon: <MdBloodtype />,    accent: '#C0392B' },
  { to: '/missing-person', label: 'Missing Persons', hi: 'लापता व्यक्ति', icon: <MdPersonSearch />, accent: '#D4870A' },
  { to: '/disaster',       label: 'Disaster Relief', hi: 'आपदा राहत',     icon: <MdNaturePeople />, accent: '#1A7A4A' },
  { to: '/elderly',        label: 'Elderly Assist',  hi: 'वरिष्ठ सहाय',   icon: <MdElderly />,      accent: '#2457A7' },
  { to: '/volunteer',      label: 'Volunteers',      hi: 'स्वयंसेवक',     icon: <MdDashboard />,    accent: '#FF6B00' },
  { to: '/fund',           label: 'Community Fund',  hi: 'सामुदायिक फंड', icon: <MdFavorite />,     accent: '#FF6B00' },
  { to: '/partners',       label: 'NGO Partners',    hi: 'भागीदार',       icon: <MdHandshake />,    accent: '#1A3A6B' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, height: 'var(--nav-height)',
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid var(--gray-100)' : '1px solid transparent',
        boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
        transition: 'all 0.25s ease'
      }}>
        <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg, var(--saffron) 0%, var(--saffron-dark) 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(255,107,0,0.35)'
            }}>
              <MdVolunteerActivism style={{ color: '#fff', fontSize: 22 }} />
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20,
                background: 'linear-gradient(90deg, var(--saffron), var(--blue))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.1
              }}>SevaSetu</div>
              <div style={{ fontSize: 9, color: 'var(--gray-400)', letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1 }}>सेवासेतु</div>
            </div>
          </Link>

          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {NAV_LINKS.slice(0, 5).map(l => (
              <NavLink key={l.to} to={l.to} style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 5, padding: '6px 11px', borderRadius: 8,
                fontSize: 13, fontWeight: 500, color: isActive ? l.accent : 'var(--gray-600)',
                background: isActive ? `${l.accent}12` : 'transparent', transition: 'all 0.18s', textDecoration: 'none'
              })}>
                <span style={{ fontSize: 16 }}>{l.icon}</span>{l.label}
              </NavLink>
            ))}
            <MoreMenu links={NAV_LINKS.slice(5)} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/emergency" className="btn btn-primary btn-sm">
              <MdEmergency style={{ fontSize: 16 }} /> Help
            </Link>
            <Link to="/auth" className="btn btn-secondary btn-sm">
              <MdLogin style={{ fontSize: 15 }} /> Login
            </Link>
            <button onClick={() => setOpen(!open)} className="burger-btn" style={{ display: 'none', background: 'none', border: 'none', color: 'var(--blue)', fontSize: 24, padding: 4 }} aria-label="Toggle menu">
              {open ? <MdClose /> : <MdMenu />}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(26,58,107,0.45)', backdropFilter: 'blur(4px)' }}>
          <div ref={menuRef} style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 300, background: 'var(--white)', overflowY: 'auto', paddingTop: 80, paddingBottom: 32 }}>
            {NAV_LINKS.map(l => (
              <NavLink key={l.to} to={l.to} style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px', fontSize: 15, fontWeight: 500,
                color: isActive ? l.accent : 'var(--gray-800)', background: isActive ? `${l.accent}10` : 'transparent',
                borderLeft: isActive ? `3px solid ${l.accent}` : '3px solid transparent', textDecoration: 'none'
              })}>
                <span style={{ fontSize: 20 }}>{l.icon}</span>
                <div><div>{l.label}</div><div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{l.hi}</div></div>
              </NavLink>
            ))}
            <div style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link to="/emergency" className="btn btn-primary btn-md" style={{ width: '100%', justifyContent: 'center' }}><MdEmergency /> Emergency SOS</Link>
              <Link to="/auth" className="btn btn-secondary btn-md" style={{ width: '100%', justifyContent: 'center' }}><MdLogin /> Login / Register</Link>
            </div>
          </div>
        </div>
      )}

      <div style={{ height: 'var(--nav-height)' }} />
      <style>{`@media (max-width: 900px) { .desktop-nav { display: none !important; } .burger-btn { display: flex !important; } }`}</style>
    </>
  );
}

function MoreMenu({ links }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button onClick={() => setOpen(!open)} style={{ padding: '6px 11px', borderRadius: 8, border: 'none', background: open ? 'var(--gray-100)' : 'transparent', fontSize: 13, fontWeight: 500, color: 'var(--gray-600)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>More ▾</button>
      {open && (
        <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: 6, background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-100)', boxShadow: 'var(--shadow-lg)', minWidth: 220, overflow: 'hidden', zIndex: 100 }}>
          {links.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', fontSize: 14, fontWeight: 500,
              color: isActive ? l.accent : 'var(--gray-800)', background: isActive ? `${l.accent}10` : 'transparent', textDecoration: 'none'
            })}>
              <span style={{ fontSize: 18, color: l.accent }}>{l.icon}</span>
              <div><div>{l.label}</div><div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{l.hi}</div></div>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

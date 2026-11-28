import React from 'react';
import { Link } from 'react-router-dom';
import { MdVolunteerActivism, MdPhone, MdEmail, MdLocationOn } from 'react-icons/md';
import { FaInstagram, FaFacebook } from 'react-icons/fa';

const COLS = [
  { title: 'Services', hi: 'सेवाएं', links: [
    { to: '/emergency', label: 'Emergency SOS', hi: 'आपातकाल SOS' },
    { to: '/blood-donor', label: 'Blood Donation', hi: 'रक्तदान' },
    { to: '/missing-person', label: 'Missing Persons', hi: 'लापता व्यक्ति' },
    { to: '/disaster', label: 'Disaster Relief', hi: 'आपदा राहत' },
    { to: '/elderly', label: 'Elderly Assistance', hi: 'वरिष्ठ सहायता' },
  ]},
  { title: 'Community', hi: 'समुदाय', links: [
    { to: '/volunteer', label: 'Become a Volunteer', hi: 'स्वयंसेवक बनें' },
    { to: '/fund', label: 'Community Fund', hi: 'सामुदायिक फंड' },
    { to: '/partners', label: 'NGO Partners', hi: 'एनजीओ भागीदार' },
    { to: '/auth', label: 'Register', hi: 'पंजीकरण' },
  ]},
];

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(170deg, var(--blue) 0%, #0D2347 100%)', color: 'rgba(255,255,255,0.85)', paddingTop: 0 }}>
      <div style={{ background: 'var(--saffron)', padding: '14px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, fontFamily: 'var(--font-display)' }}>
            🆘 24×7 Emergency Helpline: 9124226076 (Toll Free)
          </div>
          <Link to="/emergency" className="btn btn-ghost btn-sm" style={{ borderColor: 'rgba(255,255,255,0.5)' }}>Request Help Now</Link>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 56, paddingBottom: 40 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.2fr', gap: 40 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: 'rgba(255,107,0,0.2)', border: '1.5px solid rgba(255,107,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MdVolunteerActivism style={{ color: 'var(--saffron)', fontSize: 24 }} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: '#fff' }}>SevaSetu</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>सेवा सेतु — Bridging Help & Hope</div>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.65)', maxWidth: 320, marginBottom: 20 }}>
              India's unified civic emergency platform connecting citizens with volunteers, blood donors, disaster relief, and elderly assistance — powered by AI and real-time coordination.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { icon: <FaInstagram />, href: 'https://www.instagram.com/i_s2k?igsh=cmNsNGExaXEyYjAy' },
                { icon: <MdEmail />, href: 'mailto:sujaykumarkar2005@gmail.com' },
              ].map(({ icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer" style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.7)', fontSize: 18 }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {COLS.map(col => (
            <div key={col.title}>
              <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 700, marginBottom: 4, fontFamily: 'var(--font-display)' }}>{col.title}</h4>
              <div style={{ fontSize: 11, color: 'var(--saffron)', marginBottom: 16 }}>{col.hi}</div>
              <ul style={{ listStyle: 'none' }}>
                {col.links.map(l => (
                  <li key={l.to} style={{ marginBottom: 10 }}>
                    <Link to={l.to} style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, display: 'block' }}>
                      {l.label}
                      <span style={{ display: 'block', fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{l.hi}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 700, marginBottom: 4, fontFamily: 'var(--font-display)' }}>Contact</h4>
            <div style={{ fontSize: 11, color: 'var(--saffron)', marginBottom: 16 }}>संपर्क</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
              {[
                { icon: <MdPhone />, text: '9124226076', sub: 'Toll Free, 24×7' },
                { icon: <MdPhone />, text: '112', sub: 'National Emergency' },
                { icon: <MdEmail />, text: 'sujaykumarkar2005@gmail.com', sub: '' },
                { icon: <MdLocationOn />, text: 'Bhubaneswar, Odisha', sub: 'India' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--saffron)', fontSize: 16, marginTop: 2 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>{item.text}</div>
                    {item.sub && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{item.sub}</div>}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.15)' }}>
            <iframe
  src="https://maps.google.com/maps?q=20.19,85.85&z=9&output=embed"
  width="100%"
  height="180"
  style={{ border: 0, display: 'block' }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
  title="SevaSetu Service Area - Bhubaneswar, Cuttack, Puri"
></iframe>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '20px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>© 2025 SevaSetu. Made with ❤️ for India. | B.Tech Final Year Project</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {[
              { label: 'Privacy Policy', href: '/privacy-policy' },
              { label: 'Terms of Service', href: '/terms' },
              { label: 'Disclaimer', href: '/disclaimer' },
            ].map(item => (
              <a key={item.label} href={item.href} style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{item.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
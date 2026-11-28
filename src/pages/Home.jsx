import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MdEmergency, MdBloodtype, MdPersonSearch, MdNaturePeople, MdElderly,
  MdVolunteerActivism, MdFavorite, MdHandshake, MdStar, MdVerified,
  MdArrowForward, MdCheckCircle, MdLocationOn, MdAccessTime
} from 'react-icons/md';

const SERVICES = [
  { icon: <MdEmergency />, color: '#C0392B', bg: '#FDECEA', title: 'Emergency SOS', hi: 'आपातकालीन SOS', desc: 'Instant emergency alerts dispatched to nearest volunteers, ambulances & hospitals with live GPS tracking.', href: '/emergency', cta: 'Send SOS' },
  { icon: <MdBloodtype />, color: '#E74C3C', bg: '#FDECEA', title: 'Blood Donation', hi: 'रक्तदान', desc: 'Find verified blood donors by blood group & location in minutes. Connect hospitals with donors instantly.', href: '/blood-donor', cta: 'Find Donor' },
  { icon: <MdPersonSearch />, color: '#D4870A', bg: '#FEF6E4', title: 'Missing Persons', hi: 'लापता व्यक्ति', desc: 'Report and search missing persons with AI-powered matching and community alert broadcasts.', href: '/missing-person', cta: 'Search Now' },
  { icon: <MdNaturePeople />, color: '#1A7A4A', bg: '#E8F7EE', title: 'Disaster Relief', hi: 'आपदा राहत', desc: 'Real-time flood, cyclone & disaster coordination maps. Connect relief teams with affected communities.', href: '/disaster', cta: 'View Relief' },
  { icon: <MdElderly />, color: '#2457A7', bg: '#EBF1FB', title: 'Elderly Assistance', hi: 'वरिष्ठ सहायता', desc: 'Daily task support, medicine reminders, and welfare check services for senior citizens via volunteers.', href: '/elderly', cta: 'Get Help' },
  { icon: <MdFavorite />, color: '#FF6B00', bg: '#FFF3E8', title: 'Community Fund', hi: 'सामुदायिक फंड', desc: 'Donate to the emergency fund supporting poor patients, blood transport costs, and disaster victims.', href: '/fund', cta: 'Donate' },
];

const STATS = [
  { value: '12,400+', label: 'Volunteers', hi: 'स्वयंसेवक', icon: <MdVolunteerActivism /> },
  { value: '8,900+', label: 'Lives Helped', hi: 'जीवन बचाए', icon: <MdFavorite /> },
  { value: '340+', label: 'NGO Partners', hi: 'एनजीओ भागीदार', icon: <MdHandshake /> },
  { value: '48 sec', label: 'Avg Response', hi: 'औसत प्रतिक्रिया', icon: <MdAccessTime /> },
];

const HOW = [
  { step: '01', title: 'Register & Verify', hi: 'पंजीकरण करें', desc: 'Create your account as a citizen or volunteer. KYC verification ensures community safety.' },
  { step: '02', title: 'Raise a Request', hi: 'अनुरोध करें', desc: 'Submit an emergency, blood need, missing report, or elderly task — AI tags urgency instantly.' },
  { step: '03', title: 'Get Matched', hi: 'मिलान होगा', desc: 'Nearest verified volunteers are notified via real-time alerts. GPS live tracking begins.' },
  { step: '04', title: 'Help Arrives', hi: 'सहायता आएगी', desc: 'Volunteer responds, action is completed. Rate your helper and earn impact points.' },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', city: 'Bhubaneswar', role: 'Blood recipient', stars: 5, text: "Got O- blood for my father in 22 minutes. SevaSetu literally saved his life. The donor was just 4km away." },
  { name: 'Rahul Nayak', city: 'Cuttack', role: 'Volunteer', stars: 5, text: 'I have completed 34 tasks in 3 months — medical deliveries, elderly welfare checks. Leaderboard keeps me motivated!' },
  { name: 'Anita Das', city: 'Puri', role: 'NGO Coordinator', stars: 5, text: "During the Cyclone, SevaSetu's disaster module helped us coordinate 200 relief camps in real-time." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <Services />
      <HowItWorks />
      <VolunteerCTA />
      <Testimonials />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section style={{ minHeight: '92vh', background: 'linear-gradient(135deg, var(--blue) 0%, #0D2347 55%, #1A3A6B 100%)', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 32 }}>
      <div style={{ position: 'absolute', top: -80, right: -80, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,0,0.15) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -120, left: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(36,87,167,0.3) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div className="fade-up">
            <div className="badge badge-saffron" style={{ marginBottom: 20 }}>🇮🇳 India's Civic Emergency Platform</div>
            <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: 10 }}>
              When Every <span style={{ color: 'var(--saffron)' }}>Second</span> Counts
            </h1>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'rgba(255,255,255,0.55)', marginBottom: 20, fontWeight: 400 }}>जब हर पल मायने रखता है</p>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.78)', lineHeight: 1.75, marginBottom: 36, maxWidth: 480 }}>
              SevaSetu bridges the gap between those who need help and those who can give it — connecting emergencies, blood needs, missing persons, disaster victims and elderly citizens with verified volunteers.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/emergency" className="btn btn-primary btn-lg"><MdEmergency style={{ fontSize: 20 }} /> Emergency SOS</Link>
              <Link to="/auth" className="btn btn-ghost btn-lg">Join as Volunteer <MdArrowForward /></Link>
            </div>
            <div style={{ marginTop: 28, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {['AI-Powered Matching', '48-sec Avg Response', 'Verified Volunteers'].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                  <MdCheckCircle style={{ color: 'var(--saffron)', fontSize: 16 }} />{f}
                </div>
              ))}
            </div>
          </div>
          <div className="fade-up fade-up-2"><HeroCard /></div>
        </div>
      </div>
    </section>
  );
}

function HeroCard() {
  const feeds = [
    { msg: 'Blood request matched — O+ donor found in Bhubaneswar', time: '2m ago', color: '#C0392B' },
    { msg: 'SOS resolved — Volunteer reached in 38 seconds (Cuttack)', time: '5m ago', color: '#D4870A' },
    { msg: 'Missing person report filed — community alert sent', time: '11m ago', color: '#2457A7' },
    { msg: 'Medicine delivery task completed by Rohit K.', time: '18m ago', color: '#1A7A4A' },
  ];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % feeds.length), 2800);
    return () => clearInterval(t);
  }, [feeds.length]);

  return (
    <div style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 24, padding: 28, backdropFilter: 'blur(16px)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ color: '#fff', fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 16 }}>🟢 Live Activity Feed</div>
        <div style={{ background: 'rgba(255,107,0,0.2)', color: 'var(--saffron)', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>LIVE</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {feeds.map((f, i) => (
          <div key={i} style={{ padding: '12px 14px', borderRadius: 12, background: i === active ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)', border: `1px solid ${i === active ? 'rgba(255,255,255,0.2)' : 'transparent'}`, transition: 'all 0.4s ease' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: f.color, marginTop: 5, flexShrink: 0, boxShadow: i === active ? `0 0 8px ${f.color}` : 'none' }} />
              <div>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 1.4 }}>{f.msg}</p>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>{f.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 20, padding: '14px', background: 'rgba(255,107,0,0.15)', borderRadius: 12, textAlign: 'center' }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--saffron)', fontFamily: 'var(--font-display)' }}>12,400+</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Verified volunteers across Odisha</div>
      </div>
    </div>
  );
}

function StatsStrip() {
  return (
    <section style={{ background: 'var(--white)', padding: '56px 0', borderBottom: '1px solid var(--gray-100)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32, textAlign: 'center' }}>
          {STATS.map((s, i) => (
            <div key={i} className="fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div style={{ fontSize: 28, color: 'var(--saffron)', marginBottom: 6 }}>{s.icon}</div>
              <div className="stat-number">{s.value}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-800)', marginTop: 4 }}>{s.label}</div>
              <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{s.hi}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section-pad" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: 56 }}>
          <div className="badge badge-saffron" style={{ marginBottom: 14 }}>Our Services — हमारी सेवाएं</div>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 40px)', marginBottom: 12 }}>One Platform, Every Emergency</h2>
          <p style={{ color: 'var(--gray-400)', maxWidth: 520, margin: '0 auto', fontSize: 16 }}>
            From medical emergencies to daily elderly assistance — SevaSetu covers every need with verified volunteers and AI-powered coordination.
          </p>
        </div>
        <div className="grid-3">
          {SERVICES.map((s, i) => (
            <div key={i} className="card fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
              <div style={{ padding: '28px 24px 20px' }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: s.bg, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 18 }}>{s.icon}</div>
                <h3 style={{ fontSize: 18, marginBottom: 4, color: 'var(--blue)' }}>{s.title}</h3>
                <div style={{ fontSize: 12, color: s.color, fontWeight: 600, marginBottom: 10 }}>{s.hi}</div>
                <p style={{ fontSize: 14, color: 'var(--gray-600)', lineHeight: 1.65, marginBottom: 20 }}>{s.desc}</p>
                <Link to={s.href} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: s.color, fontWeight: 600, fontSize: 14 }}>{s.cta} <MdArrowForward /></Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section-pad" style={{ background: 'var(--white)' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: 56 }}>
          <div className="badge badge-blue" style={{ marginBottom: 14 }}>How It Works — कैसे काम करता है</div>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 40px)' }}>Help in 4 Simple Steps</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 32, left: '12.5%', right: '12.5%', height: 2, background: 'linear-gradient(90deg, var(--saffron), var(--blue))', zIndex: 0 }} />
          {HOW.map((h, i) => (
            <div key={i} style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', margin: '0 auto 20px', background: i === 0 || i === 3 ? 'var(--saffron)' : 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: '#fff', boxShadow: `0 8px 24px rgba(${i === 0 || i === 3 ? '255,107,0' : '26,58,107'}, 0.3)` }}>{h.step}</div>
              <h3 style={{ fontSize: 17, marginBottom: 4, color: 'var(--blue)' }}>{h.title}</h3>
              <div style={{ fontSize: 11, color: 'var(--saffron)', marginBottom: 8, fontWeight: 600 }}>{h.hi}</div>
              <p style={{ fontSize: 13, color: 'var(--gray-600)', lineHeight: 1.6 }}>{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VolunteerCTA() {
  return (
    <section style={{ background: 'linear-gradient(135deg, var(--saffron) 0%, var(--saffron-dark) 100%)', padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
        <MdVolunteerActivism style={{ fontSize: 56, color: 'rgba(255,255,255,0.9)', marginBottom: 20 }} />
        <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', color: '#fff', marginBottom: 12 }}>Become a SevaSetu Volunteer</h2>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'rgba(255,255,255,0.75)', marginBottom: 8 }}>सेवासेतु स्वयंसेवक बनें</p>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
          Join 12,400+ verified volunteers. Earn XP points, climb the leaderboard, and make a real difference in your community.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/auth" className="btn btn-ghost btn-lg">Register as Volunteer <MdArrowForward /></Link>
          <Link to="/volunteer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', background: '#fff', color: 'var(--saffron)', borderRadius: 12, fontWeight: 700, fontSize: 16 }}>View Leaderboard <MdStar /></Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section-pad" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: 48 }}>
          <div className="badge badge-saffron" style={{ marginBottom: 14 }}>Stories — कहानियां</div>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 38px)' }}>Real People. Real Impact.</h2>
        </div>
        <div className="grid-3">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
                {Array(t.stars).fill(0).map((_, j) => <MdStar key={j} style={{ color: 'var(--saffron)', fontSize: 18 }} />)}
              </div>
              <p style={{ fontSize: 15, color: 'var(--gray-600)', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>"{t.text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="avatar" style={{ width: 42, height: 42, fontSize: 16 }}>{t.name.split(' ').map(n => n[0]).join('')}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>{t.name} <MdVerified style={{ color: 'var(--blue-mid)', fontSize: 15 }} /></div>
                  <div style={{ fontSize: 12, color: 'var(--gray-400)' }}><MdLocationOn style={{ fontSize: 13, verticalAlign: -1 }} />{t.city} · {t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="section-pad" style={{ background: 'linear-gradient(135deg, var(--blue) 0%, #0D2347 100%)', textAlign: 'center' }}>
      <div className="container">
        <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', color: '#fff', marginBottom: 12 }}>Ready to Make a Difference?</h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.7)', maxWidth: 480, margin: '0 auto 36px' }}>Join SevaSetu today. Be someone's lifeline when it matters most.</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/auth" className="btn btn-primary btn-lg">Get Started Free</Link>
          <Link to="/partners" className="btn btn-ghost btn-lg">Partner with Us</Link>
        </div>
      </div>
    </section>
  );
}

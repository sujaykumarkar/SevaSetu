// src/pages/VolunteerProfile.jsx
// Add route in App.jsx: <Route path="/volunteer/:id" element={<VolunteerProfile />} />

import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  MdVerified, MdStar, MdBolt, MdLocationOn, MdPhone, MdEmail,
  MdBloodtype, MdEmergency, MdElderly, MdNaturePeople, MdArrowBack,
  MdCheckCircle, MdEmojiEvents, MdThumbUp
} from 'react-icons/md';

const MOCK_VOLUNTEER = {
  id: 'rohit_k45',
  name: 'Rohit Khatua',
  avatar: 'RK',
  city: 'Bhubaneswar',
  area: 'Saheed Nagar',
  phone: '98765XXXXX',
  email: 'rohit@gmail.com',
  bg: 'O+',
  joined: 'January 2023',
  verified: true,
  rank: 1,
  xp: 8920,
  rating: 4.9,
  totalRatings: 128,
  tasksCompleted: 142,
  badges: [
    { icon: '🩸', label: 'Blood Hero', desc: '50+ blood donations assisted' },
    { icon: '⚡', label: 'Quick Responder', desc: 'Avg response < 5 minutes' },
    { icon: '👴', label: 'Elder Friend', desc: '30+ elderly assistance tasks' },
    { icon: '🏆', label: 'Top Volunteer', desc: 'Ranked #1 in Bhubaneswar' },
    { icon: '🌊', label: 'Disaster Hero', desc: 'Cyclone 2023 relief volunteer' },
  ],
  taskHistory: [
    { type: 'Blood Donor', icon: <MdBloodtype />, color: '#C0392B', location: 'AIIMS Bhubaneswar', date: '2 days ago', xp: 80, status: 'Completed' },
    { type: 'Emergency SOS', icon: <MdEmergency />, color: '#E74C3C', location: 'Saheed Nagar', date: '5 days ago', xp: 120, status: 'Completed' },
    { type: 'Elderly Assistance', icon: <MdElderly />, color: '#2457A7', location: 'Patia', date: '1 week ago', xp: 50, status: 'Completed' },
    { type: 'Disaster Relief', icon: <MdNaturePeople />, color: '#1A7A4A', location: 'Puri Coast', date: '2 weeks ago', xp: 150, status: 'Completed' },
    { type: 'Blood Donor', icon: <MdBloodtype />, color: '#C0392B', location: 'Capital Hospital', date: '3 weeks ago', xp: 80, status: 'Completed' },
  ],
  reviews: [
    { name: 'Priya Sharma', rating: 5, text: 'Rohit arrived in 4 minutes with blood. Absolute lifesaver!', date: '2 days ago' },
    { name: 'Anita Das', rating: 5, text: 'Very professional and caring. Helped my elderly mother with great patience.', date: '1 week ago' },
    { name: 'Suresh Nayak', rating: 4, text: 'Quick response, good communication. Highly recommended.', date: '2 weeks ago' },
  ]
};

export default function VolunteerProfile() {
  const { id } = useParams();
  const v = MOCK_VOLUNTEER; // replace with API call: fetch(`/api/volunteers/${id}`)
  const [rated, setRated] = useState(false);

  const submitRating = async (stars) => {
    await new Promise(r => setTimeout(r, 800));
    setRated(true);
    toast.success(`Thank you! You rated ${v.name} ${stars} stars.`);
  };

  return (
    <>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--blue) 0%, var(--blue-mid) 100%)', padding: '60px 0 40px' }}>
        <div className="container">
          <Link to="/volunteer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 24, textDecoration: 'none' }}>
            <MdArrowBack /> Back to Leaderboard
          </Link>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'linear-gradient(135deg, var(--saffron), var(--saffron-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: '#fff', border: '4px solid rgba(255,255,255,0.3)', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
              {v.avatar}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <h1 style={{ color: '#fff', fontSize: 28 }}>{v.name}</h1>
                {v.verified && <MdVerified style={{ color: '#5DADE2', fontSize: 24 }} />}
                <span style={{ background: 'var(--saffron)', color: '#fff', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>Rank #{v.rank}</span>
              </div>
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}><MdLocationOn style={{ verticalAlign: -2 }} />{v.area}, {v.city}</span>
                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>Joined {v.joined}</span>
                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}><MdBloodtype style={{ verticalAlign: -2, color: '#E74C3C' }} /> Blood Group: <strong style={{ color: '#fff' }}>{v.bg}</strong></span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 28, textAlign: 'center' }}>
              {[
                [v.tasksCompleted, 'Tasks'],
                [v.xp.toLocaleString(), 'XP'],
                [v.rating + '★', 'Rating'],
              ].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: 'var(--saffron)' }}>{val}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container section-pad-sm">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28 }}>
          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Badges */}
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 16, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}><MdEmojiEvents style={{ color: 'var(--saffron)' }} /> Badges Earned</h3>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {v.badges.map((b, i) => (
                    <div key={i} style={{ textAlign: 'center', width: 100 }}>
                      <div style={{ width: 60, height: 60, borderRadius: 16, background: 'var(--saffron-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, margin: '0 auto 8px', border: '2px solid var(--saffron-light)' }}>{b.icon}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--blue)', marginBottom: 2 }}>{b.label}</div>
                      <div style={{ fontSize: 10, color: 'var(--gray-400)', lineHeight: 1.3 }}>{b.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Task History */}
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 16, marginBottom: 20 }}>Recent Task History</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                  {v.taskHistory.map((t, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: i < v.taskHistory.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: `${t.color}15`, color: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{t.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{t.type}</div>
                        <div style={{ fontSize: 12, color: 'var(--gray-400)' }}><MdLocationOn style={{ verticalAlign: -2, fontSize: 13 }} />{t.location} · {t.date}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--saffron)' }}><MdBolt style={{ verticalAlign: -2 }} />+{t.xp} XP</div>
                        <div style={{ fontSize: 11, color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 3, justifyContent: 'flex-end', marginTop: 2 }}><MdCheckCircle style={{ fontSize: 12 }} />{t.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 16, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MdStar style={{ color: 'var(--saffron)' }} /> Community Reviews
                  <span style={{ fontSize: 13, color: 'var(--gray-400)', fontWeight: 400 }}>({v.totalRatings} ratings)</span>
                </h3>
                {v.reviews.map((r, i) => (
                  <div key={i} style={{ paddingBottom: 16, marginBottom: 16, borderBottom: i < v.reviews.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {Array(r.rating).fill(0).map((_, j) => <MdStar key={j} style={{ color: 'var(--saffron)', fontSize: 15 }} />)}
                      </div>
                      <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>{r.date}</span>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--gray-600)', fontStyle: 'italic', marginBottom: 6 }}>"{r.text}"</p>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--gray-800)' }}>{r.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Contact */}
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 15, marginBottom: 16 }}>Contact Volunteer</h3>
                <a href={`tel:${v.phone}`} className="btn btn-secondary btn-md" style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}>
                  <MdPhone /> Call {v.name.split(' ')[0]}
                </a>
                <a href={`mailto:${v.email}`} className="btn btn-outline btn-md" style={{ width: '100%', justifyContent: 'center' }}>
                  <MdEmail /> Send Message
                </a>
                <div className="alert alert-info" style={{ marginTop: 14, fontSize: 12 }}>
                  Contact only for genuine emergencies. Misuse will result in account ban.
                </div>
              </div>
            </div>

            {/* Rate volunteer */}
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 15, marginBottom: 16 }}><MdThumbUp style={{ verticalAlign: -2 }} /> Rate this Volunteer</h3>
                {rated ? (
                  <div style={{ textAlign: 'center', padding: 16 }}>
                    <MdCheckCircle style={{ fontSize: 40, color: 'var(--green)', marginBottom: 8 }} />
                    <p style={{ fontSize: 14, color: 'var(--green)', fontWeight: 600 }}>Thank you for your rating!</p>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
                      {[1, 2, 3, 4, 5].map(s => (
                        <button key={s} onClick={() => submitRating(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 32, color: 'var(--saffron)', transition: 'transform 0.1s' }}
                          onMouseEnter={e => e.target.style.transform = 'scale(1.2)'}
                          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                        >★</button>
                      ))}
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--gray-400)', textAlign: 'center' }}>Tap a star to rate</p>
                  </>
                )}
              </div>
            </div>

            {/* XP Progress */}
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 15, marginBottom: 14 }}>XP Progress</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                  <span style={{ color: 'var(--gray-600)' }}>Current XP</span>
                  <span style={{ fontWeight: 700, color: 'var(--saffron)' }}>{v.xp.toLocaleString()} / 10,000</span>
                </div>
                <div className="progress-bar" style={{ marginBottom: 8 }}>
                  <div className="progress-fill" style={{ width: `${(v.xp / 10000) * 100}%` }} />
                </div>
                <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>1,080 XP to reach Platinum level</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

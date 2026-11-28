import React, { useState } from 'react';
import { MdEmojiEvents, MdBolt, MdCheckCircle, MdLocationOn, MdVerified } from 'react-icons/md';

const LEADERBOARD = [
  { rank: 1, name: 'Rohit Khatua', city: 'Bhubaneswar', tasks: 142, xp: 8920, badge: '🥇' },
  { rank: 2, name: 'Sneha Patnaik', city: 'Cuttack', tasks: 128, xp: 7840, badge: '🥈' },
  { rank: 3, name: 'Manoj Sahoo', city: 'Puri', tasks: 119, xp: 7210, badge: '🥉' },
  { rank: 4, name: 'Priyanka Das', city: 'Bhubaneswar', tasks: 98, xp: 6100, badge: '' },
  { rank: 5, name: 'Anil Mohanty', city: 'Rourkela', tasks: 91, xp: 5780, badge: '' },
  { rank: 6, name: 'Deepak Behera', city: 'Sambalpur', tasks: 84, xp: 5340, badge: '' },
];

const MY_STATS = { tasks: 34, xp: 2140, rank: 47, rating: 4.8, badges: ['Blood Hero', 'Quick Responder', 'Elder Friend'] };

const TASKS_AVAILABLE = [
  { type: 'Blood Donor', urgency: 'High', location: 'Saheed Nagar', dist: '1.2 km', xp: 80 },
  { type: 'Elderly Medicine Pickup', urgency: 'Medium', location: 'Patia', dist: '3.5 km', xp: 50 },
  { type: 'Missing Person Search', urgency: 'High', location: 'Baramunda', dist: '5.1 km', xp: 100 },
  { type: 'Disaster Relief Camp', urgency: 'Medium', location: 'Puri Coast', dist: '60 km', xp: 150 },
];

export default function VolunteerDashboard() {
  const [tab, setTab] = useState('leaderboard');

  return (
    <>
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, var(--saffron-dark) 0%, var(--saffron) 100%)' }}>
        <div className="container page-hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: '#fff' }}>
              <MdEmojiEvents />
            </div>
            <div>
              <h1>Volunteer Dashboard</h1>
              <p style={{ margin: 0 }}>स्वयंसेवक डैशबोर्ड — Leaderboard & impact tracking</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container section-pad-sm">
        {/* My stats strip */}
        <div className="card" style={{ marginBottom: 32 }}>
          <div style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <div className="avatar" style={{ width: 64, height: 64, fontSize: 22 }}>SK</div>
            <div style={{ flex: 1, minWidth: 160 }}>
              <div style={{ fontWeight: 700, fontSize: 18, display: 'flex', alignItems: 'center', gap: 6 }}>
                Sujay Kumar Kar <MdVerified style={{ color: 'var(--blue-mid)' }} />
              </div>
              <div style={{ fontSize: 13, color: 'var(--gray-400)' }}>Rank #{MY_STATS.rank} · Bhubaneswar</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                {MY_STATS.badges.map(b => <span key={b} className="tag">{b}</span>)}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 32 }}>
              {[
                [MY_STATS.tasks, 'Tasks Done'],
                [MY_STATS.xp, 'XP Points'],
                [MY_STATS.rating + '★', 'Rating']
              ].map(([v, l]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div className="stat-number" style={{ fontSize: 26 }}>{v}</div>
                  <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 0, marginBottom: 32, borderBottom: '2px solid var(--gray-100)' }}>
          {[['leaderboard', <MdEmojiEvents />, 'Leaderboard'], ['tasks', <MdBolt />, 'Available Tasks']].map(([id, icon, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              padding: '12px 24px', border: 'none', background: 'none',
              borderBottom: tab === id ? '2px solid var(--saffron)' : '2px solid transparent',
              marginBottom: -2, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
              color: tab === id ? 'var(--saffron)' : 'var(--gray-400)', fontWeight: tab === id ? 700 : 400, fontSize: 15
            }}>{icon} {label}</button>
          ))}
        </div>

        {tab === 'leaderboard' ? (
          <div className="card">
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-400)' }}>VOLUNTEER</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-400)' }}>TASKS · XP</span>
            </div>
            {LEADERBOARD.map(v => (
              <div key={v.rank} style={{
                display: 'flex', alignItems: 'center', gap: 16, padding: '16px 24px',
                borderBottom: '1px solid var(--gray-100)',
                background: v.rank <= 3 ? 'var(--saffron-pale)' : 'transparent'
              }}>
                <div style={{ width: 32, textAlign: 'center', fontSize: v.badge ? 20 : 15, fontWeight: 700, color: 'var(--gray-400)' }}>
                  {v.badge || `#${v.rank}`}
                </div>
                <div className="avatar" style={{ width: 40, height: 40, fontSize: 14 }}>
                  {v.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{v.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--gray-400)' }}><MdLocationOn style={{ verticalAlign: -2 }} />{v.city}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue)' }}>{v.tasks} tasks</div>
                  <div style={{ fontSize: 12, color: 'var(--saffron)' }}>{v.xp.toLocaleString()} XP</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid-2">
            {TASKS_AVAILABLE.map((t, i) => (
              <div key={i} className="card">
                <div className="card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <h3 style={{ fontSize: 16 }}>{t.type}</h3>
                    <span className={`badge ${t.urgency === 'High' ? 'badge-red' : 'badge-amber'}`}>{t.urgency}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--gray-400)', marginBottom: 14 }}>
                    <MdLocationOn style={{ verticalAlign: -2 }} />{t.location} · {t.dist}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13, color: 'var(--saffron)', fontWeight: 700 }}><MdBolt style={{ verticalAlign: -2 }} />+{t.xp} XP</span>
                    <button className="btn btn-primary btn-sm"><MdCheckCircle /> Accept Task</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

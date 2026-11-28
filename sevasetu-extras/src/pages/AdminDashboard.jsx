// src/pages/AdminDashboard.jsx
// Add route in App.jsx: <Route path="/admin" element={<AdminDashboard />} />
// Protected route — only accessible after login with role="admin" or role="ngo"

import React, { useState } from 'react';
import {
  MdDashboard, MdEmergency, MdBloodtype, MdPeopleSearch,
  MdNaturePeople, MdElderly, MdGroups, MdTrendingUp,
  MdCheckCircle, MdWarning, MdAccessTime, MdLocationOn,
  MdVerified, MdBlock, MdDownload
} from 'react-icons/md';
import toast from 'react-hot-toast';

const STATS = [
  { label: 'Active SOS Alerts', value: 3,     color: 'var(--red)',    icon: <MdEmergency />,    delta: '+2 today' },
  { label: 'Blood Requests',    value: 12,    color: '#E74C3C',       icon: <MdBloodtype />,    delta: '4 matched' },
  { label: 'Missing Reports',   value: 8,     color: 'var(--amber)',  icon: <MdPeopleSearch />, delta: '1 found today' },
  { label: 'Active Volunteers', value: 347,   color: 'var(--green)',  icon: <MdGroups />,       delta: '+18 this week' },
];

const RECENT_ALERTS = [
  { id: 'SOS-001', type: 'Emergency SOS', user: 'Priya S.', location: 'Saheed Nagar', time: '3 min ago', status: 'Active', priority: 'Critical' },
  { id: 'BD-047',  type: 'Blood Request', user: 'Sum Hospital', location: 'Cuttack', time: '12 min ago', status: 'Matched', priority: 'High' },
  { id: 'MP-023',  type: 'Missing Person', user: 'Pranay K.', location: 'Puri', time: '1 hr ago', status: 'Searching', priority: 'High' },
  { id: 'SOS-002', type: 'Emergency SOS', user: 'Ankita D.', location: 'Baramunda', time: '2 hr ago', status: 'Resolved', priority: 'Medium' },
  { id: 'EA-091',  type: 'Elderly Assist', user: 'Debu S.', location: 'Nayapalli', time: '3 hr ago', status: 'Assigned', priority: 'Low' },
];

const PENDING_VOLUNTEERS = [
  { name: 'Deepak Sahoo', city: 'Bhubaneswar', submitted: '2 hours ago', docs: 'Aadhaar + Photo' },
  { name: 'Smita Rath', city: 'Cuttack', submitted: '5 hours ago', docs: 'Aadhaar + Photo' },
  { name: 'Bikash Nanda', city: 'Puri', submitted: '1 day ago', docs: 'Aadhaar only' },
];

const STATUS_STYLE = {
  Active:    { bg: 'var(--red-light)',   color: 'var(--red)' },
  Matched:   { bg: 'var(--green-light)', color: 'var(--green)' },
  Searching: { bg: 'var(--amber-light)', color: 'var(--amber)' },
  Resolved:  { bg: 'var(--gray-100)',    color: 'var(--gray-600)' },
  Assigned:  { bg: 'var(--blue-pale)',   color: 'var(--blue)' },
};

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');

  return (
    <>
      <div className="page-hero">
        <div className="container page-hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
            <MdDashboard style={{ fontSize: 32, color: 'var(--saffron)' }} />
            <div>
              <h1>Admin Dashboard</h1>
              <p style={{ margin: 0 }}>SevaSetu Control Panel — Real-time oversight</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container section-pad-sm">
        {/* Stat cards */}
        <div className="grid-4" style={{ marginBottom: 32 }}>
          {STATS.map((s, i) => (
            <div key={i} className="card">
              <div className="card-body" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${s.color}15`, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{s.icon}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: s.color, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 13, color: 'var(--gray-600)', marginTop: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 3 }}><MdTrendingUp style={{ color: 'var(--green)', fontSize: 13 }} />{s.delta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 28, borderBottom: '2px solid var(--gray-100)' }}>
          {[['overview', 'Live Alerts'], ['volunteers', 'Volunteer KYC'], ['reports', 'Reports']].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{ padding: '11px 22px', border: 'none', background: 'none', borderBottom: tab === id ? '2px solid var(--saffron)' : '2px solid transparent', marginBottom: -2, cursor: 'pointer', fontWeight: tab === id ? 700 : 400, color: tab === id ? 'var(--saffron)' : 'var(--gray-400)', fontSize: 14 }}>{label}</button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="card">
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: 15 }}>Live Alert Feed</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', animation: 'pulse-ring 1.5s ease-out infinite' }} />
                LIVE
              </div>
            </div>
            <div>
              {RECENT_ALERTS.map((a, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 24px', borderBottom: i < RECENT_ALERTS.length - 1 ? '1px solid var(--gray-100)' : 'none', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12, fontFamily: 'monospace', color: 'var(--gray-400)', width: 70 }}>{a.id}</span>
                  <span style={{ fontWeight: 600, fontSize: 13, flex: 1, minWidth: 130 }}>{a.type}</span>
                  <span style={{ fontSize: 13, color: 'var(--gray-600)', flex: 1 }}>{a.user}</span>
                  <span style={{ fontSize: 12, color: 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: 3 }}><MdLocationOn style={{ fontSize: 13 }} />{a.location}</span>
                  <span style={{ fontSize: 11, color: 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: 3 }}><MdAccessTime style={{ fontSize: 13 }} />{a.time}</span>
                  <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: STATUS_STYLE[a.status]?.bg, color: STATUS_STYLE[a.status]?.color }}>{a.status}</span>
                  <button onClick={() => toast(`Opening alert ${a.id}…`)} className="btn btn-secondary btn-sm">View</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'volunteers' && (
          <div>
            <h3 style={{ fontSize: 15, marginBottom: 20 }}>Pending KYC Verifications</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {PENDING_VOLUNTEERS.map((v, i) => (
                <div key={i} className="card">
                  <div style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
                    <div className="avatar" style={{ width: 44, height: 44, fontSize: 15 }}>{v.name.split(' ').map(n => n[0]).join('')}</div>
                    <div style={{ flex: 1, minWidth: 160 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{v.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--gray-400)' }}><MdLocationOn style={{ verticalAlign: -2 }} />{v.city} · Submitted {v.submitted}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-600)', marginTop: 2 }}>Docs: {v.docs}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => toast.success(`${v.name} verified!`)} className="btn btn-sm" style={{ background: 'var(--green-light)', color: 'var(--green)', border: '1px solid var(--green)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MdVerified /> Approve
                      </button>
                      <button onClick={() => toast.error(`${v.name} rejected.`)} className="btn btn-sm" style={{ background: 'var(--red-light)', color: 'var(--red)', border: '1px solid var(--red)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MdBlock /> Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'reports' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            {[
              ['Monthly SOS Report', 'PDF', '342 alerts, 98% resolved'],
              ['Blood Donation Stats', 'CSV', '8,200 donors, 1,240 matches'],
              ['Volunteer Activity Log', 'CSV', '12,400 volunteers, 89,000 tasks'],
              ['Community Fund Report', 'PDF', '₹14.8L raised, ₹12.1L disbursed'],
              ['Missing Persons Log', 'PDF', '312 reports, 287 resolved'],
              ['NGO Partner Summary', 'PDF', '340 partners, 5 states'],
            ].map(([title, type, desc], i) => (
              <div key={i} className="card">
                <div className="card-body">
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--saffron)', marginBottom: 8 }}>{type}</div>
                  <h3 style={{ fontSize: 14, marginBottom: 6 }}>{title}</h3>
                  <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 16 }}>{desc}</p>
                  <button onClick={() => toast(`Downloading ${title}…`)} className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                    <MdDownload /> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

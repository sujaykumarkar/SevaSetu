// src/components/LiveChat.jsx
// Real-time chat between citizen & assigned volunteer using Socket.io
// Usage: <LiveChat roomId="sos-alert-123" userName="Sujay" role="citizen" />

import React, { useState, useEffect, useRef } from 'react';
import { MdSend, MdChat, MdClose, MdCircle, MdVolunteerActivism } from 'react-icons/md';
// import { connectSocket } from '../utils/socket';  // uncomment when backend ready

// ── Mock messages for demo (remove when Socket.io is live) ──────────────────
const MOCK_MSGS = [
  { id: 1, from: 'volunteer', name: 'Rohit K.', text: 'Hello! I received your SOS alert. I am on my way.', time: '2:41 PM' },
  { id: 2, from: 'citizen',   name: 'You',      text: 'Please hurry, it\'s urgent!', time: '2:42 PM' },
  { id: 3, from: 'volunteer', name: 'Rohit K.', text: 'I am 3 minutes away. Please stay calm.', time: '2:43 PM' },
];

export default function LiveChat({ roomId = 'demo', userName = 'User', role = 'citizen' }) {
  const [open, setOpen]     = useState(false);
  const [msgs, setMsgs]     = useState(MOCK_MSGS);
  const [input, setInput]   = useState('');
  const [online, setOnline] = useState(true);
  const [unread, setUnread] = useState(1);
  const bottomRef           = useRef(null);
  const inputRef            = useRef(null);

  // ── Socket.io integration (uncomment when backend ready) ──────────────────
  // useEffect(() => {
  //   const socket = connectSocket();
  //   socket.emit('chat:join', { roomId, userName, role });
  //   socket.on('chat:message', (msg) => {
  //     setMsgs(prev => [...prev, msg]);
  //     if (!open) setUnread(u => u + 1);
  //   });
  //   socket.on('chat:volunteer_online', () => setOnline(true));
  //   socket.on('chat:volunteer_offline', () => setOnline(false));
  //   return () => {
  //     socket.off('chat:message');
  //     socket.off('chat:volunteer_online');
  //     socket.off('chat:volunteer_offline');
  //   };
  // }, [roomId]);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
      inputRef.current?.focus();
    }
  }, [open, msgs]);

  const send = () => {
    if (!input.trim()) return;
    const msg = { id: Date.now(), from: role, name: userName, text: input.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMsgs(prev => [...prev, msg]);
    setInput('');
    // socket.emit('chat:message', { roomId, ...msg });  // uncomment for live

    // Mock volunteer auto-reply for demo
    if (role === 'citizen') {
      setTimeout(() => {
        setMsgs(prev => [...prev, { id: Date.now() + 1, from: 'volunteer', name: 'Rohit K.', text: 'Received. I\'ll update you shortly.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      }, 1800);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'fixed', bottom: 100, right: 28, zIndex: 490,
          width: 52, height: 52, borderRadius: '50%',
          background: 'var(--blue)', color: '#fff', border: 'none',
          fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(26,58,107,0.4)', cursor: 'pointer',
          transition: 'transform 0.2s'
        }}
        aria-label="Live Chat"
      >
        {open ? <MdClose /> : <MdChat />}
        {!open && unread > 0 && (
          <span style={{
            position: 'absolute', top: -4, right: -4, width: 18, height: 18,
            background: 'var(--red)', borderRadius: '50%', fontSize: 10,
            fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', border: '2px solid #fff'
          }}>{unread}</span>
        )}
      </button>

      {/* Chat Window */}
      {open && (
        <div style={{
          position: 'fixed', bottom: 164, right: 28, zIndex: 490,
          width: 340, height: 460, borderRadius: 20,
          background: 'var(--white)', border: '1px solid var(--gray-100)',
          boxShadow: '0 16px 48px rgba(26,58,107,0.2)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{ background: 'linear-gradient(135deg, var(--blue) 0%, var(--blue-mid) 100%)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: '#fff' }}>
              <MdVolunteerActivism />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>Rohit K. — Volunteer</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>
                <MdCircle style={{ fontSize: 8, color: online ? '#2ECC71' : '#E74C3C' }} />
                {online ? 'Online · En route to you' : 'Offline'}
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 20, cursor: 'pointer' }}>
              <MdClose />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: 10, background: 'var(--gray-50)' }}>
            {msgs.map(msg => {
              const isMe = msg.from === role;
              return (
                <div key={msg.id} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '78%' }}>
                    {!isMe && <div style={{ fontSize: 10, color: 'var(--gray-400)', marginBottom: 3, paddingLeft: 2 }}>{msg.name}</div>}
                    <div style={{
                      padding: '9px 13px', borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      background: isMe ? 'var(--blue)' : 'var(--white)',
                      color: isMe ? '#fff' : 'var(--gray-800)',
                      fontSize: 13, lineHeight: 1.5,
                      boxShadow: 'var(--shadow-sm)',
                      border: isMe ? 'none' : '1px solid var(--gray-100)'
                    }}>{msg.text}</div>
                    <div style={{ fontSize: 10, color: 'var(--gray-400)', marginTop: 3, textAlign: isMe ? 'right' : 'left', paddingRight: isMe ? 2 : 0, paddingLeft: isMe ? 0 : 2 }}>{msg.time}</div>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding: '12px 14px', borderTop: '1px solid var(--gray-100)', display: 'flex', gap: 8, background: 'var(--white)' }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type a message…"
              style={{ flex: 1, padding: '9px 14px', border: '1.5px solid var(--gray-200)', borderRadius: 24, fontSize: 13, outline: 'none', fontFamily: 'var(--font-body)' }}
            />
            <button onClick={send} disabled={!input.trim()} style={{ width: 38, height: 38, borderRadius: '50%', background: input.trim() ? 'var(--saffron)' : 'var(--gray-100)', color: input.trim() ? '#fff' : 'var(--gray-400)', border: 'none', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'default', transition: 'all 0.2s' }}>
              <MdSend />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

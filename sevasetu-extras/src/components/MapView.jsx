// src/components/MapView.jsx
// Usage: <MapView markers={[]} center={[20.2961, 85.8245]} zoom={12} />
// Add to BloodDonor.jsx and DisasterRelief.jsx
// Requires: npm install leaflet react-leaflet (already in package.json)

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';

// Fix default marker icons broken by webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom colored icons
function makeIcon(color) {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:32px;height:32px;border-radius:50% 50% 50% 0;
      background:${color};border:3px solid #fff;
      transform:rotate(-45deg);
      box-shadow:0 4px 12px rgba(0,0,0,0.3)
    "></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -36],
  });
}

export const ICONS = {
  blood:    makeIcon('#C0392B'),
  sos:      makeIcon('#E74C3C'),
  disaster: makeIcon('#1A7A4A'),
  elderly:  makeIcon('#2457A7'),
  missing:  makeIcon('#D4870A'),
  volunteer:makeIcon('#FF6B00'),
  default:  makeIcon('#1A3A6B'),
};

// Add leaflet CSS in index.html or import here
const LEAFLET_CSS = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';

export default function MapView({
  markers = [],       // [{ lat, lng, type, title, subtitle, phone }]
  center = [20.2961, 85.8245], // Bhubaneswar default
  zoom = 12,
  height = 420,
  showUserRadius = false,
  radiusKm = 5,
}) {
  // Inject leaflet CSS dynamically
  useEffect(() => {
    if (!document.querySelector(`link[href="${LEAFLET_CSS}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = LEAFLET_CSS;
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div style={{ width: '100%', height, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--gray-100)', boxShadow: 'var(--shadow-sm)' }}>
      <MapContainer center={center} zoom={zoom} style={{ width: '100%', height: '100%' }} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {showUserRadius && (
          <Circle
            center={center}
            radius={radiusKm * 1000}
            pathOptions={{ color: '#FF6B00', fillColor: '#FF6B00', fillOpacity: 0.06, weight: 1.5, dashArray: '6 4' }}
          />
        )}
        {markers.map((m, i) => (
          <Marker key={i} position={[m.lat, m.lng]} icon={ICONS[m.type] || ICONS.default}>
            <Popup>
              <div style={{ fontFamily: 'DM Sans, sans-serif', minWidth: 160 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{m.title}</div>
                {m.subtitle && <div style={{ fontSize: 12, color: '#5A5954', marginBottom: 6 }}>{m.subtitle}</div>}
                {m.phone && (
                  <a href={`tel:${m.phone}`} style={{ display: 'inline-block', background: '#FF6B00', color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>
                    📞 Call
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

// ─── BLOOD DONOR MAP USAGE EXAMPLE ────────────────────────────────────────────
// Paste this block inside BloodDonor.jsx, under the donor results list:
//
// import MapView from '../components/MapView';
//
// const DONOR_MARKERS = [
//   { lat: 20.2961, lng: 85.8245, type: 'blood', title: 'Suresh Kumar (O+)', subtitle: 'Saheed Nagar · 1.2 km', phone: '98765XXXXX' },
//   { lat: 20.3380, lng: 85.8142, type: 'blood', title: 'Ananya Patel (A+)', subtitle: 'Patia · 3.4 km', phone: '99876XXXXX' },
//   { lat: 20.4686, lng: 85.8792, type: 'blood', title: 'Ravi Mohanty (B+)', subtitle: 'Buxi Bazar, Cuttack · 12 km', phone: '91234XXXXX' },
// ];
//
// <MapView markers={DONOR_MARKERS} height={360} showUserRadius radiusKm={10} />

// ─── DISASTER RELIEF MAP USAGE EXAMPLE ────────────────────────────────────────
// import MapView from '../components/MapView';
//
// const CAMP_MARKERS = [
//   { lat: 19.8135, lng: 85.8312, type: 'disaster', title: 'Relief Camp — Puri Beach', subtitle: '800 people · Food & Shelter' },
//   { lat: 20.4686, lng: 85.8792, type: 'disaster', title: 'NDRF Camp — Cuttack', subtitle: '1200 people · Medical Aid' },
// ];
//
// <MapView markers={CAMP_MARKERS} center={[20.1, 85.85]} zoom={9} height={400} />

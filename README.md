# SevaSetu (सेवासेतु) — Frontend

India's unified civic emergency platform. This package contains the **frontend only**.

## Tech Stack
- React.js + React Router
- Tailwind-style utility CSS (custom CSS variables, Saffron + Deep Blue theme)
- Framer Motion ready (installed, use for extra animations)
- Leaflet / React-Leaflet for maps (installed — wire up in BloodDonor/Disaster pages)
- Socket.io-client (installed — see `src/utils/socket.js`)
- OpenAI integration helper stub — see `src/utils/ai.js`
- PWA — installable on mobile + desktop, offline shell via service worker

## Setup
```bash
npm install
npm start        # http://localhost:3000
npm run build     # production build -> /build
```

## Pages included
Home, Emergency SOS, Blood Donor, Missing Persons, Disaster Relief, Elderly Assistance,
Volunteer Dashboard (leaderboard + XP), Login/Register, Community Fund, NGO & Partners.

## Connecting to your backend
- Replace mock data/timeouts in each page with real `fetch`/`axios` calls to your Node.js + Express API.
- `src/utils/socket.js` — connects to your Socket.io server for live SOS alerts, chat, location streaming.
- `src/utils/ai.js` — stub for calling your backend's OpenAI-powered urgency detection / volunteer matching endpoint.
- Add your Google Maps API key or keep Leaflet (OpenStreetMap, free) in map components.

## Notes
- All forms currently simulate submission (setTimeout + toast). Swap with real API calls.
- Bilingual labels (English + Hindi) are inline; for full i18n, integrate `react-i18next`.
- Theme variables are in `src/index.css` (`:root`) — Saffron `#FF6B00` + Deep Blue `#1A3A6B`.

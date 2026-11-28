# SevaSetu Extras — How to Add These Files

## Folder Structure — Where to Place Each File

```
sevasetu/
  src/
    components/
      MapView.jsx          ← PASTE HERE
      LiveChat.jsx         ← PASTE HERE
      AnimatedSections.jsx ← PASTE HERE
    pages/
      VolunteerProfile.jsx ← PASTE HERE
      AdminDashboard.jsx   ← PASTE HERE
```

---

## Step 1 — MapView (Leaflet Maps)

**Add to `BloodDonor.jsx`** (inside the find tab, below the donor list):

```jsx
import MapView from '../components/MapView';

const DONOR_MARKERS = [
  { lat: 20.2961, lng: 85.8245, type: 'blood', title: 'Suresh Kumar (O+)', subtitle: 'Saheed Nagar · 1.2 km', phone: '98765XXXXX' },
  { lat: 20.3380, lng: 85.8142, type: 'blood', title: 'Ananya Patel (A+)', subtitle: 'Patia · 3.4 km', phone: '99876XXXXX' },
  { lat: 20.4686, lng: 85.8792, type: 'blood', title: 'Ravi Mohanty (B+)', subtitle: 'Cuttack · 12 km', phone: '91234XXXXX' },
];

// Add this just before the donor cards list:
<h3 style={{ fontSize: 16, margin: '0 0 14px' }}>Donors Near You</h3>
<MapView markers={DONOR_MARKERS} height={340} showUserRadius radiusKm={10} />
```

**Add to `DisasterRelief.jsx`** (inside the active disasters tab):

```jsx
import MapView from '../components/MapView';

const CAMP_MARKERS = [
  { lat: 19.8135, lng: 85.8312, type: 'disaster', title: 'Relief Camp — Puri Beach', subtitle: '800 people · Food & Shelter' },
  { lat: 20.4686, lng: 85.8792, type: 'disaster', title: 'NDRF Camp — Cuttack', subtitle: '1200 people · Medical Aid' },
  { lat: 20.9517, lng: 85.0985, type: 'disaster', title: 'Similipal Camp', subtitle: '300 people · Shelter' },
];

// Add this below the disaster cards list:
<h3 style={{ fontSize: 16, margin: '28px 0 14px' }}>Live Relief Camp Map</h3>
<MapView markers={CAMP_MARKERS} center={[20.1, 85.85]} zoom={8} height={420} />
```

---

## Step 2 — LiveChat (Real-time chat)

**Add to `App.jsx`** — import and place inside BrowserRouter (it's a floating widget):

```jsx
import LiveChat from './components/LiveChat';

// Inside <BrowserRouter>, after <SOSButton />:
<LiveChat userName="You" role="citizen" />
```

That's it. The chat button appears on every page bottom-right, above the SOS button.

---

## Step 3 — AnimatedSections (Framer Motion)

**Add to `Home.jsx`**:

```jsx
import { FadeUp, StaggerChildren, StaggerItem, SlideIn, CountUp } from '../components/AnimatedSections';

// 1. Hero — replace className="fade-up" divs:
<SlideIn from="left">
  {/* hero text content */}
</SlideIn>
<SlideIn from="right" delay={0.2}>
  <HeroCard />
</SlideIn>

// 2. Stats — replace static numbers:
<CountUp end="12400" suffix="+" />   // shows: 12,400+
<CountUp end="8900" suffix="+" />
<CountUp end="340" suffix="+" />
<CountUp end="48" suffix=" sec" />

// 3. Services grid — replace static .grid-3:
<StaggerChildren style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
  {SERVICES.map((s, i) => (
    <StaggerItem key={i}>
      {/* your service card JSX */}
    </StaggerItem>
  ))}
</StaggerChildren>

// 4. How It Works steps:
{HOW.map((h, i) => (
  <FadeUp key={i} delay={i * 0.1}>
    {/* step card JSX */}
  </FadeUp>
))}
```

---

## Step 4 — VolunteerProfile page

**Add to `App.jsx`**:

```jsx
import VolunteerProfile from './pages/VolunteerProfile';

// Inside <Routes>:
<Route path="/volunteer/:id" element={<VolunteerProfile />} />
```

**Link from `VolunteerDashboard.jsx`** — inside the leaderboard rows, add:

```jsx
import { Link } from 'react-router-dom';

// In the leaderboard row, wrap volunteer name:
<Link to={`/volunteer/${v.name.toLowerCase().replace(' ', '-')}`} style={{ fontWeight: 600, fontSize: 14, color: 'var(--blue)' }}>
  {v.name}
</Link>
```

---

## Step 5 — AdminDashboard page

**Add to `App.jsx`**:

```jsx
import AdminDashboard from './pages/AdminDashboard';

// Inside <Routes>:
<Route path="/admin" element={<AdminDashboard />} />
```

**Add to Navbar.jsx** — inside the MoreMenu links array:

```jsx
{ to: '/admin', label: 'Admin Panel', hi: 'एडमिन', icon: <MdDashboard />, accent: '#1A3A6B' },
```

---

## Quick Checklist

- [ ] MapView.jsx copied to src/components/
- [ ] LiveChat.jsx copied to src/components/
- [ ] AnimatedSections.jsx copied to src/components/
- [ ] VolunteerProfile.jsx copied to src/pages/
- [ ] AdminDashboard.jsx copied to src/pages/
- [ ] App.jsx updated with 2 new routes
- [ ] LiveChat added to App.jsx JSX
- [ ] MapView added to BloodDonor.jsx and DisasterRelief.jsx
- [ ] AnimatedSections used in Home.jsx
- [ ] VolunteerProfile linked from VolunteerDashboard.jsx

After all done → `npm start` and test all pages.

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SOSButton from './components/SOSButton';
import './index.css';

const Home           = lazy(() => import('./pages/Home'));
const EmergencySOS   = lazy(() => import('./pages/EmergencySOS'));
const BloodDonor     = lazy(() => import('./pages/BloodDonor'));
const MissingPerson  = lazy(() => import('./pages/MissingPerson'));
const DisasterRelief = lazy(() => import('./pages/DisasterRelief'));
const ElderlyAssist  = lazy(() => import('./pages/ElderlyAssist'));
const VolunteerDash  = lazy(() => import('./pages/VolunteerDashboard'));
const Auth           = lazy(() => import('./pages/Auth'));
const CommunityFund  = lazy(() => import('./pages/CommunityFund'));
const NGOPartner     = lazy(() => import('./pages/NGOPartner'));

function PageLoader() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div style={{ width: 48, height: 48, borderRadius: '50%', border: '4px solid var(--gray-100)', borderTopColor: 'var(--saffron)', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: 'var(--gray-400)', fontSize: 14 }}>Loading…</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ style: { fontFamily: 'var(--font-body)', borderRadius: '12px', fontSize: 14 } }} />
      <Navbar />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"               element={<Home />} />
            <Route path="/emergency"      element={<EmergencySOS />} />
            <Route path="/blood-donor"    element={<BloodDonor />} />
            <Route path="/missing-person" element={<MissingPerson />} />
            <Route path="/disaster"       element={<DisasterRelief />} />
            <Route path="/elderly"        element={<ElderlyAssist />} />
            <Route path="/volunteer"      element={<VolunteerDash />} />
            <Route path="/auth"           element={<Auth />} />
            <Route path="/fund"           element={<CommunityFund />} />
            <Route path="/partners"       element={<NGOPartner />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <SOSButton />
    </BrowserRouter>
  );
}

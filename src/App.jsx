import React from 'react';
import { ArrowLeft, Construction } from 'lucide-react';
import { LifeLinkProvider, useLifeLink } from './context/LifeLinkContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CountdownOverlay from './components/CountdownOverlay';
import OverviewPage from './pages/OverviewPage';

const MISSING_PAGE_META = {
  prototype: {
    title: 'Live Prototype',
    file: 'src/pages/PrototypePage.jsx',
    description:
      'Interactive crash simulation, GPS pin map, responder notifications, and live telemetry timeline.',
  },
  dashboard: {
    title: 'Monitoring Dashboard',
    file: 'src/pages/DashboardPage.jsx',
    description:
      'Emergency command KPIs, active incident queue, and severity analytics.',
  },
  responders: {
    title: 'Responder Network',
    file: 'src/pages/RespondersPage.jsx',
    description:
      'Nearby responder directory, availability toggles, and accept/decline alert workflow.',
  },
  hospitals: {
    title: 'Hospitals & Fleet',
    file: 'src/pages/HospitalsPage.jsx',
    description:
      'Ambulance dispatch status, hospital bed readiness, and advance trauma handover packets.',
  },
};

function MissingPagePlaceholder({ tabId }) {
  const { setActiveTab } = useLifeLink();
  const meta = MISSING_PAGE_META[tabId] || {
    title: 'Page Not Found',
    file: 'src/pages/',
    description: 'This view has not been created yet.',
  };

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-amber-200">
        <Construction className="h-7 w-7" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900">
        {meta.title} is not built yet
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
        {meta.description}
      </p>
      <p className="mt-3 rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs text-slate-600">
        Missing file: {meta.file}
      </p>
      <button
        onClick={() => setActiveTab('overview')}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Overview
      </button>
    </section>
  );
}

function AppShell() {
  const { activeTab } = useLifeLink();

  const renderPage = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewPage />;
      case 'prototype':
      case 'dashboard':
      case 'responders':
      case 'hospitals':
        return <MissingPagePlaceholder tabId={activeTab} />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <CountdownOverlay />
    </div>
  );
}

export default function App() {
  return (
    <LifeLinkProvider>
      <AppShell />
    </LifeLinkProvider>
  );
}

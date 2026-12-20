import React, { useState } from 'react';
import {
  Activity,
  Radio,
  LayoutDashboard,
  Users,
  Hospital,
  Volume2,
  VolumeX,
  Siren,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useLifeLink } from '../context/LifeLinkContext';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: ShieldCheck },
  { id: 'prototype', label: 'Live Prototype', icon: Radio },
  { id: 'dashboard', label: 'Monitoring Dashboard', icon: LayoutDashboard },
  { id: 'responders', label: 'Responders', icon: Users },
  { id: 'hospitals', label: 'Hospitals & Fleet', icon: Hospital },
];

export default function Navbar() {
  const {
    activeTab,
    setActiveTab,
    simPhase,
    countdown,
    pendingCount,
    soundEnabled,
    setSoundEnabled,
    triggerAccident,
  } = useLifeLink();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSOS = () => {
    setActiveTab('prototype');
    setMobileOpen(false);
    triggerAccident('manual-sos', null, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => handleNav('overview')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-rose-700 text-white shadow-sm ring-1 ring-rose-500/20 transition-transform group-hover:scale-105">
            <Activity className="h-5 w-5" strokeWidth={2.4} />
            {(simPhase === 'countdown' || simPhase === 'alerted') && (
              <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-90" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-amber-500 ring-2 ring-white" />
              </span>
            )}
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                Life<span className="text-rose-600">Link</span>
              </span>
              <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600 sm:inline-block">
                Prototype
              </span>
            </div>
            <p className="hidden text-[10px] font-medium text-slate-500 sm:block">
              Emergency Response Network
            </p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 rounded-xl border border-slate-200/80 bg-slate-50/90 p-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            const showDot = item.id === 'prototype' && (simPhase === 'countdown' || simPhase === 'alerted');
            const showCount = item.id === 'responders' && pendingCount > 0 && simPhase === 'alerted';

            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80'
                    : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-rose-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {showDot && (
                  <span className="ml-0.5 rounded-full bg-rose-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    {simPhase === 'countdown' ? `${countdown}s` : 'LIVE'}
                  </span>
                )}
                {showCount && (
                  <span className="ml-0.5 rounded-full bg-amber-500 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled((s) => !s)}
            title={soundEnabled ? 'Mute alert audio' : 'Enable alert audio'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
          </button>

          <button
            onClick={handleQuickSOS}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-rose-700 active:scale-[0.98] sm:text-sm sm:normal-case sm:tracking-normal"
          >
            <Siren className="h-4 w-4" />
            <span>Trigger SOS</span>
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Live alert status strip across pages when active */}
      {(simPhase === 'countdown' || simPhase === 'alerted') && activeTab !== 'prototype' && (
        <div
          className={`flex items-center justify-center gap-3 px-4 py-1.5 text-xs font-semibold text-white ${
            simPhase === 'countdown' ? 'bg-amber-600' : 'bg-rose-600'
          }`}
        >
          <span className="h-2 w-2 animate-ping rounded-full bg-white" />
          <span>
            {simPhase === 'countdown'
              ? `Accident detected — ${countdown}s cancellation window active.`
              : `Emergency Alert LIVE — Responders notified & ambulance en route.`}
          </span>
          <button
            onClick={() => handleNav('prototype')}
            className="rounded-md bg-white/20 px-2.5 py-0.5 text-xs font-bold text-white underline-offset-2 transition hover:bg-white/30"
          >
            View Live Simulation →
          </button>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    active ? 'bg-rose-50 text-rose-700' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.id === 'prototype' && simPhase === 'countdown' && (
                    <span className="rounded-full bg-amber-500 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      {countdown}s
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

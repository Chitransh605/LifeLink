import React from 'react';
import { ShieldCheck, AlertTriangle, MapPin, Gauge, Zap, PhoneOff, Siren } from 'lucide-react';
import { useLifeLink } from '../context/LifeLinkContext';

export default function CountdownOverlay() {
  const {
    simPhase,
    countdown,
    timerDuration,
    activeIncident,
    cancelAlert,
    triggerNow,
    activeTab,
  } = useLifeLink();

  // Only show full modal overlay when countdown is running and user is on prototype tab
  // (on other tabs the top banner + floating mini card guides them back)
  if (simPhase !== 'countdown' || !activeIncident || activeTab !== 'prototype') return null;

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(1, countdown / Math.max(1, timerDuration)));
  const dashOffset = circumference * (1 - pct);
  const urgent = countdown <= 10;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-rose-500/30 bg-slate-900 text-white shadow-2xl">
        {/* Top alert strip */}
        <div
          className={`flex items-center justify-between px-6 py-3 text-xs font-bold uppercase tracking-wider ${
            urgent ? 'bg-rose-600 text-white' : 'bg-amber-500 text-slate-950'
          }`}
        >
          <span className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Potential Road Accident Detected
          </span>
          <span className="font-mono">{activeIncident.id}</span>
        </div>

        <div className="p-6 sm:p-8">
          {/* Circular Countdown */}
          <div className="flex flex-col items-center">
            <div className="relative flex h-48 w-48 items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200">
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.18)"
                  strokeWidth="12"
                />
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke={urgent ? '#f43f5e' : '#f59e0b'}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-700 ease-linear"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-6xl font-extrabold leading-none tabular-nums text-white">
                  {countdown}
                </span>
                <span className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                  seconds left
                </span>
              </div>
            </div>

            <h2 className="mt-4 text-center text-xl font-bold text-white">
              Are you okay? Cancel if this is a false alert
            </h2>
            <p className="mt-1.5 max-w-sm text-center text-sm text-slate-300">
              If no response is received, LifeLink will automatically alert nearby responders,
              dispatch an ambulance, and pre-notify the closest trauma hospital.
            </p>
          </div>

          {/* Crash Telemetry Snapshot */}
          <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
                <Zap className="h-3.5 w-3.5 text-rose-400" />
                Impact
              </div>
              <div className="mt-0.5 font-mono text-sm font-bold text-white">
                {activeIncident.gForce}G
              </div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
                <Gauge className="h-3.5 w-3.5 text-amber-400" />
                Speed
              </div>
              <div className="mt-0.5 font-mono text-sm font-bold text-white">
                {activeIncident.speedKmh} km/h
              </div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Severity
              </div>
              <div
                className={`mt-0.5 text-sm font-bold ${
                  activeIncident.severity === 'Critical'
                    ? 'text-rose-400'
                    : activeIncident.severity === 'Moderate'
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {activeIncident.severity}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-800/70 px-3.5 py-2.5 text-xs text-slate-300">
            <MapPin className="h-4 w-4 shrink-0 text-rose-400" />
            <div className="min-w-0 truncate">
              <span className="font-semibold text-white">{activeIncident.shortName}</span>
              <span className="ml-2 font-mono text-[11px] text-slate-400">
                {activeIncident.lat.toFixed(5)}, {activeIncident.lng.toFixed(5)}
              </span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              onClick={cancelAlert}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-glow-emerald transition hover:bg-emerald-500 active:scale-[0.98]"
            >
              <PhoneOff className="h-4 w-4" />
              I&apos;m Safe — Cancel Alert
            </button>
            <button
              onClick={triggerNow}
              className="flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-600/90 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-rose-500 active:scale-[0.98]"
            >
              <Siren className="h-4 w-4" />
              Send Alert Now
            </button>
          </div>

          <p className="mt-3 text-center text-[11px] text-slate-400">
            Airbag status:{' '}
            <span className="font-semibold text-slate-200">
              {activeIncident.airbagDeployed ? 'Deployed' : 'Not Deployed'}
            </span>{' '}
            · Detection confidence:{' '}
            <span className="font-mono font-semibold text-slate-200">
              {activeIncident.confidence}%
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

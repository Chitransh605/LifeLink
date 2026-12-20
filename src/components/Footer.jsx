import React from 'react';
import { Activity, ShieldAlert, HeartPulse } from 'lucide-react';
import { useLifeLink } from '../context/LifeLinkContext';

export default function Footer() {
  const { setActiveTab } = useLifeLink();

  const go = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-md">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 text-white">
                <Activity className="h-4 w-4" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                Life<span className="text-rose-600">Link</span>
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Ensuring accident victims are never left waiting for help simply because nobody
              knows an accident has happened.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
            <button onClick={() => go('overview')} className="hover:text-rose-600">
              Overview
            </button>
            <button onClick={() => go('prototype')} className="hover:text-rose-600">
              Live Prototype
            </button>
            <button onClick={() => go('dashboard')} className="hover:text-rose-600">
              Monitoring Dashboard
            </button>
            <button onClick={() => go('responders')} className="hover:text-rose-600">
              Responder Network
            </button>
            <button onClick={() => go('hospitals')} className="hover:text-rose-600">
              Hospitals & Fleet
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-amber-500" />
            <span>
              Interactive concept prototype using simulated sensor, GPS, responder, ambulance, and
              hospital data.
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-slate-600">
            <HeartPulse className="h-3.5 w-3.5 text-rose-500" />
            <span>Built for Road Safety · IIT Madras Demo Workspace</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

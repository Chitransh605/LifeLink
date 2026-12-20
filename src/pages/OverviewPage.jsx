import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Cpu,
  Hospital,
  LayoutDashboard,
  MapPin,
  Navigation,
  Radio,
  Shield,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  Timer,
  Truck,
  Users,
  XCircle,
  Zap,
} from 'lucide-react';
import { useLifeLink } from '../context/LifeLinkContext';
import { COMPARISON_ROWS, TARGET_USERS, WORKFLOW_STEPS } from '../data/mockData';

const KEY_FEATURES = [
  {
    icon: Brain,
    title: 'AI-Based Accident Detection',
    desc: 'Detects collision signatures via accelerometer spikes, gyroscope tilt, and vehicle telemetry.',
    color: 'text-rose-600 bg-rose-50 ring-rose-100',
    target: 'prototype',
  },
  {
    icon: Siren,
    title: 'Smart SOS Activation',
    desc: 'Seamless blend of zero-touch automatic detection and one-tap manual emergency SOS.',
    color: 'text-red-600 bg-red-50 ring-red-100',
    target: 'prototype',
  },
  {
    icon: Timer,
    title: '30-Second Cancellation',
    desc: 'High-visibility safety window with audio cue prevents false alerts from bumps or drops.',
    color: 'text-amber-600 bg-amber-50 ring-amber-100',
    target: 'prototype',
  },
  {
    icon: Users,
    title: 'Nearby Responder Network',
    desc: 'Alerts registered first-aid helpers and doctors closest to the GPS crash pin immediately.',
    color: 'text-blue-600 bg-blue-50 ring-blue-100',
    target: 'responders',
  },
  {
    icon: Navigation,
    title: 'Smart Ambulance Routing',
    desc: 'Severity-matched ALS/BLS dispatch with live animated corridor ETA to scene and hospital.',
    color: 'text-indigo-600 bg-indigo-50 ring-indigo-100',
    target: 'hospitals',
  },
  {
    icon: Hospital,
    title: 'Hospital Readiness',
    desc: 'Sends advance trauma handover packets so ER bays, teams, and blood banks prepare early.',
    color: 'text-emerald-600 bg-emerald-50 ring-emerald-100',
    target: 'hospitals',
  },
  {
    icon: LayoutDashboard,
    title: 'Live Emergency Dashboard',
    desc: 'Unified command center tracking active incidents, responder actions, and response metrics.',
    color: 'text-slate-700 bg-slate-100 ring-slate-200',
    target: 'dashboard',
  },
];

const SCOPE_ITEMS = [
  { num: '1', label: 'Accident detection simulation', note: 'IMU G-force waveform & 4 crash scenarios', tab: 'prototype' },
  { num: '2', label: 'GPS-based accident location', note: 'Click-to-pin interactive Chennai / IITM map', tab: 'prototype' },
  { num: '3', label: '30-second cancellation countdown', note: 'Circular ring timer with audio & skip/cancel', tab: 'prototype' },
  { num: '4', label: 'Nearby responder notifications', note: 'Distance-sorted push alerts with ETA', tab: 'prototype' },
  { num: '5', label: 'Responder acceptance and rejection', note: 'Accept/Decline with auto backup reassignment', tab: 'responders' },
  { num: '6', label: 'Emergency monitoring dashboard', note: 'Live KPIs, severity charts & incident queue', tab: 'dashboard' },
  { num: '7', label: 'Ambulance & hospital coordination', note: 'Animated dispatch + advance ER readiness packet', tab: 'hospitals' },
];

const IMPACT_BARS = [
  { stage: 'Crash Detection to Report', traditional: 420, lifelink: 30, unit: 's', labelTrad: '7.0 min (witness call)', labelLife: '30 sec (auto)' },
  { stage: 'First Assistance On Scene', traditional: 960, lifelink: 168, unit: 's', labelTrad: '16.0 min', labelLife: '2.8 min (nearby helper)' },
  { stage: 'Ambulance Dispatch Trigger', traditional: 600, lifelink: 42, unit: 's', labelTrad: '10.0 min', labelLife: '42 sec (severity AI)' },
  { stage: 'Hospital ER Notification', traditional: 1320, lifelink: 48, unit: 's', labelTrad: '22.0 min (at gate)', labelLife: '48 sec (advance packet)' },
];

const USER_ICONS = [Shield, Users, Stethoscope, Truck, Hospital, Radio];

export default function OverviewPage() {
  const { setActiveTab, triggerAccident } = useLifeLink();
  const [selectedStep, setSelectedStep] = useState(0);

  const launchDemo = (scenarioId = 'car-high') => {
    setActiveTab('prototype');
    triggerAccident(scenarioId, null, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stepAccent = {
    rose: 'bg-rose-600 text-white border-rose-600',
    amber: 'bg-amber-500 text-white border-amber-500',
    red: 'bg-red-600 text-white border-red-600',
    blue: 'bg-blue-600 text-white border-blue-600',
    emerald: 'bg-emerald-600 text-white border-emerald-600',
  };

  return (
    <div className="animate-fade-in">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-grid-light">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-rose-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-600" />
              </span>
              Intelligent Road Accident Emergency Response Platform
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px]">
              Turn silent crashes into{' '}
              <span className="bg-gradient-to-r from-rose-600 via-red-600 to-amber-500 bg-clip-text text-transparent">
                seconds-fast rescue.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              LifeLink detects road accidents via smartphone sensors, vehicle data, or manual SOS,
              opens a <strong className="font-semibold text-slate-900">30-second cancellation window</strong>,
              and automatically coordinates nearby responders, ambulances, and hospitals with live
              GPS precision.
            </p>

            {/* Mission callout pill */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 shadow-sm">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <p className="text-sm font-medium text-slate-700">
                <span className="font-bold text-slate-900">Our Mission:</span> Ensure no accident
                victim is left waiting for help simply because nobody knows an accident has
                happened.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => openTab('prototype')}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow-red transition hover:bg-rose-700 active:scale-[0.98]"
              >
                <Radio className="h-4 w-4" />
                Launch Live Prototype
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => launchDemo('car-high')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
              >
                <Zap className="h-4 w-4 text-amber-500" />
                Simulate Crash Alert
              </button>

              <a
                href="#how-it-works"
                className="px-3 py-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
              >
                How it works ↓
              </a>
            </div>
          </div>

          {/* Right Live Response Preview Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-navy-950 p-5 text-white shadow-elevated">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    End-to-End Rescue Chain
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                  SIMULATED LIVE
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    icon: Cpu,
                    title: 'Sensor Spike Detected',
                    sub: '9.4G longitudinal impact · IITM Main Gate',
                    badge: '00:00',
                    tone: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
                  },
                  {
                    icon: Timer,
                    title: '30-Second Safety Window',
                    sub: 'Auto-escalation prevents false alerts',
                    badge: '00:30',
                    tone: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
                  },
                  {
                    icon: Users,
                    title: 'Nearby Responders Notified',
                    sub: 'Dr. Ananya (0.45 km) accepted · ETA 1.5 min',
                    badge: '00:38',
                    tone: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
                  },
                  {
                    icon: Truck,
                    title: 'ALS Ambulance Dispatched',
                    sub: 'AMB-07 routed via Sardar Patel Rd corridor',
                    badge: '00:42',
                    tone: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25',
                  },
                  {
                    icon: Hospital,
                    title: 'Hospital ER Pre-Alerted',
                    sub: 'Fortis Malar · ER-Bay 3 & Trauma Team Ready',
                    badge: '00:48',
                    tone: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
                  },
                ].map((row, idx) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.title}
                      className="flex items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-900/75 p-3 transition hover:border-slate-700"
                      style={{ animationDelay: `${idx * 80}ms` }}
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${row.tone}`}>
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-white">{row.title}</p>
                        <p className="truncate text-xs text-slate-400">{row.sub}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-slate-400">
                        {row.badge}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-rose-600/20 to-emerald-600/15 px-4 py-3 ring-1 ring-white/10">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <MapPin className="h-4 w-4 text-rose-400" />
                  <span className="font-mono">13.0067° N, 80.2428° E</span>
                </div>
                <button
                  onClick={() => openTab('prototype')}
                  className="text-xs font-bold text-rose-300 transition hover:text-white"
                >
                  Try Interactive →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY METRICS STRIP */}
      <section className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-slate-800 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            { value: '30 sec', label: 'Smart cancellation window', sub: 'Prevents false alerts' },
            { value: '< 1 min', label: 'Full network activation', sub: 'Responders + ALS + ER' },
            { value: '5-Step', label: 'Connected rescue chain', sub: 'Detection to handover' },
            { value: '100%', label: 'Interactive demo scope', sub: 'All 7 modules live' },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-6 text-center">
              <div className="font-mono text-2xl font-extrabold text-white sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-bold text-rose-400">{stat.label}</div>
              <div className="mt-0.5 text-[11px] text-slate-400">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW DOES IT WORK (5 STEPS) */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
            How Does It Work?
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            From impact detection to ER readiness in 5 connected steps
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select any stage below to inspect how LifeLink eliminates communication gaps during the
            critical golden hour after a road crash.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Step buttons */}
          <div className="space-y-3 lg:col-span-5">
            {WORKFLOW_STEPS.map((s, idx) => {
              const active = selectedStep === idx;
              return (
                <button
                  key={s.step}
                  onClick={() => setSelectedStep(idx)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-slate-900 bg-white shadow-soft'
                      : 'border-slate-200 bg-white/60 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-sm font-extrabold transition ${
                      active ? stepAccent[s.accent] : 'border-slate-200 bg-slate-100 text-slate-500'
                    }`}
                  >
                    {s.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                        {s.metric}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{s.short}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active step spotlight */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold ${
                      stepAccent[WORKFLOW_STEPS[selectedStep].accent]
                    }`}
                  >
                    Step {WORKFLOW_STEPS[selectedStep].step} of 05
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-rose-500" />
                    {WORKFLOW_STEPS[selectedStep].metric}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {WORKFLOW_STEPS[selectedStep].title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {WORKFLOW_STEPS[selectedStep].detail}
                </p>

                {/* Step progress visualizer */}
                <div className="mt-8 grid grid-cols-5 gap-2">
                  {WORKFLOW_STEPS.map((st, idx) => (
                    <button
                      key={st.step}
                      onClick={() => setSelectedStep(idx)}
                      className="group text-left"
                    >
                      <div
                        className={`h-2 rounded-full transition-all ${
                          idx <= selectedStep ? 'bg-rose-600' : 'bg-slate-200 group-hover:bg-slate-300'
                        }`}
                      />
                      <span
                        className={`mt-1.5 block truncate text-[10px] font-bold ${
                          idx === selectedStep ? 'text-rose-600' : 'text-slate-400'
                        }`}
                      >
                        {st.step}. {st.short}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <span className="text-xs font-medium text-slate-500">
                  Experience this step live inside the simulator
                </span>
                <button
                  onClick={() => openTab('prototype')}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-rose-600"
                >
                  Open Live Prototype
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE: WHAT MAKES LIFELINK UNIQUE */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
              What Makes LifeLink Unique?
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Traditional systems vs. LifeLink
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Unlike traditional apps limited to SOS calls or emergency contacts, LifeLink connects
              the complete emergency response chain end-to-end.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 shadow-soft">
            <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50 px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              <div className="col-span-4">Capability</div>
              <div className="col-span-4 text-slate-500">Traditional Systems</div>
              <div className="col-span-4 text-rose-600">LifeLink Platform</div>
            </div>
            <div className="divide-y divide-slate-100 bg-white">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.aspect}
                  className="grid grid-cols-1 gap-2 px-6 py-4 transition hover:bg-slate-50/70 sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <div className="font-bold text-slate-900 sm:col-span-4">{row.aspect}</div>
                  <div className="flex items-center gap-2 text-sm text-slate-500 sm:col-span-4">
                    <XCircle className="h-4 w-4 shrink-0 text-slate-300" />
                    <span>{row.traditional}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 sm:col-span-4">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{row.lifelink}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
              Key Features
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Engineered for high-stress reliability
            </h2>
          </div>
          <button
            onClick={() => openTab('dashboard')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-600 hover:text-rose-700"
          >
            Inspect Live Dashboard <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {KEY_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                onClick={() => openTab(feat.target)}
                className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft"
              >
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${feat.color}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-rose-600">
                  Explore module <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TARGET USERS & EXPECTED IMPACT */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Target Users */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
              Target Users
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              One connected road safety ecosystem
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              LifeLink unites citizens, medical volunteers, ambulance fleets, hospitals, and
              authorities on a single real-time incident backbone.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {TARGET_USERS.map((u, idx) => {
                const Icon = USER_ICONS[idx % USER_ICONS.length];
                return (
                  <div
                    key={u.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-800 shadow-sm ring-1 ring-slate-200">
                        <Icon className="h-4 w-4 text-rose-600" />
                      </span>
                      <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                        {u.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-slate-900">{u.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{u.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Expected Impact Bar Chart */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Expected Impact
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              Drastically compressing response delays
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              Simulated timeline comparison illustrating how automatic reporting and nearby
              responder mobilization save critical golden-hour minutes.
            </p>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-6">
              <div className="mb-5 flex items-center justify-end gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  Traditional Flow
                </span>
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  LifeLink Platform
                </span>
              </div>

              <div className="space-y-5">
                {IMPACT_BARS.map((bar) => {
                  const maxVal = 1400;
                  const tradPct = Math.max(8, (bar.traditional / maxVal) * 100);
                  const lifePct = Math.max(4, (bar.lifelink / maxVal) * 100);
                  return (
                    <div key={bar.stage}>
                      <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-800">
                        <span>{bar.stage}</span>
                        <span className="font-mono text-emerald-700">
                          {Math.round(((bar.traditional - bar.lifelink) / bar.traditional) * 100)}% faster
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/70">
                            <div
                              className="h-full rounded-full bg-slate-400 transition-all duration-700"
                              style={{ width: `${tradPct}%` }}
                            />
                          </div>
                          <span className="w-32 text-right font-mono text-[11px] text-slate-500">
                            {bar.labelTrad}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-emerald-100">
                            <div
                              className="h-full rounded-full bg-emerald-500 transition-all duration-700"
                              style={{ width: `${lifePct}%` }}
                            />
                          </div>
                          <span className="w-32 text-right font-mono text-[11px] font-bold text-emerald-700">
                            {bar.labelLife}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 text-[11px] text-slate-500">
                *Illustrative prototype comparison estimates demonstrating workflow acceleration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROTOTYPE SCOPE CHECKLIST */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-navy-950 via-slate-900 to-slate-900 p-8 text-white shadow-elevated sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Prototype Development Scope
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Every deliverable works live in this web app
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Click any of the 7 prototype components below to jump straight into its interactive
                demonstration.
              </p>
            </div>
            <button
              onClick={() => openTab('prototype')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow-red transition hover:bg-rose-500"
            >
              <Activity className="h-4 w-4" />
              Run Full Demo Flow
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SCOPE_ITEMS.map((item) => (
              <button
                key={item.num}
                onClick={() => openTab(item.tab)}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-rose-400/50 hover:bg-white/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 font-mono text-xs font-bold text-rose-300">
                      0{item.num}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-white group-hover:text-rose-200">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{item.note}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-rose-300">
                  Launch <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}

            {/* 8th CTA tile for balanced 4x2 grid */}
            <button
              onClick={() => launchDemo('minor-fender')}
              className="flex flex-col items-start justify-center rounded-2xl border border-dashed border-amber-400/40 bg-amber-500/10 p-4 text-left transition hover:border-amber-300 hover:bg-amber-500/20"
            >
              <Timer className="h-6 w-6 text-amber-300" />
              <h3 className="mt-2 text-sm font-bold text-amber-200">Test False-Alert Cancel</h3>
              <p className="mt-1 text-xs text-amber-100/75">
                Simulate a minor 2.9G bump and cancel inside the 30-second window.
              </p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

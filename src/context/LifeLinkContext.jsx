import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  PRESET_LOCATIONS,
  CRASH_SCENARIOS,
  INITIAL_RESPONDERS,
  INITIAL_AMBULANCES,
  INITIAL_HOSPITALS,
  HISTORICAL_INCIDENTS,
  haversineKm,
} from '../data/mockData';
import { playBeep, playAlertChime, playSuccessChime } from '../utils/audio';

const LifeLinkContext = createContext(null);

function nowTime() {
  return new Date().toLocaleTimeString('en-IN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function makeLog(tag, message, tone = 'neutral') {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: nowTime(),
    tag,
    message,
    tone,
  };
}

export function LifeLinkProvider({ children }) {
  const [activeTab, setActiveTab] = useState('overview'); // overview | prototype | dashboard | responders | hospitals
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [timerDuration, setTimerDuration] = useState(30); // 30s default per specification

  // Core entity stores
  const [responders, setResponders] = useState(INITIAL_RESPONDERS);
  const [ambulances] = useState(INITIAL_AMBULANCES);
  const [hospitals] = useState(INITIAL_HOSPITALS);
  const [incidents, setIncidents] = useState(HISTORICAL_INCIDENTS);

  // Selected crash scenario & location for simulation
  const [selectedScenarioId, setSelectedScenarioId] = useState(CRASH_SCENARIOS[0].id);
  const [selectedLocation, setSelectedLocation] = useState(PRESET_LOCATIONS[0]);

  // Live incident simulation lifecycle:
  // 'idle' | 'countdown' | 'cancelled' | 'alerted' | 'resolved'
  const [simPhase, setSimPhase] = useState('idle');
  const [countdown, setCountdown] = useState(30);
  const [activeIncident, setActiveIncident] = useState(null);

  // Responder notifications for active incident:
  // [{ responderId, name, role, badge, distanceKm, etaMin, initials, accent, status: 'pending'|'accepted'|'declined'|'arrived', progress: 0..1 }]
  const [notifications, setNotifications] = useState([]);

  // Ambulance & Hospital coordination state
  // phase: 'idle' | 'dispatched' | 'enroute_scene' | 'on_scene' | 'transporting' | 'handover'
  const [ambulanceDispatch, setAmbulanceDispatch] = useState({
    phase: 'idle',
    ambulanceId: null,
    hospitalId: null,
    progress: 0, // 0..100 for current leg
    etaSec: 0,
    hospitalNotified: false,
    erBedReserved: null,
    traumaTeamReady: false,
    packetSentAt: null,
  });

  // Live telemetry event timeline
  const [timeline, setTimeline] = useState([
    makeLog('SYSTEM', 'LifeLink sensor telemetry & GPS listener active (Simulated IIT Madras Zone).', 'info'),
  ]);

  const soundRef = useRef(soundEnabled);
  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const appendLog = useCallback((tag, message, tone = 'neutral') => {
    setTimeline((prev) => [makeLog(tag, message, tone), ...prev].slice(0, 60));
  }, []);

  // Helper to pick best hospital & ambulance by severity and distance
  const selectBestHospital = useCallback(
    (lat, lng, severity) => {
      const scored = hospitals.map((h) => {
        const dist = haversineKm(lat, lng, h.lat, h.lng);
        const traumaBonus = severity === 'Critical' && h.traumaLevel.includes('Level I') ? -1.4 : 0;
        return { hospital: h, score: dist + traumaBonus, dist };
      });
      scored.sort((a, b) => a.score - b.score);
      return scored[0];
    },
    [hospitals]
  );

  const selectBestAmbulance = useCallback(
    (lat, lng, severity) => {
      const exactTier = ambulances.find((a) => a.tier === severity);
      if (exactTier) return { ambulance: exactTier, dist: haversineKm(lat, lng, exactTier.lat, exactTier.lng) };
      const sorted = [...ambulances].sort(
        (a, b) => haversineKm(lat, lng, a.lat, a.lng) - haversineKm(lat, lng, b.lat, b.lng)
      );
      return { ambulance: sorted[0], dist: haversineKm(lat, lng, sorted[0].lat, sorted[0].lng) };
    },
    [ambulances]
  );

  // Trigger simulated accident detection
  const triggerAccident = useCallback(
    (scenarioOverrideId = null, locationOverride = null, skipToAlert = false) => {
      const scenario = CRASH_SCENARIOS.find((s) => s.id === (scenarioOverrideId || selectedScenarioId)) || CRASH_SCENARIOS[0];
      const loc = locationOverride || selectedLocation;
      const incId = `LL-${Math.floor(2410 + Math.random() * 580)}`;

      const newInc = {
        id: incId,
        scenarioId: scenario.id,
        title: scenario.title,
        vehicleType: scenario.vehicleType,
        mode: scenario.mode,
        severity: scenario.severity,
        gForce: scenario.gForce,
        speedKmh: scenario.speedKmh,
        tiltDeg: scenario.tiltDeg,
        airbagDeployed: scenario.airbagDeployed,
        confidence: scenario.confidence,
        recommendedTier: scenario.recommendedTier,
        locationName: loc.name,
        shortName: loc.shortName,
        lat: loc.lat,
        lng: loc.lng,
        detectedAt: nowTime(),
        status: skipToAlert ? 'Active Alert' : 'Confirming (30s)',
      };

      setSelectedScenarioId(scenario.id);
      setSelectedLocation(loc);
      setActiveIncident(newInc);
      setNotifications([]);
      setAmbulanceDispatch({
        phase: 'idle',
        ambulanceId: null,
        hospitalId: null,
        progress: 0,
        etaSec: 0,
        hospitalNotified: false,
        erBedReserved: null,
        traumaTeamReady: false,
        packetSentAt: null,
      });

      appendLog(
        'DETECT',
        `${scenario.title} detected at ${loc.shortName} (${scenario.gForce}G · ${scenario.speedKmh} km/h · Severity: ${scenario.severity}).`,
        'danger'
      );

      if (soundRef.current) playAlertChime();

      if (skipToAlert) {
        setCountdown(0);
        setSimPhase('alerted');
      } else {
        setCountdown(timerDuration);
        setSimPhase('countdown');
        appendLog(
          'WINDOW',
          `${timerDuration}-second cancellation window opened to prevent false emergency alerts.`,
          'warning'
        );
      }
    },
    [selectedScenarioId, selectedLocation, timerDuration, appendLog]
  );

  // Escalate incident: notify nearby responders + dispatch ambulance + notify hospital
  const escalateIncident = useCallback(
    (reasonText = '30s confirmation window expired — no response') => {
      if (!activeIncident) return;

      const sortedResponders = responders
        .filter((r) => r.availability === 'Online')
        .map((r) => {
          const dist = haversineKm(activeIncident.lat, activeIncident.lng, r.lat, r.lng);
          const etaMin = Math.max(1.5, Number((dist * 2.1 + 0.6).toFixed(1)));
          return {
            responderId: r.id,
            name: r.name,
            role: r.role,
            badge: r.badge,
            initials: r.initials,
            accent: r.accent,
            distanceKm: dist,
            etaMin,
            status: 'pending',
            progress: 0,
            notifiedAt: nowTime(),
            queueOrder: dist,
          };
        })
        .sort((a, b) => a.distanceKm - b.distanceKm);

      // Initially notify top 3 closest responders; remaining are on standby backup
      const initialBatch = sortedResponders.map((r, idx) => ({
        ...r,
        status: idx < 3 ? 'pending' : 'standby',
      }));

      const bestAmb = selectBestAmbulance(activeIncident.lat, activeIncident.lng, activeIncident.severity);
      const bestHosp = selectBestHospital(activeIncident.lat, activeIncident.lng, activeIncident.severity);
      const ambEtaSec = Math.max(140, Math.round(bestAmb.dist * 110 + 95));

      setNotifications(initialBatch);
      setAmbulanceDispatch({
        phase: 'enroute_scene',
        ambulanceId: bestAmb.ambulance.id,
        hospitalId: bestHosp.hospital.id,
        progress: 6,
        etaSec: ambEtaSec,
        hospitalNotified: true,
        erBedReserved: `ER-Bay ${Math.floor(2 + Math.random() * 5)}`,
        traumaTeamReady: true,
        packetSentAt: nowTime(),
      });

      setActiveIncident((prev) => (prev ? { ...prev, status: 'Active Alert' } : null));

      // Upsert into dashboard incidents list
      setIncidents((prev) => {
        const filtered = prev.filter((item) => item.id !== activeIncident.id);
        return [
          {
            id: activeIncident.id,
            timestamp: `Live, ${nowTime()}`,
            locationName: activeIncident.locationName,
            lat: activeIncident.lat,
            lng: activeIncident.lng,
            mode: activeIncident.mode,
            severity: activeIncident.severity,
            gForce: activeIncident.gForce,
            speedKmh: activeIncident.speedKmh,
            status: 'Active Alert',
            responderName: 'Awaiting acceptance',
            ambulanceId: bestAmb.ambulance.id,
            hospitalName: bestHosp.hospital.name,
            responseTimeSec: 0,
            countdownOutcome: reasonText,
          },
          ...filtered,
        ];
      });

      appendLog('ALERT', `Emergency alert broadcasted automatically (${reasonText}).`, 'danger');
      appendLog(
        'RESPONDER',
        `Push alerts sent to ${Math.min(3, sortedResponders.length)} nearest verified responders within radius.`,
        'info'
      );
      appendLog(
        'AMBULANCE',
        `${bestAmb.ambulance.id} (${bestAmb.ambulance.type}) dispatched — live route calculated (${bestAmb.dist} km).`,
        'info'
      );
      appendLog(
        'HOSPITAL',
        `Advance trauma packet sent to ${bestHosp.hospital.name} — ER bay reserved & team placed on standby.`,
        'success'
      );

      if (soundRef.current) playAlertChime();
    },
    [activeIncident, responders, selectBestAmbulance, selectBestHospital, appendLog]
  );

  // Trigger escalation when simPhase switches to 'alerted' directly (manual skip)
  const escalatedForIdRef = useRef(null);
  useEffect(() => {
    if (simPhase === 'alerted' && activeIncident && escalatedForIdRef.current !== activeIncident.id) {
      escalatedForIdRef.current = activeIncident.id;
      escalateIncident(
        activeIncident.mode === 'Manual SOS'
          ? 'Manual SOS confirmed immediately'
          : 'Auto-alert triggered (countdown skipped or reached 0s)'
      );
    }
    if (simPhase === 'idle' || simPhase === 'cancelled') {
      escalatedForIdRef.current = null;
    }
  }, [simPhase, activeIncident, escalateIncident]);

  // Countdown tick effect
  useEffect(() => {
    if (simPhase !== 'countdown') return;
    if (countdown <= 0) {
      setSimPhase('alerted');
      return;
    }
    const timer = setTimeout(() => {
      setCountdown((c) => {
        const next = c - 1;
        if (soundRef.current && next > 0 && next <= 10) {
          playBeep(next <= 3 ? 980 : 720, 0.06, 0.045, 'sine');
        }
        return next;
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [simPhase, countdown]);

  // Cancel alert during 30s window
  const cancelAlert = useCallback(() => {
    if (!activeIncident) return;
    const savedAt = countdown;
    setSimPhase('cancelled');
    setActiveIncident((prev) => (prev ? { ...prev, status: 'Cancelled (Safe)' } : null));

    setIncidents((prev) => [
      {
        id: activeIncident.id,
        timestamp: `Today, ${nowTime()}`,
        locationName: activeIncident.locationName,
        lat: activeIncident.lat,
        lng: activeIncident.lng,
        mode: activeIncident.mode,
        severity: activeIncident.severity,
        gForce: activeIncident.gForce,
        speedKmh: activeIncident.speedKmh,
        status: 'Cancelled',
        responderName: '—',
        ambulanceId: '—',
        hospitalName: '—',
        responseTimeSec: 0,
        countdownOutcome: `Cancelled at ${savedAt}s (Victim Safe)`,
      },
      ...prev.filter((item) => item.id !== activeIncident.id),
    ]);

    appendLog('CANCELLED', `False alert prevented! Victim confirmed safe with ${savedAt}s remaining.`, 'success');
    if (soundRef.current) playSuccessChime();
  }, [activeIncident, countdown, appendLog]);

  // Skip countdown and trigger emergency right away
  const triggerNow = useCallback(() => {
    if (simPhase !== 'countdown') return;
    setCountdown(0);
    setSimPhase('alerted');
  }, [simPhase]);

  // Responder Accept / Decline handler
  const respondToAlert = useCallback(
    (responderId, decision) => {
      setNotifications((prev) => {
        const target = prev.find((n) => n.responderId === responderId);
        if (!target) return prev;

        let next = prev.map((n) =>
          n.responderId === responderId ? { ...n, status: decision, progress: decision === 'accepted' ? 8 : 0 } : n
        );

        if (decision === 'accepted') {
          appendLog(
            'ACCEPTED',
            `${target.name} (${target.distanceKm} km away) ACCEPTED the rescue alert — routing to accident GPS.`,
            'success'
          );
          if (soundRef.current) playSuccessChime();
          setIncidents((incPrev) =>
            incPrev.map((item) =>
              activeIncident && item.id === activeIncident.id
                ? { ...item, responderName: target.name, status: 'Responder En Route' }
                : item
            )
          );
        } else {
          appendLog(
            'DECLINED',
            `${target.name} declined request — LifeLink automatically expanding alert to standby responder.`,
            'warning'
          );
          const standbyIdx = next.findIndex((n) => n.status === 'standby');
          if (standbyIdx !== -1) {
            const backup = next[standbyIdx];
            next[standbyIdx] = { ...backup, status: 'pending', notifiedAt: nowTime() };
            appendLog(
              'REASSIGN',
              `Backup responder ${backup.name} (${backup.distanceKm} km) notified automatically.`,
              'info'
            );
          }
        }
        return next;
      });
    },
    [appendLog, activeIncident]
  );

  // Animate accepted responders & ambulance movement during alerted phase
  useEffect(() => {
    if (simPhase !== 'alerted') return;
    const interval = setInterval(() => {
      // Advance accepted responders toward crash site
      setNotifications((prev) =>
        prev.map((n) => {
          if (n.status === 'accepted' && n.progress < 100) {
            const nextProg = Math.min(100, n.progress + 5.5);
            if (nextProg === 100) {
              appendLog('ARRIVED', `${n.name} arrived on scene and began first-aid stabilization.`, 'success');
              return { ...n, progress: 100, status: 'arrived' };
            }
            return { ...n, progress: nextProg };
          }
          return n;
        })
      );

      // Advance ambulance legs
      setAmbulanceDispatch((prev) => {
        if (prev.phase === 'enroute_scene') {
          const nextProg = Math.min(100, prev.progress + 4.5);
          const nextEta = Math.max(0, prev.etaSec - 9);
          if (nextProg >= 100) {
            appendLog('ON SCENE', `Ambulance ${prev.ambulanceId} arrived at crash site. Trauma stabilization underway.`, 'info');
            return { ...prev, phase: 'on_scene', progress: 0, etaSec: 0 };
          }
          return { ...prev, progress: nextProg, etaSec: nextEta };
        }
        if (prev.phase === 'on_scene') {
          const nextProg = Math.min(100, prev.progress + 18);
          if (nextProg >= 100) {
            const hosp = hospitals.find((h) => h.id === prev.hospitalId);
            appendLog(
              'TRANSPORT',
              `${prev.ambulanceId} departing for ${hosp?.shortName || 'Hospital'} with live vitals streaming.`,
              'info'
            );
            return { ...prev, phase: 'transporting', progress: 4, etaSec: 210 };
          }
          return { ...prev, progress: nextProg };
        }
        if (prev.phase === 'transporting') {
          const nextProg = Math.min(100, prev.progress + 5.5);
          const nextEta = Math.max(0, prev.etaSec - 11);
          if (nextProg >= 100) {
            const hosp = hospitals.find((h) => h.id === prev.hospitalId);
            appendLog(
              'HANDOVER',
              `Patient handed over to ${hosp?.name || 'Trauma ER'} (${prev.erBedReserved}). Emergency response completed.`,
              'success'
            );
            setSimPhase('resolved');
            setActiveIncident((act) => (act ? { ...act, status: 'Handed Over' } : null));
            setIncidents((incPrev) =>
              incPrev.map((item) =>
                activeIncident && item.id === activeIncident.id
                  ? { ...item, status: 'Handed Over', responseTimeSec: 186 }
                  : item
              )
            );
            if (soundRef.current) playSuccessChime();
            return { ...prev, phase: 'handover', progress: 100, etaSec: 0 };
          }
          return { ...prev, progress: nextProg, etaSec: nextEta };
        }
        return prev;
      });
    }, 850);

    return () => clearInterval(interval);
  }, [simPhase, appendLog, hospitals, activeIncident]);

  // Reset simulator
  const resetSimulation = useCallback(() => {
    setSimPhase('idle');
    setCountdown(timerDuration);
    setActiveIncident(null);
    setNotifications([]);
    setAmbulanceDispatch({
      phase: 'idle',
      ambulanceId: null,
      hospitalId: null,
      progress: 0,
      etaSec: 0,
      hospitalNotified: false,
      erBedReserved: null,
      traumaTeamReady: false,
      packetSentAt: null,
    });
    appendLog('RESET', 'Simulation reset to standby monitoring mode.', 'neutral');
  }, [timerDuration, appendLog]);

  // Toggle responder availability from Responder Directory view
  const toggleResponderAvailability = useCallback((id) => {
    setResponders((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              availability: r.availability === 'Online' ? 'Offline' : 'Online',
            }
          : r
      )
    );
  }, []);

  // Reassign hospital during active coordination
  const switchHospital = useCallback(
    (hospitalId) => {
      const hosp = hospitals.find((h) => h.id === hospitalId);
      if (!hosp) return;
      setAmbulanceDispatch((prev) => ({
        ...prev,
        hospitalId,
        hospitalNotified: true,
        erBedReserved: `ER-Bay ${Math.floor(1 + Math.random() * 6)}`,
        packetSentAt: nowTime(),
      }));
      appendLog('ROUTING', `Hospital destination updated to ${hosp.name}. Advance ER notice re-sent.`, 'info');
    },
    [hospitals, appendLog]
  );

  // Derived metrics for dashboard
  const acceptedCount = notifications.filter((n) => n.status === 'accepted' || n.status === 'arrived').length;
  const pendingCount = notifications.filter((n) => n.status === 'pending').length;
  const cancelledCount = incidents.filter((i) => i.status === 'Cancelled').length;
  const activeAlertCount = incidents.filter(
    (i) => i.status === 'Active Alert' || i.status === 'Responder En Route'
  ).length;

  return (
    <LifeLinkContext.Provider
      value={{
        activeTab,
        setActiveTab,
        soundEnabled,
        setSoundEnabled,
        timerDuration,
        setTimerDuration,
        responders,
        ambulances,
        hospitals,
        incidents,
        selectedScenarioId,
        setSelectedScenarioId,
        selectedLocation,
        setSelectedLocation,
        simPhase,
        countdown,
        activeIncident,
        notifications,
        ambulanceDispatch,
        timeline,
        acceptedCount,
        pendingCount,
        cancelledCount,
        activeAlertCount,
        triggerAccident,
        cancelAlert,
        triggerNow,
        respondToAlert,
        resetSimulation,
        toggleResponderAvailability,
        switchHospital,
      }}
    >
      {children}
    </LifeLinkContext.Provider>
  );
}

export function useLifeLink() {
  const ctx = useContext(LifeLinkContext);
  if (!ctx) throw new Error('useLifeLink must be used within LifeLinkProvider');
  return ctx;
}

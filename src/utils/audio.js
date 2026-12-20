// Lightweight Web Audio API alert tone generator (no external mp3 dependencies)
let audioCtx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playBeep(freq = 820, duration = 0.09, volume = 0.06, type = 'sine') {
  const ctx = getContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

export function playAlertChime() {
  playBeep(740, 0.14, 0.08, 'triangle');
  setTimeout(() => playBeep(980, 0.22, 0.09, 'triangle'), 160);
}

export function playSuccessChime() {
  playBeep(523.25, 0.11, 0.07, 'sine');
  setTimeout(() => playBeep(659.25, 0.16, 0.07, 'sine'), 120);
}

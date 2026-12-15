// Mirror Harbor — synthesized WebAudio sounds. No audio files, no network.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A bright two-note chime; the second note climbs with the combo streak.
export function playFound(combo = 1) {
  const base = 660 * Math.pow(2, Math.min(combo - 1, 6) / 12);
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
}

export function playWrong() {
  tone(190, 0, 0.22, 'square', 0.07, 130);
  tone(96, 0, 0.24, 'triangle', 0.12, 74);
}

export function playHint() {
  tone(1180, 0, 0.4, 'sine', 0.08, 1760);
  tone(1560, 0.1, 0.45, 'sine', 0.06, 2090);
}

export function playClick() {
  tone(520, 0, 0.08, 'triangle', 0.08);
}

export function playFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.15));
  tone(261.63, 0, 0.9, 'sine', 0.08);
  tone(392, 0.26, 0.8, 'sine', 0.08);
}

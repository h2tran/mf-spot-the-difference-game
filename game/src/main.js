// Mirror Harbor — a spot-the-difference game in three painted scenes.
// Two near-identical pictures sit side by side (ORIGINAL and MIRROR); click
// either one where they differ. Found differences get a golden ring on BOTH
// pictures, and the header always shows how many remain.
//
// Controls: mouse click / tap to mark · arrows or WASD move the reticle,
// Tab or Q/E switch picture, Enter/Space mark · H hint · R restart scene ·
// 1/2/3 jump scene · P pause · M mute.

import { SCENES } from './scenes.js';
import { PIC_W, PIC_H, circ, ell, line, fillRR, text, vgrad, star } from './art-kit.js';
import { playFound, playWrong, playHint, playClick, playFanfare, setMuted, isMuted } from './audio.js';

const W = 1280;
const H = 720;
const PANELS = [
  { x: 24, y: 96, w: 604, h: 536, label: 'ORIGINAL', variant: 0 },
  { x: 652, y: 96, w: 604, h: 536, label: 'MIRROR', variant: 1 },
];
const PIC_DX = 10;
const PIC_DY = 26;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const S = {
  mode: 'start', // start | playing | paused | complete | victory
  sceneIndex: 0,
  found: new Set(),
  markerAt: new Map(),
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  score: 0,
  scoreAtSceneStart: 0,
  elapsed: 0,
  combo: 0,
  lastFindElapsed: -99,
  toast: null,
  wrongMarks: [],
  hintIndex: -1,
  hintUntil: 0,
  shakePanel: -1,
  shakeUntil: 0,
  pendingCompleteAt: 0,
  totalTime: 0,
  totalMistakes: 0,
  scenesCleared: 0,
  mouse: { panel: -1, x: 0, y: 0 },
  reticle: { panel: 1, x: PIC_W / 2, y: PIC_H / 2, visible: false },
  buttons: [],
};

const scene = () => SCENES[S.sceneIndex];
const remaining = () => scene().differences.length - S.found.size;
const now = () => performance.now() / 1000;

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function showToast(message, seconds = 2.6) {
  S.toast = { message, until: now() + seconds };
}

// ------------------------------------------------------------------ flow

function startScene(index, keepScore = true) {
  S.sceneIndex = index;
  S.found = new Set();
  S.markerAt = new Map();
  S.mistakes = 0;
  S.hintsLeft = 3;
  S.hintsUsed = 0;
  S.elapsed = 0;
  S.combo = 0;
  S.lastFindElapsed = -99;
  S.wrongMarks = [];
  S.hintIndex = -1;
  S.pendingCompleteAt = 0;
  if (!keepScore) { S.score = 0; S.totalTime = 0; S.totalMistakes = 0; S.scenesCleared = 0; }
  S.scoreAtSceneStart = S.score;
  S.mode = 'playing';
  S.reticle = { panel: 1, x: PIC_W / 2, y: PIC_H / 2, visible: false };
  showToast(`${scene().name} — ${scene().tagline}`, 3.2);
}

function markFound(index, options = {}) {
  if (S.found.has(index)) return false;
  S.found.add(index);
  S.markerAt.set(index, options.steady ? now() - 10 : now());
  if (options.quiet) return true;
  S.combo = S.elapsed - S.lastFindElapsed <= 6 ? S.combo + 1 : 1;
  S.lastFindElapsed = S.elapsed;
  const points = 150 + 25 * (S.combo - 1);
  S.score += points;
  playFound(S.combo);
  const comboNote = S.combo > 1 ? `  ·  combo x${S.combo}` : '';
  showToast(`Found: ${scene().differences[index].label}   +${points}${comboNote}`);
  if (remaining() === 0) S.pendingCompleteAt = now() + 0.75;
  return true;
}

function attemptMark(panel, x, y) {
  if (S.mode !== 'playing' || S.pendingCompleteAt) return;
  const diffs = scene().differences;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0 && S.found.has(best)) {
    showToast('Already found — keep looking.', 1.6);
    return;
  }
  if (best >= 0) {
    markFound(best);
    return;
  }
  S.mistakes += 1;
  S.combo = 0;
  S.score = Math.max(0, S.score - 25);
  S.wrongMarks.push({ panel, x, y, at: now() });
  S.shakePanel = panel;
  S.shakeUntil = now() + 0.32;
  playWrong();
  showToast('Not a difference.  −25', 1.6);
}

function useHint() {
  if (S.mode !== 'playing' || S.hintsLeft <= 0 || remaining() === 0) return;
  const unfound = scene().differences.map((_, i) => i).filter((i) => !S.found.has(i));
  S.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  S.hintUntil = now() + 2.6;
  S.hintsLeft -= 1;
  S.hintsUsed += 1;
  S.score = Math.max(0, S.score - 60);
  playHint();
  showToast('Hint: watch the pulsing circle.  −60', 2.2);
}

function completeScene() {
  S.pendingCompleteAt = 0;
  S.totalTime += S.elapsed;
  S.totalMistakes += S.mistakes;
  S.scenesCleared += 1;
  const parBonus = Math.max(0, Math.round((scene().parSeconds - S.elapsed) * 2));
  S.score += parBonus;
  S.lastParBonus = parBonus;
  playFanfare();
  S.mode = S.sceneIndex === SCENES.length - 1 ? 'victory' : 'complete';
}

function starGrade() {
  if (S.mistakes <= 2 && S.hintsUsed === 0 && S.elapsed <= scene().parSeconds) return 3;
  if (S.mistakes <= 5 && S.hintsUsed <= 1) return 2;
  return 1;
}

// ------------------------------------------------------- screenshot staging
// Deterministic mid-game states for the entry screenshots. Found differences
// go through markFound exactly as a click would set them, just quietly.

function stageShot(name) {
  const stage = (sceneIndex, foundList, elapsed, mistakes, score, toast) => {
    startScene(sceneIndex, false);
    for (const i of foundList) markFound(i, { quiet: true, steady: true });
    S.elapsed = elapsed;
    S.mistakes = mistakes;
    S.score = score;
    S.scoreAtSceneStart = 0;
    S.toast = { message: toast, until: now() + 600 };
    S.reticle = { panel: 1, x: 392, y: 150, visible: true };
  };
  if (name === 'cover') {
    stage(0, [0, 1, 3, 6], 107, 1, 725, 'Found: The big sail turned coral   +175  ·  combo x2');
  } else if (name === 'market') {
    stage(1, [0, 2, 3, 5, 8], 132, 2, 940, 'Found: The bicycle frame turned blue   +150');
  } else if (name === 'winter') {
    stage(2, [0, 2, 4, 5, 6, 8], 168, 3, 1210, 'Found: The snowman scarf turned teal   +175  ·  combo x2');
  } else if (name === 'win') {
    stage(0, [0, 1, 2, 3, 4, 5, 6, 7], 142, 2, 1390, '');
    S.toast = null;
    S.hintsUsed = 1;
    S.hintsLeft = 2;
    S.lastParBonus = 16;
    S.mode = 'complete';
  } else if (name === 'start') {
    startScene(0, false);
    S.mode = 'start';
    S.toast = null;
  }
}

// ------------------------------------------------------------------ input

function panelAt(mx, my) {
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    const x = mx - (p.x + PIC_DX);
    const y = my - (p.y + PIC_DY);
    if (x >= 0 && x < PIC_W && y >= 0 && y < PIC_H) return { panel: i, x, y };
  }
  return null;
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
  };
}

canvas.addEventListener('mousemove', (event) => {
  const pos = canvasPos(event);
  const hit = panelAt(pos.x, pos.y);
  S.mouse = hit || { panel: -1, x: 0, y: 0 };
});

canvas.addEventListener('mouseleave', () => { S.mouse = { panel: -1, x: 0, y: 0 }; });

canvas.addEventListener('click', (event) => {
  const pos = canvasPos(event);
  for (const b of S.buttons) {
    if (pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h) {
      playClick();
      b.action();
      return;
    }
  }
  const hit = panelAt(pos.x, pos.y);
  if (hit) attemptMark(hit.panel, hit.x, hit.y);
});

const keysDown = new Set();
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'tab'].includes(key)) event.preventDefault();
  keysDown.add(key);
  if (key === 'tab' || key === 'q' || key === 'e') {
    S.reticle.panel = 1 - S.reticle.panel;
    S.reticle.visible = true;
  } else if (key === 'enter' || key === ' ') {
    if (S.mode === 'start') startScene(S.sceneIndex, false);
    else if (S.mode === 'complete') startScene(S.sceneIndex + 1);
    else if (S.mode === 'victory') startScene(0, false);
    else attemptMark(S.reticle.panel, S.reticle.x, S.reticle.y);
  } else if (key === 'h') useHint();
  else if (key === 'r' && S.mode !== 'start') startScene(S.sceneIndex);
  else if (key === 'p' || key === 'escape') {
    if (S.mode === 'playing') S.mode = 'paused';
    else if (S.mode === 'paused') S.mode = 'playing';
  } else if (key === 'm') setMuted(!isMuted());
  else if (key >= '1' && key <= '3') startScene(Number(key) - 1);
});
window.addEventListener('keyup', (event) => keysDown.delete(event.key.toLowerCase()));

function moveReticle(dt) {
  const speed = 340 * dt;
  let dx = 0;
  let dy = 0;
  if (keysDown.has('arrowleft') || keysDown.has('a')) dx -= speed;
  if (keysDown.has('arrowright') || keysDown.has('d')) dx += speed;
  if (keysDown.has('arrowup') || keysDown.has('w')) dy -= speed;
  if (keysDown.has('arrowdown') || keysDown.has('s')) dy += speed;
  if (dx || dy) {
    S.reticle.visible = true;
    S.reticle.x = Math.min(PIC_W - 4, Math.max(4, S.reticle.x + dx));
    S.reticle.y = Math.min(PIC_H - 4, Math.max(4, S.reticle.y + dy));
  }
}

// ------------------------------------------------------------------ drawing

function button(x, y, w, h, label, action, options = {}) {
  S.buttons.push({ x, y, w, h, action });
  const hover = S.mouseCanvas && S.mouseCanvas.x >= x && S.mouseCanvas.x <= x + w
    && S.mouseCanvas.y >= y && S.mouseCanvas.y <= y + h;
  fillRR(ctx, x, y, w, h, h / 2, options.fill || (hover ? '#f7b267' : '#3d3566'));
  ctx.strokeStyle = options.stroke || 'rgba(255,232,179,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, options.size || 19, options.color || '#fff3dd', 'center', 800, 'Verdana, sans-serif');
}

canvas.addEventListener('mousemove', (event) => { S.mouseCanvas = canvasPos(event); });

function drawHeader() {
  ctx.fillStyle = vgrad(ctx, 0, 92, [[0, '#241f47'], [1, '#1b1736']]);
  ctx.fillRect(0, 0, W, 92);
  line(ctx, 0, 92, W, 92, 'rgba(247,178,103,0.5)', 2);

  text(ctx, 'MIRROR HARBOR', 26, 30, 30, '#ffd166', 'left', 900);
  text(ctx, `Scene ${S.sceneIndex + 1} · ${scene().name}`, 27, 64, 20, '#cfc7f2', 'left', 700, 'Verdana, sans-serif');

  // The big remaining counter, centre stage.
  const rem = remaining();
  fillRR(ctx, 452, 12, 376, 68, 34, rem === 0 ? '#1f7a5c' : '#b03a48');
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(452, 12, 376, 68, 34); ctx.stroke();
  text(ctx, rem === 0 ? 'ALL FOUND!' : `${rem} REMAINING`, 640, 47, 40, '#ffffff', 'center', 900, 'Verdana, sans-serif');

  // Found count with progress dots.
  const total = scene().differences.length;
  text(ctx, `FOUND ${S.found.size} / ${total}`, 852, 26, 20, '#fff3dd', 'left', 900, 'Verdana, sans-serif');
  for (let i = 0; i < total; i++) {
    circ(ctx, 858 + i * 24, 52, 8, i < S.found.size ? '#ffd166' : 'rgba(255,243,221,0.22)');
    if (i < S.found.size) text(ctx, '✓', 858 + i * 24, 53, 12, '#7a4c00', 'center', 900, 'Verdana, sans-serif');
  }
  text(ctx, `TIME ${formatTime(S.elapsed)}`, 852, 76, 17, '#cfc7f2', 'left', 800, 'Verdana, sans-serif');
  text(ctx, `PAR ${formatTime(scene().parSeconds)}`, 982, 76, 17, '#8f86c2', 'left', 800, 'Verdana, sans-serif');

  text(ctx, `SCORE ${S.score}`, 1108, 26, 20, '#ffd166', 'left', 900, 'Verdana, sans-serif');
  text(ctx, `MISTAKES ${S.mistakes}`, 1108, 50, 16, S.mistakes ? '#f4a9c4' : '#cfc7f2', 'left', 800, 'Verdana, sans-serif');
  button(1108, 62, 148, 26, `HINT × ${S.hintsLeft}  (H)`, useHint, { size: 15, fill: S.hintsLeft ? '#3d3566' : '#2a2547' });
}

function drawMarker(d, index) {
  const age = now() - (S.markerAt.get(index) || 0);
  const pulse = age < 0.55 ? 1 + Math.sin((age / 0.55) * Math.PI) * 0.22 : 1;
  const r = Math.min(42, Math.max(25, d.r * 0.8)) * pulse;
  ctx.beginPath(); ctx.arc(d.x, d.y, r + 5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(20,16,40,0.65)'; ctx.lineWidth = 9; ctx.stroke();
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.arc(d.x, d.y, r - 6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,243,221,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
  // Check badge on the ring.
  const bx = d.x + r * 0.72;
  const by = d.y - r * 0.72;
  circ(ctx, bx, by, 14, '#1f9e6e');
  ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, '✓', bx, by + 1, 17, '#ffffff', 'center', 900, 'Verdana, sans-serif');
  if (age < 0.8) {
    ctx.beginPath(); ctx.arc(d.x, d.y, r + age * 46, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,209,102,${0.75 * (1 - age / 0.8)})`;
    ctx.lineWidth = 4; ctx.stroke();
  }
}

function drawReticle(x, y, strong) {
  const color = strong ? '#ffffff' : 'rgba(255,255,255,0.55)';
  ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(20,16,40,0.7)'; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2);
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke();
  line(ctx, x - 30, y, x - 12, y, color, 3.4);
  line(ctx, x + 12, y, x + 30, y, color, 3.4);
  line(ctx, x, y - 30, x, y - 12, color, 3.4);
  line(ctx, x, y + 12, x, y + 30, color, 3.4);
  circ(ctx, x, y, 3.4, strong ? '#ffd166' : 'rgba(255,209,102,0.7)');
}

function drawPanel(panelIndex) {
  const p = PANELS[panelIndex];
  let shakeX = 0;
  if (S.shakePanel === panelIndex && now() < S.shakeUntil) {
    shakeX = Math.sin(now() * 90) * 5 * (S.shakeUntil - now()) / 0.32;
  }
  ctx.save();
  ctx.translate(shakeX, 0);
  // Wooden frame and label strip.
  fillRR(ctx, p.x - 4, p.y - 4, p.w + 8, p.h + 8, 14, '#4a3226');
  fillRR(ctx, p.x, p.y, p.w, p.h, 10, '#2a2547');
  text(ctx, p.label, p.x + p.w / 2, p.y + 14, 17, panelIndex ? '#f4a9c4' : '#ffd166', 'center', 900, 'Verdana, sans-serif');
  text(ctx, panelIndex ? 'the changed copy' : 'the true picture', p.x + 14, p.y + 14, 13, 'rgba(207,199,242,0.75)', 'left', 700, 'Verdana, sans-serif');

  ctx.save();
  ctx.beginPath();
  ctx.rect(p.x + PIC_DX, p.y + PIC_DY, PIC_W, PIC_H);
  ctx.clip();
  ctx.translate(p.x + PIC_DX, p.y + PIC_DY);
  scene().paint(ctx, p.variant);

  // Hint pulse on both panels.
  if (S.hintIndex >= 0 && now() < S.hintUntil) {
    const d = scene().differences[S.hintIndex];
    const t = 1 - (S.hintUntil - now()) / 2.6;
    for (let k = 0; k < 2; k++) {
      const rr2 = 16 + ((t * 2 + k * 0.5) % 1) * (d.r + 22);
      ctx.beginPath(); ctx.arc(d.x, d.y, rr2, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(76,201,240,${0.85 - ((t * 2 + k * 0.5) % 1) * 0.7})`;
      ctx.lineWidth = 5; ctx.stroke();
    }
    circ(ctx, d.x, d.y, 6, '#4cc9f0');
  }

  // Found markers, identical on both pictures.
  scene().differences.forEach((d, i) => { if (S.found.has(i)) drawMarker(d, i); });

  // Wrong-click X marks fade out.
  for (const wm of S.wrongMarks) {
    if (wm.panel !== panelIndex) continue;
    const age = now() - wm.at;
    if (age > 0.9) continue;
    const a = 1 - age / 0.9;
    line(ctx, wm.x - 15, wm.y - 15, wm.x + 15, wm.y + 15, `rgba(230,57,70,${a})`, 8);
    line(ctx, wm.x + 15, wm.y - 15, wm.x - 15, wm.y + 15, `rgba(230,57,70,${a})`, 8);
  }

  // Mouse magnifier ring, mirrored faintly on the other picture.
  if (S.mode === 'playing' && S.mouse.panel >= 0) {
    drawReticle(S.mouse.x, S.mouse.y, S.mouse.panel === panelIndex);
  }
  // Keyboard reticle, mirrored faintly on the other picture.
  if (S.mode === 'playing' && S.reticle.visible) {
    drawReticle(S.reticle.x, S.reticle.y, S.reticle.panel === panelIndex);
  }
  ctx.restore();
  ctx.restore();
}

function drawFooter() {
  ctx.fillStyle = '#1b1736';
  ctx.fillRect(0, 640, W, 80);
  line(ctx, 0, 640, W, 640, 'rgba(247,178,103,0.5)', 2);

  if (S.toast && now() < S.toast.until && S.toast.message) {
    const w = Math.min(660, 44 + S.toast.message.length * 10.1);
    fillRR(ctx, 712 - w / 2, 650, w, 42, 21, '#ffd166');
    text(ctx, S.toast.message, 712, 672, 20, '#4a2c00', 'center', 900, 'Verdana, sans-serif');
  } else {
    text(ctx, 'Click either picture where they differ', 640, 662, 20, '#fff3dd', 'center', 800, 'Verdana, sans-serif');
  }
  text(ctx, 'Arrows/WASD reticle · Tab switch picture · Enter mark · H hint · R restart · P pause · M mute',
    640, 700, 15.5, '#8f86c2', 'center', 700, 'Verdana, sans-serif');

  SCENES.forEach((sc, i) => {
    button(24 + i * 118, 652, 108, 36, `${i + 1} ${sc.name.split(' ')[0]}`, () => startScene(i),
      { size: 15, fill: i === S.sceneIndex ? '#b03a48' : '#3d3566' });
  });
  button(1096, 652, 76, 36, S.mode === 'paused' ? 'RESUME' : 'PAUSE', () => {
    if (S.mode === 'playing') S.mode = 'paused';
    else if (S.mode === 'paused') S.mode = 'playing';
  }, { size: 14 });
  button(1180, 652, 76, 36, isMuted() ? 'SOUND ON' : 'MUTE', () => setMuted(!isMuted()), { size: 14 });
}

function overlayCard(w, h) {
  ctx.fillStyle = 'rgba(16,12,36,0.45)';
  ctx.fillRect(0, 92, W, 548);
  const x = 640 - w / 2;
  const y = 366 - h / 2;
  fillRR(ctx, x, y, w, h, 22, 'rgba(32,27,64,0.97)');
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.stroke();
  return { x, y };
}

function drawStartOverlay() {
  const { x, y } = overlayCard(640, 472);
  text(ctx, 'MIRROR HARBOR', 640, y + 58, 52, '#ffd166', 'center', 900);
  text(ctx, 'Spot the difference · three painted scenes', 640, y + 100, 20, '#cfc7f2', 'center', 700, 'Verdana, sans-serif');
  const lines = [
    'Two pictures, almost the same. One is the ORIGINAL,',
    'the other its MIRROR — with a handful of quiet changes.',
    '',
    'Click either picture where they differ. A golden ring',
    'marks the spot on both, and the counter drops.',
    'Wrong clicks cost 25 · hints cost 60 · combos pay extra.',
    'Keyboard: arrows move the reticle, Enter marks.',
  ];
  lines.forEach((ln, i) => text(ctx, ln, 640, y + 142 + i * 27, 19, '#fff3dd', 'center', 600, 'Verdana, sans-serif'));
  SCENES.forEach((sc, i) => {
    button(x + 42 + i * 192, y + 356, 176, 52, `${i + 1} · ${sc.name}`, () => startScene(i, false),
      { size: 16.5, fill: i === 0 ? '#b03a48' : '#3d3566' });
    text(ctx, `${sc.differences.length} differences`, x + 130 + i * 192, y + 430, 15, '#8f86c2', 'center', 700, 'Verdana, sans-serif');
  });
}

function drawCompleteOverlay() {
  const victory = S.mode === 'victory';
  const { y } = overlayCard(560, 420);
  text(ctx, victory ? 'ALL SCENES CLEAR!' : 'SCENE COMPLETE!', 640, y + 54, 40, '#ffd166', 'center', 900);
  text(ctx, victory ? 'Every mirror gave up its secrets.' : `${scene().name} — every difference found.`,
    640, y + 94, 19, '#cfc7f2', 'center', 700, 'Verdana, sans-serif');
  const stars = starGrade();
  for (let i = 0; i < 3; i++) {
    star(ctx, 640 + (i - 1) * 74, y + 148, i === 1 ? 36 : 29, i < stars ? '#ffd166' : 'rgba(255,243,221,0.22)');
  }
  const rows = victory
    ? [['Total time', formatTime(S.totalTime)], ['Total mistakes', String(S.totalMistakes)],
       ['Final scene time', formatTime(S.elapsed)], ['TOTAL SCORE', String(S.score)]]
    : [['Time', `${formatTime(S.elapsed)}  (par ${formatTime(scene().parSeconds)})`],
       ['Mistakes', String(S.mistakes)], ['Hints used', String(S.hintsUsed)],
       ['Speed bonus', `+${S.lastParBonus || 0}`], ['SCORE', String(S.score)]];
  rows.forEach(([label, value], i) => {
    const ry = y + 198 + i * 33;
    text(ctx, label, 640 - 190, ry, 19, '#cfc7f2', 'left', 700, 'Verdana, sans-serif');
    text(ctx, value, 640 + 190, ry, 21, '#fff3dd', 'right', 900, 'Verdana, sans-serif');
  });
  if (victory) {
    button(640 - 130, y + 352, 260, 50, 'PLAY AGAIN', () => startScene(0, false), { size: 20, fill: '#b03a48' });
  } else {
    button(640 - 250, y + 352, 240, 50, 'REPLAY SCENE', () => startScene(S.sceneIndex), { size: 18 });
    button(640 + 10, y + 352, 240, 50, `NEXT: ${SCENES[S.sceneIndex + 1].name.split(' ')[0].toUpperCase()} →`,
      () => startScene(S.sceneIndex + 1), { size: 18, fill: '#b03a48' });
  }
}

function drawPausedOverlay() {
  ctx.fillStyle = 'rgba(20,16,44,0.88)';
  ctx.fillRect(16, 92, W - 32, 548);
  text(ctx, 'PAUSED', 640, 330, 56, '#ffd166', 'center', 900);
  text(ctx, 'The pictures are hidden — no studying them now.', 640, 382, 20, '#cfc7f2', 'center', 700, 'Verdana, sans-serif');
  button(640 - 110, 420, 220, 50, 'RESUME  (P)', () => { S.mode = 'playing'; }, { size: 19, fill: '#b03a48' });
}

function draw() {
  S.buttons = [];
  ctx.fillStyle = '#17142b';
  ctx.fillRect(0, 0, W, H);
  drawPanel(0);
  drawPanel(1);
  drawHeader();
  drawFooter();
  if (S.mode === 'start') drawStartOverlay();
  else if (S.mode === 'complete' || S.mode === 'victory') drawCompleteOverlay();
  else if (S.mode === 'paused') drawPausedOverlay();
}

// ------------------------------------------------------------------ loop

let lastFrame = now();
function frame() {
  const t = now();
  const dt = Math.min(0.05, t - lastFrame);
  lastFrame = t;
  if (S.mode === 'playing') {
    S.elapsed += dt;
    moveReticle(dt);
    if (S.pendingCompleteAt && t >= S.pendingCompleteAt) completeScene();
  }
  S.wrongMarks = S.wrongMarks.filter((wm) => t - wm.at < 1);
  draw();
  requestAnimationFrame(frame);
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);
else { startScene(0, false); S.mode = 'start'; S.toast = null; }
requestAnimationFrame(frame);

// Small handle for automated play-testing.
window.__mirrorHarbor = {
  state: () => ({
    mode: S.mode, sceneIndex: S.sceneIndex, found: [...S.found],
    remaining: remaining(), mistakes: S.mistakes, hintsLeft: S.hintsLeft,
    score: S.score, elapsed: S.elapsed,
  }),
  differences: () => scene().differences.map((d) => ({ x: d.x, y: d.y, r: d.r, label: d.label })),
  attemptMark, startScene, useHint,
};

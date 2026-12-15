// Mirror Harbor — small canvas painting helpers shared by every scene.
// All art is original vector painting done at runtime; there are no image files.

export const PIC_W = 584;
export const PIC_H = 500;

// Deterministic pseudo-random stream. Every panel paint reseeds it, so the
// ORIGINAL and MIRROR pictures get identical texture speckles, stars and
// cobbles — the only visible differences are the planted ones.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function fillRR(ctx, x, y, w, h, r, color) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circ(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ell(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function ring(ctx, x, y, r, color, width = 4) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 800, font = 'Georgia, serif') {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

export function vgrad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function star(ctx, x, y, r, color, points = 5, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function cloud(ctx, x, y, s, color) {
  ell(ctx, x, y, 46 * s, 17 * s, color);
  ell(ctx, x - 30 * s, y + 5 * s, 30 * s, 13 * s, color);
  ell(ctx, x + 32 * s, y + 5 * s, 32 * s, 14 * s, color);
  ell(ctx, x + 2 * s, y - 12 * s, 28 * s, 15 * s, color);
}

export function gull(ctx, x, y, s, color) {
  curve(ctx, x - 16 * s, y, x - 7 * s, y - 9 * s, x, y, color, 3.2 * s);
  curve(ctx, x, y, x + 7 * s, y - 9 * s, x + 16 * s, y, color, 3.2 * s);
  circ(ctx, x, y + 1 * s, 2.6 * s, color);
}

export function pineTree(ctx, x, y, s, dark, light, snow = null) {
  fillRR(ctx, x - 5 * s, y - 26 * s, 10 * s, 28 * s, 3 * s, '#6b4630');
  const tiers = [[64, 0], [52, -42], [40, -80], [27, -114]];
  for (const [w, dy] of tiers) {
    poly(ctx, [[x - w * s, y - 18 * s + dy * s], [x + w * s, y - 18 * s + dy * s], [x, y - 78 * s + dy * s]], dark);
    poly(ctx, [[x, y - 78 * s + dy * s], [x + w * s, y - 18 * s + dy * s], [x, y - 18 * s + dy * s]], light);
    if (snow) {
      poly(ctx, [[x - w * 0.55 * s, y - 40 * s + dy * s], [x, y - 78 * s + dy * s], [x + w * 0.55 * s, y - 40 * s + dy * s], [x + w * 0.3 * s, y - 34 * s + dy * s], [x, y - 58 * s + dy * s], [x - w * 0.3 * s, y - 34 * s + dy * s]], snow);
    }
  }
}

export function lantern(ctx, x, y, s, lit, glowColor = 'rgba(255,196,86,0.35)') {
  if (lit) circ(ctx, x, y, 26 * s, glowColor);
  fillRR(ctx, x - 9 * s, y - 13 * s, 18 * s, 26 * s, 4 * s, '#2c2c38');
  fillRR(ctx, x - 6 * s, y - 9 * s, 12 * s, 18 * s, 3 * s, lit ? '#ffd166' : '#5a6b7d');
  if (lit) circ(ctx, x, y, 4 * s, '#fff3c4');
  poly(ctx, [[x - 12 * s, y - 13 * s], [x + 12 * s, y - 13 * s], [x, y - 22 * s]], '#2c2c38');
  line(ctx, x, y - 22 * s, x, y - 30 * s, '#2c2c38', 3 * s);
}

export function speckles(ctx, rnd, x, y, w, h, n, color, maxR = 2.2) {
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    ctx.arc(x + rnd() * w, y + rnd() * h, 0.8 + rnd() * maxR, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Soft vignette + inner frame so each picture reads as a framed painting.
export function pictureFinish(ctx) {
  const g = ctx.createRadialGradient(PIC_W / 2, PIC_H / 2, PIC_H * 0.42, PIC_W / 2, PIC_H / 2, PIC_H * 0.86);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(10,8,24,0.22)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PIC_W, PIC_H);
  ctx.strokeStyle = 'rgba(20,16,40,0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, PIC_W - 3, PIC_H - 3);
}

// Scene 3 — Winter Village. paintWinter(ctx, variant): variant 1 applies the
// ten planted differences listed in scenes.js, in the same order.

import { PIC_W, PIC_H, seeded, circ, ell, poly, line, curve, fillRR, text, vgrad, star, pineTree, lantern, speckles, pictureFinish } from './art-kit.js';

export function paintWinter(ctx, variant) {
  const diff = (i) => variant === 1;
  const rnd = seeded(555777);

  // Night sky, stars (difference 1: the brightest star), moon (difference 0).
  ctx.fillStyle = vgrad(ctx, 0, 330, [[0, '#141b3d'], [0.65, '#2b3a67'], [1, '#4a5d8f']]);
  ctx.fillRect(0, 0, PIC_W, 340);
  for (let i = 0; i < 110; i++) {
    const x = rnd() * PIC_W;
    const y = rnd() * 240;
    circ(ctx, x, y, 0.8 + rnd() * 1.7, `rgba(255,248,220,${0.45 + rnd() * 0.55})`);
  }
  if (!diff(1)) {
    star(ctx, 304, 68, 17, '#ffe8b3', 4);
    star(ctx, 304, 68, 8, '#fff8e7', 4);
    circ(ctx, 304, 68, 24, 'rgba(255,232,179,0.18)');
  }
  star(ctx, 452, 52, 9, '#ffe8b3', 4);
  star(ctx, 180, 44, 8, '#dbeafe', 4);
  circ(ctx, 92, 82, 58, 'rgba(240,240,210,0.16)');
  circ(ctx, 92, 82, 38, '#f5efcf');
  circ(ctx, 78, 70, 7, 'rgba(190,185,150,0.55)');
  circ(ctx, 104, 94, 5.5, 'rgba(190,185,150,0.5)');
  circ(ctx, 96, 66, 4, 'rgba(190,185,150,0.45)');
  if (diff(0)) circ(ctx, 116, 72, 33, '#1d2750');

  // Aurora ribbons.
  for (let band = 0; band < 3; band++) {
    ctx.beginPath();
    for (let x = 210; x <= PIC_W; x += 14) {
      const y = 44 + band * 20 + Math.sin(x / 68 + band) * 17;
      if (x === 210) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = ['rgba(94,234,212,0.30)', 'rgba(167,139,250,0.26)', 'rgba(94,234,212,0.18)'][band];
    ctx.lineWidth = 13 - band * 3;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Mountains and snowfield.
  poly(ctx, [[0, 340], [0, 258], [110, 196], [210, 262], [300, 340]], '#3d4a78');
  poly(ctx, [[240, 340], [360, 222], [470, 288], [584, 250], [584, 340]], '#46548a');
  poly(ctx, [[84, 220], [110, 196], [138, 222], [122, 232], [108, 220], [96, 234]], '#eef4ff');
  poly(ctx, [[334, 248], [360, 222], [388, 250], [372, 258], [358, 246], [346, 260]], '#eef4ff');
  ctx.fillStyle = vgrad(ctx, 330, PIC_H, [[0, '#eef4ff'], [1, '#c9d8f2']]);
  ctx.fillRect(0, 330, PIC_W, PIC_H - 330);
  ell(ctx, 120, 430, 190, 42, 'rgba(255,255,255,0.55)');
  ell(ctx, 470, 452, 200, 46, 'rgba(255,255,255,0.5)');
  // Path of footprints to the snowman.
  for (let i = 0; i < 7; i++) {
    ell(ctx, 250 + i * 7 + (i % 2) * 12, 492 - i * 13, 7, 4, 'rgba(140,165,210,0.55)', 0.5);
  }
  speckles(ctx, rnd, 0, 340, PIC_W, 156, 70, 'rgba(255,255,255,0.85)', 1.7);

  // Background pines.
  pineTree(ctx, 36, 368, 0.85, '#1e4d3f', '#2a6b55', '#eef4ff');
  pineTree(ctx, 548, 372, 0.9, '#1e4d3f', '#2a6b55', '#eef4ff');
  pineTree(ctx, 330, 356, 0.62, '#25594a', '#31755e', '#eef4ff');

  // Left cabin (difference 2: a window goes dark).
  cabin(ctx, 74, 262, 158, 128, '#8a5a3b', '#6e3b2e', diff(2));
  // Right cabin (difference 3: chimney smoke; difference 8: door wreath).
  cabin(ctx, 392, 252, 168, 140, '#96603c', '#7a4034', false);
  if (!diff(3)) {
    for (let i = 0; i < 5; i++) {
      circ(ctx, 472 + i * 9, 214 - i * 17, 11 + i * 4.5, `rgba(235,240,250,${0.75 - i * 0.11})`);
    }
  }
  fillRR(ctx, 458, 196, 28, 42, 3, '#7a4c3a');
  fillRR(ctx, 454, 190, 36, 10, 4, '#eef4ff');
  if (!diff(8)) {
    ctx.beginPath(); ctx.arc(476, 352, 17, 0, Math.PI * 2);
    ctx.strokeStyle = '#2d6a4f'; ctx.lineWidth = 9; ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      circ(ctx, 476 + Math.cos(a) * 17, 352 + Math.sin(a) * 17, 4, '#e63946');
    }
    poly(ctx, [[476, 372], [464, 384], [474, 386]], '#d64550');
    poly(ctx, [[476, 372], [488, 384], [478, 386]], '#d64550');
  }

  // Decorated pine between the cabins (difference 5: star topper).
  pineTree(ctx, 206, 404, 1.18, '#1e4d3f', '#2f7a5c', '#eef4ff');
  const baubles = ['#e63946', '#ffd166', '#4cc9f0', '#f78c6b', '#e63946', '#ffd166'];
  const spots = [[-34, -52], [28, -66], [-18, -96], [22, -112], [-8, -138], [12, -34]];
  spots.forEach(([dx, dy], i) => circ(ctx, 206 + dx, 404 + dy, 6.5, baubles[i]));
  curve(ctx, 168, 356, 206, 376, 244, 352, 'rgba(255,209,102,0.85)', 3.4);
  curve(ctx, 180, 316, 206, 332, 234, 312, 'rgba(255,209,102,0.85)', 3.4);
  if (!diff(5)) {
    circ(ctx, 206, 222, 20, 'rgba(255,209,102,0.28)');
    star(ctx, 206, 222, 16, '#ffd166');
  }

  // Snowman (difference 4: scarf colour).
  ell(ctx, 292, 448, 52, 10, 'rgba(140,165,210,0.45)');
  circ(ctx, 292, 414, 40, '#fbfdff');
  circ(ctx, 292, 356, 29, '#fbfdff');
  circ(ctx, 292, 314, 21, '#ffffff');
  ell(ctx, 280, 402, 20, 26, 'rgba(190,210,240,0.5)');
  line(ctx, 266, 352, 224, 322, '#6b4630', 6);
  line(ctx, 240, 334, 228, 316, '#6b4630', 4.4);
  line(ctx, 318, 352, 358, 326, '#6b4630', 6);
  line(ctx, 344, 338, 356, 320, '#6b4630', 4.4);
  circ(ctx, 285, 310, 3.2, '#22304a');
  circ(ctx, 299, 310, 3.2, '#22304a');
  poly(ctx, [[292, 316], [318, 321], [292, 324]], '#f2784b');
  for (let i = 0; i < 5; i++) {
    const a = 0.35 + i * 0.32;
    circ(ctx, 292 + Math.cos(a) * 13, 320 + Math.sin(a) * 10, 2, '#5a6b8d');
  }
  circ(ctx, 292, 356, 4.4, '#33415e');
  circ(ctx, 292, 374, 4.4, '#33415e');
  circ(ctx, 292, 408, 4.4, '#33415e');
  // Scarf wrapped at the neck with a hanging tail.
  const scarf = diff(4) ? '#1f9e96' : '#d64550';
  const scarfDark = diff(4) ? '#177a74' : '#b03a48';
  fillRR(ctx, 264, 330, 56, 17, 8, scarf);
  for (let i = 0; i < 4; i++) line(ctx, 274 + i * 13, 331, 274 + i * 13, 346, scarfDark, 5);
  poly(ctx, [[306, 344], [326, 344], [322, 392], [304, 390]], scarf);
  line(ctx, 306, 378, 324, 379, scarfDark, 5);
  for (let i = 0; i < 4; i++) line(ctx, 307 + i * 5, 391, 307 + i * 5, 400, scarf, 3.4);
  // Top hat.
  fillRR(ctx, 272, 262, 40, 36, 4, '#2c2c38');
  ell(ctx, 292, 299, 33, 7, '#2c2c38');
  fillRR(ctx, 272, 286, 40, 10, 3, '#d64550');

  // Sled (difference 6: paint colour).
  sled(ctx, 428, 452, diff(6) ? '#2d9d5f' : '#d64550');

  // Lampposts (difference 7: the right lamp is dark).
  lamppost(ctx, 52, 452, true);
  lamppost(ctx, 524, 452, !diff(7));

  // Snowball pile (difference 9: one extra ball in the mirror).
  circ(ctx, 118, 466, 17, '#ffffff');
  circ(ctx, 148, 468, 15, '#f4f8ff');
  circ(ctx, 133, 446, 14, '#ffffff');
  if (diff(9)) {
    circ(ctx, 166, 450, 13, '#ffffff');
    circ(ctx, 162, 445, 4, 'rgba(190,210,240,0.8)');
  }
  ell(ctx, 140, 486, 44, 7, 'rgba(140,165,210,0.4)');

  // Falling snow, identical in both panels.
  const snowRnd = seeded(4242);
  for (let i = 0; i < 90; i++) {
    circ(ctx, snowRnd() * PIC_W, snowRnd() * PIC_H, 1.4 + snowRnd() * 2.4, 'rgba(255,255,255,0.8)');
  }

  pictureFinish(ctx);
}

function cabin(ctx, x, y, w, h, wall, roof, darkWindow) {
  // Log walls.
  fillRR(ctx, x, y, w, h, 6, wall);
  for (let i = 1; i < 6; i++) line(ctx, x + 4, y + i * (h / 6), x + w - 4, y + i * (h / 6), 'rgba(60,36,20,0.4)', 3.4);
  // Snowy roof.
  poly(ctx, [[x - 18, y + 8], [x + w + 18, y + 8], [x + w / 2, y - 62]], roof);
  poly(ctx, [[x - 18, y + 8], [x + w / 2, y - 62], [x + w / 2, y + 8]], 'rgba(255,255,255,0.18)');
  poly(ctx, [[x - 18, y + 8], [x + w + 18, y + 8], [x + w / 2, y - 62], [x + w / 2 - 26, y - 34], [x + 30, y - 6]], 'rgba(238,244,255,0.92)');
  // Icicles along the eave.
  for (let i = 0; i < 8; i++) {
    const ix = x + 8 + i * (w - 16) / 7;
    poly(ctx, [[ix - 4, y + 8], [ix + 4, y + 8], [ix, y + 24 + (i % 3) * 6]], 'rgba(210,230,255,0.9)');
  }
  // Windows with warm light (the left cabin's right window is difference 2).
  windowPane(ctx, x + 22, y + 34, !darkWindow);
  windowPane(ctx, x + w - 58, y + 34, true);
  // Door.
  fillRR(ctx, x + w / 2 - 21, y + h - 76, 42, 76, 8, '#5d3a26');
  line(ctx, x + w / 2, y + h - 76, x + w / 2, y + h, 'rgba(30,18,10,0.5)', 3.4);
  circ(ctx, x + w / 2 + 12, y + h - 38, 4, '#ffd166');
  ell(ctx, x + w / 2, y + h + 4, 40, 8, 'rgba(255,255,255,0.75)');
  // String lights under the eave.
  const bulbs = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0'];
  curve(ctx, x + 4, y + 14, x + w / 2, y + 34, x + w - 4, y + 14, 'rgba(40,40,60,0.7)', 2.6);
  for (let i = 0; i < 9; i++) {
    const t = 0.06 + i * 0.11;
    const bx = x + 4 + (w - 8) * t;
    const by = y + 14 + Math.sin(t * Math.PI) * 17;
    circ(ctx, bx, by + 6, 5, bulbs[i % 4]);
    circ(ctx, bx, by + 6, 10, 'rgba(255,220,150,0.18)');
  }
}

function windowPane(ctx, x, y, lit) {
  fillRR(ctx, x - 5, y - 5, 46, 52, 6, '#5d3a26');
  fillRR(ctx, x, y, 36, 42, 4, lit ? '#ffd166' : '#31405e');
  if (lit) {
    circ(ctx, x + 18, y + 21, 26, 'rgba(255,196,86,0.30)');
    poly(ctx, [[x + 4, y + 42], [x + 18, y + 8], [x + 26, y + 42]], 'rgba(255,248,220,0.55)');
  } else {
    poly(ctx, [[x + 4, y + 42], [x + 18, y + 8], [x + 26, y + 42]], 'rgba(170,200,235,0.28)');
  }
  line(ctx, x + 18, y, x + 18, y + 42, '#5d3a26', 4);
  line(ctx, x, y + 21, x + 36, y + 21, '#5d3a26', 4);
  fillRR(ctx, x - 8, y + 47, 52, 8, 4, '#eef4ff');
}

function sled(ctx, cx, cy, paint) {
  ell(ctx, cx, cy + 38, 62, 8, 'rgba(140,165,210,0.45)');
  // Runners.
  curve(ctx, cx - 58, cy + 30, cx + 30, cy + 34, cx + 62, cy + 12, '#8a5a34', 7);
  curve(ctx, cx - 58, cy + 22, cx + 28, cy + 26, cx + 58, cy + 6, '#a9713f', 5);
  // Slatted seat.
  for (let i = 0; i < 4; i++) {
    fillRR(ctx, cx - 52, cy - 8 + i * 9, 104, 7, 3.4, i % 2 ? paint : shade(paint));
  }
  line(ctx, cx - 40, cy + 24, cx - 40, cy - 8, '#6b4630', 6);
  line(ctx, cx + 38, cy + 24, cx + 38, cy - 8, '#6b4630', 6);
  // Gift boxes riding on the sled.
  fillRR(ctx, cx - 34, cy - 42, 40, 34, 4, '#7b5ea7');
  line(ctx, cx - 14, cy - 42, cx - 14, cy - 8, '#ffd166', 6);
  line(ctx, cx - 34, cy - 25, cx + 6, cy - 25, '#ffd166', 6);
  fillRR(ctx, cx + 10, cy - 34, 32, 26, 4, '#ef476f');
  line(ctx, cx + 26, cy - 34, cx + 26, cy - 8, '#fff3dd', 5);
  star(ctx, cx - 14, cy - 46, 8, '#ffd166');
  // Pull rope.
  curve(ctx, cx + 56, cy + 4, cx + 84, cy + 16, cx + 96, cy + 30, '#b5654d', 4);
}

function shade(hex) {
  return hex === '#d64550' ? '#b03a48' : '#237a4a';
}

function lamppost(ctx, x, y, lit) {
  ell(ctx, x, y + 34, 30, 7, 'rgba(140,165,210,0.5)');
  if (lit) ell(ctx, x, y + 30, 52, 13, 'rgba(255,205,110,0.30)');
  fillRR(ctx, x - 4, y - 96, 8, 130, 4, '#2c3550');
  fillRR(ctx, x - 13, y + 26, 26, 10, 4, '#2c3550');
  curve(ctx, x, y - 92, x, y - 112, x + 2, y - 118, '#2c3550', 6);
  lantern(ctx, x, y - 114, 1.25, lit);
}

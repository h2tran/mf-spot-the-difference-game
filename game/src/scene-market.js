// Scene 2 — Garden Market. paintMarket(ctx, variant): variant 1 applies the
// nine planted differences listed in scenes.js, in the same order.

import { PIC_W, PIC_H, seeded, circ, ell, poly, line, curve, fillRR, text, vgrad, star, cloud, lantern, speckles, pictureFinish } from './art-kit.js';

export function paintMarket(ctx, variant) {
  const diff = (i) => variant === 1;
  const rnd = seeded(987123);

  // Morning sky and rooftops.
  ctx.fillStyle = vgrad(ctx, 0, 250, [[0, '#8ecae6'], [0.7, '#cdeac0'], [1, '#fef9c3']]);
  ctx.fillRect(0, 0, PIC_W, 260);
  circ(ctx, 528, 54, 40, 'rgba(255,214,102,0.35)');
  circ(ctx, 528, 54, 27, '#ffd166');
  cloud(ctx, 96, 52, 0.7, 'rgba(255,255,255,0.92)');
  cloud(ctx, 420, 40, 0.6, 'rgba(255,255,255,0.85)');
  // Houses behind the stalls.
  house(ctx, -10, 128, 150, 150, '#f6d8a8', '#c65d3b');
  house(ctx, 196, 104, 170, 174, '#f9e7c9', '#a85751');
  house(ctx, 424, 122, 176, 156, '#f3cfb3', '#b5654d');
  // Pigeon perched on the left house roof (difference 8).
  if (!diff(8)) pigeon(ctx, 96, 88);

  // Bunting strung across the square (difference 3: centre flag colour).
  const flags = ['#ef476f', '#06d6a0', '#4cc9f0', diff(3) ? '#8338ec' : '#ffd166', '#f78c6b', '#06d6a0', '#ef476f'];
  curve(ctx, 6, 34, PIC_W / 2, 96, PIC_W - 6, 34, 'rgba(70,50,40,0.75)', 3);
  for (let i = 0; i < flags.length; i++) {
    const t = 0.09 + i * 0.137;
    const x = 6 + (PIC_W - 12) * t;
    const y = 34 + Math.sin(t * Math.PI) * 44;
    poly(ctx, [[x - 17, y], [x + 17, y], [x, y + 34]], flags[i]);
    poly(ctx, [[x, y], [x + 17, y], [x, y + 34]], 'rgba(0,0,0,0.14)');
  }

  // Cobblestone ground.
  ctx.fillStyle = vgrad(ctx, 372, PIC_H, [[0, '#d9c7a7'], [1, '#b49b72']]);
  ctx.fillRect(0, 372, PIC_W, PIC_H - 372);
  for (let row = 0; row < 5; row++) {
    const y = 388 + row * 24;
    for (let i = 0; i < 13; i++) {
      const x = 24 + i * 46 + (row % 2) * 22 + (rnd() - 0.5) * 6;
      ell(ctx, x, y, 19, 8.5, row % 2 ? 'rgba(255,248,230,0.35)' : 'rgba(120,96,64,0.28)');
    }
  }
  speckles(ctx, rnd, 0, 380, PIC_W, 116, 60, 'rgba(110,86,56,0.3)', 1.8);

  // Left stall (difference 0: awning; difference 2: apples; difference 1: price).
  stall(ctx, 44, diff(0) ? '#1f9e96' : '#d64550');
  fruitPile(ctx, 108, 330, diff(2) ? '#7bc950' : '#e63946', diff(2) ? '#5da83c' : '#c1273d');
  fruitPile(ctx, 196, 330, '#f4a261', '#e07f3e');
  // Price sign on the counter edge.
  fillRR(ctx, 228, 280, 48, 44, 6, '#fff8e7');
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 4; ctx.strokeRect(228, 280, 48, 44);
  text(ctx, diff(1) ? '9' : '5', 252, 304, 32, '#b03a48');
  line(ctx, 252, 324, 252, 342, '#8a5a34', 5);
  // Hanging sign over the left stall.
  fillRR(ctx, 92, 196, 112, 34, 8, '#5d4030');
  text(ctx, 'FRUIT', 148, 214, 24, '#ffe8b3');

  // Right stall (difference 7: its lantern).
  stall(ctx, 356, '#7b5ea7');
  fruitPile(ctx, 416, 330, '#ffd166', '#e8a93d');
  fruitPile(ctx, 500, 330, '#9b5de5', '#7b3fc9');
  fillRR(ctx, 404, 196, 112, 34, 8, '#5d4030');
  text(ctx, 'FLOWERS', 460, 214, 21, '#ffe8b3');
  lantern(ctx, 540, 240, 1.05, !diff(7));
  line(ctx, 540, 196, 540, 222, '#2c2440', 4);
  lantern(ctx, 84, 228, 1.05, true);
  line(ctx, 84, 196, 84, 210, '#2c2440', 4);

  // Crates, sacks and pots between the stalls.
  fillRR(ctx, 282, 356, 54, 40, 5, '#a9713f');
  line(ctx, 282, 376, 336, 376, 'rgba(60,36,18,0.6)', 4);
  for (let i = 0; i < 5; i++) circ(ctx, 292 + i * 11, 352, 8, '#e63946');
  ell(ctx, 356, 388, 22, 18, '#e8dcc0');
  poly(ctx, [[342, 376], [370, 376], [362, 362], [350, 362]], '#cbb98f');

  // Sunflowers in pots (difference 6: the tall right bloom is missing).
  sunflowerPot(ctx, 52, 448, true);
  sunflowerPot(ctx, 518, 448, !diff(6));

  // Bicycle leaning in the middle (difference 5: frame colour).
  bicycle(ctx, 298, 442, diff(5) ? '#277da1' : '#d64550');

  // Cat sitting by the right stall (difference 4: coat colour).
  cat(ctx, 438, 448, diff(4) ? '#8d99ae' : '#f4a261', diff(4) ? '#6c7a8d' : '#dd7e3f');

  // Potted herbs along the front.
  for (const px of [150, 196, 392]) {
    poly(ctx, [[px - 16, 470], [px + 16, 470], [px + 12, 496], [px - 12, 496]], '#b5654d');
    for (let i = -2; i <= 2; i++) {
      curve(ctx, px, 470, px + i * 9, 448, px + i * 13, 440 + Math.abs(i) * 5, '#40916c', 4.5);
      circ(ctx, px + i * 13, 440 + Math.abs(i) * 5, 5, '#74c69d');
    }
  }

  pictureFinish(ctx);
}

function house(ctx, x, y, w, h, wall, roof) {
  fillRR(ctx, x, y, w, h, 4, wall);
  poly(ctx, [[x - 12, y + 6], [x + w + 12, y + 6], [x + w / 2, y - 52]], roof);
  poly(ctx, [[x + w / 2, y - 52], [x + w + 12, y + 6], [x + w / 2, y + 6]], 'rgba(0,0,0,0.14)');
  for (let i = 0; i < 3; i++) {
    const wx = x + 22 + i * (w - 58) / 2;
    fillRR(ctx, wx, y + 34, 26, 34, 4, '#7fb3c8');
    line(ctx, wx + 13, y + 34, wx + 13, y + 68, '#f4ead8', 3);
    fillRR(ctx, wx - 3, y + 68, 32, 7, 3, '#b5654d');
    circ(ctx, wx + 5, y + 66, 5, '#ef476f');
    circ(ctx, wx + 15, y + 64, 5, '#ffd166');
    circ(ctx, wx + 24, y + 66, 5, '#ef476f');
  }
}

function stall(ctx, x, awningColor) {
  // Posts and counter.
  fillRR(ctx, x + 6, 168, 12, 196, 4, '#6b4630');
  fillRR(ctx, x + 190, 168, 12, 196, 4, '#6b4630');
  fillRR(ctx, x - 6, 338, 220, 20, 5, '#8a5a34');
  fillRR(ctx, x + 2, 358, 204, 56, 5, '#a9713f');
  for (let i = 0; i < 5; i++) line(ctx, x + 24 + i * 42, 360, x + 24 + i * 42, 412, 'rgba(60,36,18,0.5)', 4);
  // Striped awning with a scalloped edge.
  for (let i = 0; i < 8; i++) {
    const ax = x - 14 + i * 29.5;
    poly(ctx, [[ax, 176], [ax + 29.5, 176], [ax + 23.5, 122], [ax - 6, 122]], i % 2 ? '#fff3dd' : awningColor);
  }
  for (let i = 0; i < 8; i++) {
    const ax = x - 14 + i * 29.5;
    ctx.beginPath();
    ctx.arc(ax + 14.75, 176, 14.75, 0, Math.PI);
    ctx.fillStyle = i % 2 ? '#fff3dd' : awningColor;
    ctx.fill();
  }
  line(ctx, x - 14, 118, x + 222, 118, 'rgba(70,40,30,0.55)', 5);
  // Shade under the awning.
  ctx.fillStyle = 'rgba(90,60,40,0.16)';
  ctx.fillRect(x + 16, 190, 176, 148);
}

function fruitPile(ctx, cx, cy, main, dark) {
  const rows = [[-34, 0], [-12, 0], [12, 0], [34, 0], [-23, -17], [0, -17], [23, -17], [-11, -33], [12, -33], [0, -48]];
  for (const [dx, dy] of rows) {
    circ(ctx, cx + dx, cy + dy, 13.5, main);
    circ(ctx, cx + dx - 4, cy + dy - 4, 4.5, 'rgba(255,255,255,0.5)');
    curve(ctx, cx + dx, cy + dy - 12, cx + dx + 3, cy + dy - 18, cx + dx + 8, cy + dy - 19, dark, 3);
  }
  fillRR(ctx, cx - 52, cy + 8, 104, 16, 5, '#8a5a34');
}

function sunflowerPot(ctx, x, y, tallBloom) {
  poly(ctx, [[x - 24, y], [x + 24, y], [x + 17, y + 44], [x - 17, y + 44]], '#b5654d');
  fillRR(ctx, x - 26, y - 8, 52, 13, 4, '#9c4f38');
  const blooms = tallBloom ? [[0, -122, 21], [-30, -82, 16], [30, -88, 17]] : [[-30, -82, 16], [30, -88, 17]];
  for (const [dx, dy] of blooms) curve(ctx, x, y - 6, x + dx * 0.6, y + dy * 0.55, x + dx, y + dy, '#2d6a4f', 6);
  ell(ctx, x - 18, y - 46, 17, 8, '#40916c', -0.6);
  ell(ctx, x + 18, y - 58, 17, 8, '#40916c', 0.6);
  for (const [dx, dy, r] of blooms) {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ell(ctx, x + dx + Math.cos(a) * r * 0.95, y + dy + Math.sin(a) * r * 0.95, r * 0.52, r * 0.26, '#ffd166', a);
    }
    circ(ctx, x + dx, y + dy, r * 0.58, '#7a4c2a');
    circ(ctx, x + dx, y + dy, r * 0.36, '#5d3a1f');
  }
}

function bicycle(ctx, cx, cy, frame) {
  const wy = cy + 26;
  for (const wx of [cx - 52, cx + 52]) {
    ctx.beginPath(); ctx.arc(wx, wy, 30, 0, Math.PI * 2);
    ctx.strokeStyle = '#2c2c38'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.arc(wx, wy, 24, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(120,130,150,0.8)'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      line(ctx, wx, wy, wx + Math.cos(a) * 27, wy + Math.sin(a) * 27, 'rgba(120,130,150,0.65)', 2);
    }
    circ(ctx, wx, wy, 5, '#2c2c38');
  }
  line(ctx, cx - 52, wy, cx - 8, cy - 22, frame, 7);
  line(ctx, cx - 8, cy - 22, cx + 34, cy - 18, frame, 7);
  line(ctx, cx + 34, cy - 18, cx + 52, wy, frame, 7);
  line(ctx, cx - 8, cy - 22, cx + 2, wy - 4, frame, 7);
  line(ctx, cx + 2, wy - 4, cx + 34, cy - 18, frame, 7);
  line(ctx, cx + 2, wy - 4, cx - 52, wy, frame, 6);
  circ(ctx, cx + 2, wy - 4, 9, '#2c2c38');
  line(ctx, cx - 16, cy - 30, cx + 2, cy - 30, '#5d4030', 8);
  curve(ctx, cx + 34, cy - 18, cx + 44, cy - 34, cx + 58, cy - 32, '#2c2c38', 6);
  // Basket with baguettes.
  poly(ctx, [[cx + 38, cy - 14], [cx + 74, cy - 14], [cx + 68, cy + 12], [cx + 44, cy + 12]], '#c89b62');
  line(ctx, cx + 40, cy - 2, cx + 72, cy - 2, 'rgba(90,60,30,0.6)', 3.4);
  ell(ctx, cx + 50, cy - 24, 7, 18, '#e8b96f', -0.35);
  ell(ctx, cx + 62, cy - 22, 7, 16, '#dfa856', 0.3);
}

function cat(ctx, x, y, coat, stripe) {
  ell(ctx, x, y + 34, 34, 8, 'rgba(90,70,40,0.35)');
  curve(ctx, x + 24, y + 26, x + 52, y + 22, x + 50, y - 12, coat, 11);
  ell(ctx, x, y + 12, 27, 30, coat);
  ell(ctx, x, y + 24, 17, 19, 'rgba(255,248,235,0.85)');
  circ(ctx, x, y - 26, 21, coat);
  poly(ctx, [[x - 18, y - 38], [x - 8, y - 56], [x - 2, y - 40]], coat);
  poly(ctx, [[x + 18, y - 38], [x + 8, y - 56], [x + 2, y - 40]], coat);
  poly(ctx, [[x - 14, y - 41], [x - 9, y - 50], [x - 5, y - 41]], '#f4a9c4');
  poly(ctx, [[x + 14, y - 41], [x + 9, y - 50], [x + 5, y - 41]], '#f4a9c4');
  for (let i = -1; i <= 1; i++) line(ctx, x + i * 9 - 4, y - 44, x + i * 9 + 4, y - 44, stripe, 4);
  circ(ctx, x - 8, y - 27, 3.4, '#2c2c38');
  circ(ctx, x + 8, y - 27, 3.4, '#2c2c38');
  poly(ctx, [[x - 3.5, y - 19], [x + 3.5, y - 19], [x, y - 15]], '#e56b8c');
  curve(ctx, x - 12, y - 17, x - 24, y - 19, x - 30, y - 16, 'rgba(60,50,50,0.7)', 2);
  curve(ctx, x + 12, y - 17, x + 24, y - 19, x + 30, y - 16, 'rgba(60,50,50,0.7)', 2);
  ell(ctx, x - 14, y + 40, 12, 6, coat);
  ell(ctx, x + 14, y + 40, 12, 6, coat);
}

function pigeon(ctx, x, y) {
  ell(ctx, x, y, 17, 12, '#8d99ae', -0.25);
  circ(ctx, x + 15, y - 10, 8.5, '#5a7d9a');
  poly(ctx, [[x + 22, y - 11], [x + 31, y - 8], [x + 22, y - 5]], '#f4a261');
  circ(ctx, x + 17, y - 12, 2.2, '#1c2430');
  ell(ctx, x - 2, y - 2, 12, 7, '#6c7a8d', -0.35);
  poly(ctx, [[x - 15, y + 2], [x - 30, y + 10], [x - 13, y + 11]], '#5a6b7d');
  line(ctx, x - 2, y + 11, x - 2, y + 17, '#e56b8c', 3);
  line(ctx, x + 6, y + 11, x + 6, y + 17, '#e56b8c', 3);
}

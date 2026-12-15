// Scene 1 — Harbor at Dusk. paintHarbor(ctx, variant): variant 1 applies the
// eight planted differences listed in scenes.js, in the same order.

import { PIC_W, PIC_H, seeded, circ, ell, poly, line, curve, fillRR, text, vgrad, star, cloud, gull, lantern, speckles, pictureFinish } from './art-kit.js';

export function paintHarbor(ctx, variant) {
  const diff = (i) => variant === 1;
  const rnd = seeded(20261214);

  // Sunset sky.
  ctx.fillStyle = vgrad(ctx, 0, 310, [[0, '#3b2a63'], [0.42, '#8e4470'], [0.74, '#e2703a'], [1, '#f7b267']]);
  ctx.fillRect(0, 0, PIC_W, 310);
  speckles(ctx, rnd, 0, 0, PIC_W, 120, 46, 'rgba(255,240,210,0.75)', 1.4);

  // Sun (difference 0: rays in the original, bare pink disc in the mirror).
  circ(ctx, 128, 148, 64, 'rgba(255,183,102,0.28)');
  if (!diff(0)) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      line(ctx, 128 + Math.cos(a) * 50, 148 + Math.sin(a) * 50, 128 + Math.cos(a) * 68, 148 + Math.sin(a) * 68, '#ffd166', 6);
    }
    circ(ctx, 128, 148, 44, '#ffb703');
    circ(ctx, 128, 148, 36, '#ffd166');
  } else {
    circ(ctx, 128, 148, 44, '#ef8fb5');
    circ(ctx, 128, 148, 36, '#f4a9c4');
  }

  // Clouds catching the light.
  cloud(ctx, 268, 66, 0.85, 'rgba(255,205,170,0.85)');
  cloud(ctx, 410, 118, 0.7, 'rgba(244,169,196,0.8)');
  cloud(ctx, 70, 238, 0.75, 'rgba(255,190,150,0.75)');
  cloud(ctx, 356, 196, 0.55, 'rgba(255,205,170,0.65)');

  // Gulls (difference 5: the high middle gull is gone in the mirror).
  gull(ctx, 214, 104, 1, '#2c2440');
  gull(ctx, 262, 132, 0.8, '#2c2440');
  if (!diff(5)) gull(ctx, 322, 88, 1.15, '#241c38');
  gull(ctx, 392, 70, 0.9, '#2c2440');
  gull(ctx, 452, 140, 0.75, '#2c2440');

  // Distant headland.
  poly(ctx, [[0, 310], [0, 268], [90, 244], [190, 262], [300, 292], [380, 310]], '#4a3060');
  poly(ctx, [[330, 310], [420, 272], [520, 288], [584, 300], [584, 310]], '#55376b');

  // Sea with sunset path.
  ctx.fillStyle = vgrad(ctx, 310, PIC_H, [[0, '#7c4a72'], [0.35, '#4a4478'], [1, '#26355e']]);
  ctx.fillRect(0, 310, PIC_W, PIC_H - 310);
  for (let i = 0; i < 44; i++) {
    const y = 318 + rnd() * 168;
    const spread = 26 + (y - 310) * 0.55;
    const x = 128 + (rnd() - 0.5) * spread * 2;
    line(ctx, x - 9 - rnd() * 14, y, x + 9 + rnd() * 14, y, 'rgba(255,183,102,0.55)', 3);
  }
  for (let i = 0; i < 52; i++) {
    const x = rnd() * PIC_W;
    const y = 316 + rnd() * 176;
    line(ctx, x, y, x + 12 + rnd() * 26, y, 'rgba(190,210,255,0.32)', 2.4);
  }

  // Small far boat.
  line(ctx, 392, 318, 392, 366, '#33241e', 4);
  poly(ctx, [[396, 322], [396, 362], [428, 362]], '#f4ead8');
  poly(ctx, [[388, 330], [388, 362], [364, 362]], '#e8b4a0');
  poly(ctx, [[356, 366], [436, 366], [420, 382], [372, 382]], '#7a3b2e');
  ell(ctx, 396, 390, 42, 5, 'rgba(20,20,50,0.35)');

  // Big sailboat (difference 3: sail colour; difference 4: hull number).
  ell(ctx, 222, 398, 86, 8, 'rgba(20,20,50,0.4)');
  line(ctx, 222, 208, 222, 366, '#33241e', 6);
  poly(ctx, [[230, 216], [230, 356], [318, 356]], diff(3) ? '#f2784b' : '#fdf3dd');
  poly(ctx, [[230, 216], [230, 356], [268, 356]], diff(3) ? '#e05f33' : '#f0dcba');
  poly(ctx, [[214, 232], [214, 356], [142, 356]], '#f7e3c3');
  poly(ctx, [[214, 232], [214, 356], [184, 356]], '#eacf9f');
  line(ctx, 222, 208, 318, 356, 'rgba(40,30,50,0.6)', 2);
  line(ctx, 222, 208, 142, 356, 'rgba(40,30,50,0.6)', 2);
  // Bunting from the masthead.
  const bunt = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#f78c6b'];
  for (let i = 0; i < 5; i++) {
    const t = 0.16 + i * 0.17;
    const x = 222 + (318 - 222) * t;
    const y = 208 + (356 - 208) * t + Math.sin(t * Math.PI) * 14;
    poly(ctx, [[x - 8, y], [x + 8, y + 3], [x, y + 17]], bunt[i]);
  }
  poly(ctx, [[222, 208], [248, 214], [222, 224]], '#ef476f');
  poly(ctx, [[128, 358], [330, 358], [300, 396], [160, 396]], '#8c4a32');
  poly(ctx, [[128, 358], [330, 358], [322, 372], [140, 372]], '#a85f40');
  line(ctx, 140, 372, 322, 372, '#ffd166', 4);
  circ(ctx, 262, 382, 8, '#f4ead8');
  ringPort(ctx, 262, 382);
  circ(ctx, 292, 382, 8, '#f4ead8');
  ringPort(ctx, 292, 382);
  text(ctx, diff(4) ? '3' : '7', 214, 382, 30, '#ffe8b3', 'center', 900, 'Georgia, serif');

  // Rocky point and lighthouse (difference 1: stripe; difference 2: flag).
  poly(ctx, [[428, 500], [452, 402], [500, 378], [552, 404], [584, 440], [584, 500]], '#3d3358');
  poly(ctx, [[452, 402], [500, 378], [520, 420], [478, 452], [452, 440]], '#4c4069');
  speckles(ctx, rnd, 440, 400, 140, 96, 26, 'rgba(220,210,255,0.25)', 2.6);
  // Tower body, tapered, with bands.
  const bands = ['#f4ead8', diff(1) ? '#1f9e96' : '#d64550', '#f4ead8', '#d64550', '#f4ead8', '#d64550'];
  for (let i = 0; i < bands.length; i++) {
    const y0 = 118 + i * 44;
    const w0 = 30 + i * 3.4;
    const w1 = 30 + (i + 1) * 3.4;
    poly(ctx, [[500 - w0, y0], [500 + w0, y0], [500 + w1, y0 + 44], [500 - w1, y0 + 44]], bands[i]);
    poly(ctx, [[500, y0], [500 + w0, y0], [500 + w1, y0 + 44], [500, y0 + 44]], 'rgba(30,20,50,0.16)');
  }
  fillRR(ctx, 488, 330, 24, 40, 9, '#33241e');
  circ(ctx, 506, 352, 3, '#ffd166');
  fillRR(ctx, 490, 238, 20, 26, 8, '#ffd166');
  line(ctx, 500, 238, 500, 264, '#8c5a2b', 3);
  // Gallery, lamp room and roof.
  fillRR(ctx, 458, 104, 84, 14, 5, '#2c2440');
  for (let i = 0; i < 7; i++) line(ctx, 466 + i * 12, 88, 466 + i * 12, 104, '#2c2440', 3);
  line(ctx, 460, 88, 540, 88, '#2c2440', 4);
  fillRR(ctx, 476, 66, 48, 38, 5, '#ffd166');
  circ(ctx, 500, 85, 13, '#fff3c4');
  line(ctx, 488, 66, 488, 104, '#2c2440', 4);
  line(ctx, 512, 66, 512, 104, '#2c2440', 4);
  poly(ctx, [[466, 68], [534, 68], [500, 38]], '#b03a48');
  line(ctx, 500, 38, 500, 24, '#2c2440', 4);
  circ(ctx, 500, 22, 5, '#ffd166');
  // Light beam sweeping left.
  poly(ctx, [[478, 80], [300, 128], [310, 164], [478, 94]], 'rgba(255,224,138,0.20)');
  // Flag on its own pole beside the gallery (difference 2).
  line(ctx, 512, 96, 512, 44, '#2c2440', 4);
  if (!diff(2)) {
    poly(ctx, [[512, 46], [548, 55], [512, 68]], '#06d6a0');
    poly(ctx, [[512, 46], [532, 51], [512, 60]], '#05b386');
  }

  // Dock across the foreground.
  poly(ctx, [[0, 500], [0, 442], [430, 442], [470, 500]], '#5d4030');
  for (let i = 0; i < 9; i++) {
    const x = 8 + i * 50;
    line(ctx, x, 444, x - 14, 500, 'rgba(30,18,12,0.55)', 4);
  }
  line(ctx, 0, 462, 448, 462, 'rgba(30,18,12,0.4)', 3);
  line(ctx, 0, 482, 460, 482, 'rgba(30,18,12,0.4)', 3);
  fillRR(ctx, 0, 434, 436, 12, 4, '#7a5540');
  for (const px of [34, 168, 300, 408]) {
    fillRR(ctx, px, 404, 12, 44, 4, '#4a3226');
    ell(ctx, px + 6, 404, 9, 5, '#8a6a50');
  }
  // Rope swags between posts.
  curve(ctx, 40, 414, 104, 436, 174, 414, '#d9c39a', 4);
  curve(ctx, 174, 414, 238, 436, 306, 414, '#d9c39a', 4);
  curve(ctx, 306, 414, 360, 434, 414, 414, '#d9c39a', 4);

  // Dock lanterns (difference 6: the left one burns blue-dark in the mirror).
  lantern(ctx, 66, 404, 1.15, !diff(6), diff(6) ? 'rgba(90,120,200,0.0)' : 'rgba(255,196,86,0.35)');
  if (diff(6)) {
    fillRR(ctx, 59, 394, 14, 20, 3, '#3d5a99');
    circ(ctx, 66, 404, 4, '#7fa6e0');
  }
  line(ctx, 66, 374, 66, 392, '#2c2440', 4);
  lantern(ctx, 356, 404, 1.15, true);
  line(ctx, 356, 374, 356, 392, '#2c2440', 4);

  // Crates and barrels (difference 7: star stencil on the top crate).
  drawCrate(ctx, 96, 452, 58, '#a9713f');
  drawCrate(ctx, 158, 462, 48, '#96622f');
  if (!diff(7)) star(ctx, 125, 481, 15, '#ffe8b3');
  drawCrate(ctx, 226, 466, 44, '#b57f47');
  star(ctx, 248, 488, 10, 'rgba(255,232,179,0.8)');
  barrel(ctx, 300, 452);
  barrel(ctx, 338, 460);
  // Coiled rope and a bucket.
  ctx.beginPath(); ctx.ellipse(392, 486, 26, 9, 0, 0, Math.PI * 2); ctx.strokeStyle = '#d9c39a'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(392, 482, 17, 6, 0, 0, Math.PI * 2); ctx.stroke();
  poly(ctx, [[24, 470], [52, 470], [48, 496], [28, 496]], '#4cc9f0');
  line(ctx, 24, 470, 52, 470, '#2b7ea6', 4);

  pictureFinish(ctx);
}

function ringPort(ctx, x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.strokeStyle = '#5d4030';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawCrate(ctx, x, y, s, color) {
  fillRR(ctx, x, y, s, s * 0.82, 4, color);
  ctx.strokeStyle = 'rgba(60,36,18,0.7)';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 3, y + 3, s - 6, s * 0.82 - 6);
  line(ctx, x + 3, y + 3, x + s - 3, y + s * 0.82 - 3, 'rgba(60,36,18,0.45)', 3.4);
  line(ctx, x + s - 3, y + 3, x + 3, y + s * 0.82 - 3, 'rgba(60,36,18,0.45)', 3.4);
}

function barrel(ctx, x, y) {
  ell(ctx, x + 17, y + 4, 17, 6, '#8a5a34');
  poly(ctx, [[x, y + 4], [x + 34, y + 4], [x + 31, y + 42], [x + 3, y + 42]], '#7a4c2a');
  line(ctx, x + 1, y + 16, x + 33, y + 16, '#3d2a1a', 4);
  line(ctx, x + 2, y + 32, x + 32, y + 32, '#3d2a1a', 4);
}

// Mirror Harbor — the three scenes and every planted difference.
// Coordinates live in picture space (584 x 500); each difference carries the
// centre and click radius used for hit-testing on either panel, plus the
// label announced in the found toast. paint(ctx, variant) draws variant 0
// (ORIGINAL) or 1 (MIRROR, with every difference applied).

import { paintHarbor } from './scene-harbor.js';
import { paintMarket } from './scene-market.js';
import { paintWinter } from './scene-winter.js';

export const SCENES = [
  {
    id: 'harbor',
    name: 'Harbor at Dusk',
    tagline: 'Eight things changed on the water. Find them all.',
    parSeconds: 150,
    paint: paintHarbor,
    differences: [
      { x: 128, y: 148, r: 52, label: 'The sun lost its rays' },
      { x: 500, y: 196, r: 36, label: 'A lighthouse stripe turned teal' },
      { x: 530, y: 58, r: 28, label: 'The lighthouse flag vanished' },
      { x: 228, y: 282, r: 46, label: 'The big sail turned coral' },
      { x: 214, y: 370, r: 28, label: 'The hull number changed 7 to 3' },
      { x: 322, y: 88, r: 30, label: 'A gull flew away' },
      { x: 66, y: 404, r: 32, label: 'The dock lantern went dark blue' },
      { x: 125, y: 478, r: 34, label: 'The crate star stencil vanished' },
    ],
  },
  {
    id: 'market',
    name: 'Garden Market',
    tagline: 'Nine swaps hide among the stalls.',
    parSeconds: 180,
    paint: paintMarket,
    differences: [
      { x: 148, y: 148, r: 56, label: 'The left awning turned teal' },
      { x: 252, y: 302, r: 30, label: 'The price sign changed 5 to 9' },
      { x: 108, y: 318, r: 40, label: 'The apples turned green' },
      { x: 292, y: 66, r: 32, label: 'A bunting flag turned purple' },
      { x: 438, y: 448, r: 38, label: 'The cat turned grey' },
      { x: 298, y: 442, r: 48, label: 'The bicycle frame turned blue' },
      { x: 518, y: 326, r: 36, label: 'A sunflower went missing' },
      { x: 540, y: 240, r: 32, label: 'The stall lantern went out' },
      { x: 96, y: 88, r: 30, label: 'The pigeon left the roof' },
    ],
  },
  {
    id: 'winter',
    name: 'Winter Village',
    tagline: 'Ten quiet changes in the snow.',
    parSeconds: 210,
    paint: paintWinter,
    differences: [
      { x: 92, y: 82, r: 44, label: 'The full moon became a crescent' },
      { x: 304, y: 68, r: 30, label: 'The brightest star went out' },
      { x: 114, y: 317, r: 32, label: 'A cabin window went dark' },
      { x: 472, y: 186, r: 38, label: 'The chimney smoke stopped' },
      { x: 292, y: 362, r: 36, label: 'The snowman scarf turned teal' },
      { x: 206, y: 222, r: 32, label: 'The pine lost its star topper' },
      { x: 428, y: 452, r: 42, label: 'The sled turned green' },
      { x: 524, y: 338, r: 34, label: 'The lamppost went dark' },
      { x: 476, y: 352, r: 32, label: 'The door wreath vanished' },
      { x: 142, y: 454, r: 34, label: 'A snowball joined the pile' },
    ],
  },
];

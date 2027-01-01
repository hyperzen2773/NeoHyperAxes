// Original NeoHyperAxes medallions. Shapes are drawn on a 100x100 field centered inside the disc.
const star = (cx, cy, r, fill) => {
  const points = Array.from({length: 10}, (_, i) => {
    const radius = i % 2 === 0 ? r : r * 0.4;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
  });
  return `<polygon points="${points.join(' ')}" fill="${fill}"/>`;
};
const line = (d, color, width) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const dot = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const box = (x, y, w, h, fill, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;

const WHITE = '#ffffff';
const BLACK = '#1c1c1f';
const RED = '#d11f2a';
const GOLD = '#f2b705';
const GREEN = '#2a9d46';

export const EMBLEM_DESIGNS = [
  {id: 'golden-liberty', label: 'Crown over sabres', disc: '#b3122e', ring: GOLD,
    art: line('M22 84 Q50 70 78 46', WHITE, 7) + line('M78 84 Q50 70 22 46', WHITE, 7) + shape('M24 46 L20 16 L36 30 L50 10 L64 30 L80 16 L76 46 Z', GOLD)},
  {id: 'social-democracy', label: 'Red rose', disc: '#e23d68', ring: WHITE,
    art: line('M50 54 V92', '#14532d', 7) + shape('M50 74 Q30 78 24 62 Q44 58 50 74 Z', GREEN) + dot(50, 32, 26, WHITE) + line('M50 32 q8 -2 6 6 q-6 8 -14 1 q-6 -12 6 -16 q16 -3 17 11 q-1 18 -18 17', '#e23d68', 4)},
  {id: 'christian-democracy', label: 'Cross over rising sun', disc: '#ef7d00', ring: WHITE,
    art: shape('M14 82 A36 36 0 0 1 86 82 Z', GOLD) + box(43, 10, 14, 72, WHITE, 2) + box(26, 28, 48, 14, WHITE, 2)},
  {id: 'anarcho-capitalism', label: 'Coin on black and gold', disc: GOLD, half: BLACK, ring: WHITE,
    art: dot(50, 50, 30, WHITE) + dot(50, 50, 23, GOLD) + line('M59 41 Q50 32 42 40 Q38 49 50 50 Q62 52 58 61 Q50 69 40 59 M50 30 V70', BLACK, 5)},
  {id: 'anarcho-syndicalism', label: 'Cog on red and black', disc: RED, half: BLACK, ring: WHITE,
    art: `<circle cx="50" cy="50" r="27" fill="none" stroke="${WHITE}" stroke-width="10"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="44" y="9" width="12" height="16" fill="${WHITE}" transform="rotate(${a} 50 50)"/>`).join('') + dot(50, 50, 9, WHITE)},
  {id: 'mycelial-mutualism', label: 'Mushroom network', disc: '#ef7d00', half: BLACK, ring: WHITE,
    art: box(43, 44, 14, 30, WHITE, 6) + shape('M16 48 Q18 14 50 14 Q82 14 84 48 Z', WHITE) + line('M50 74 Q36 78 22 92 M50 74 Q52 86 50 96 M50 74 Q66 78 80 90', WHITE, 4)},
  {id: 'green-anarchism', label: 'Leaf on green and black', disc: GREEN, half: BLACK, ring: WHITE,
    art: shape('M50 8 Q88 40 50 82 Q12 40 50 8 Z', WHITE) + line('M50 28 V94 M50 52 L65 40 M50 64 L35 52', '#166534', 4)},
  {id: 'classical-liberalism', label: 'Torch of liberty', disc: GOLD, ring: WHITE,
    art: shape('M50 6 Q74 30 62 44 Q58 50 50 50 Q40 50 37 42 Q30 28 50 6 Z', RED) + box(32, 52, 36, 9, BLACK, 2) + shape('M39 61 H61 L54 94 H46 Z', BLACK)},
  {id: 'neoliberalism', label: 'Rising market over globe', disc: '#1456a8', ring: WHITE,
    art: `<circle cx="50" cy="50" r="36" fill="none" stroke="${WHITE}" stroke-width="3"/>` + line('M14 50 H86 M50 14 Q24 50 50 86 Q76 50 50 14', WHITE, 3) + line('M16 74 L40 52 L54 62 L82 26', GOLD, 8) + line('M66 24 L84 23 L83 41', GOLD, 8)},
  {id: 'ujamaa', label: 'Village household', disc: '#0b7a3b', ring: GOLD,
    art: shape('M14 44 L50 10 L86 44 Z', GOLD) + box(24, 44, 52, 10, WHITE) + [28, 50, 72].map((x) => dot(x, 66, 8, WHITE) + shape(`M${x - 11} 92 Q${x} 66 ${x + 11} 92 Z`, WHITE)).join('')},
  {id: 'seasteading', label: 'Platform at sea', disc: '#0284c7', ring: WHITE,
    art: box(28, 20, 16, 26, WHITE) + box(50, 30, 22, 16, WHITE) + box(16, 46, 68, 10, GOLD, 2) + box(26, 56, 7, 20, WHITE) + box(67, 56, 7, 20, WHITE) + line('M8 78 q10.5 -10 21 0 t21 0 t21 0 t21 0', WHITE, 6)},
  {id: 'pirate-politics', label: 'Open sail', disc: '#7b3fa0', ring: WHITE,
    art: box(47, 10, 5, 68, WHITE) + shape('M52 14 Q92 40 52 66 Z', WHITE) + shape('M47 24 Q20 44 47 66 Z', '#f59e0b') + shape('M14 74 H86 L72 92 H28 Z', WHITE)},
  {id: 'world-federalism', label: 'Federated globe', disc: '#4a90d9', ring: WHITE,
    art: dot(50, 50, 24, WHITE) + line('M26 50 H74 M50 26 Q34 50 50 74 Q66 50 50 26', '#1456a8', 3) + [0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a} 50 50)">${star(50, 10, 9, WHITE)}</g>`).join('')},
  {id: 'pan-africanism', label: 'Red, black and green with star', disc: BLACK, ring: GOLD,
    art: box(6, 14, 88, 24, RED, 3) + box(6, 62, 88, 24, GREEN, 3) + star(50, 50, 22, GOLD)},
  {id: 'chartism', label: 'Petition scroll', disc: '#166534', ring: WHITE,
    art: box(24, 18, 52, 64, '#f5ecd5', 3) + box(18, 12, 64, 12, WHITE, 6) + box(18, 76, 64, 12, WHITE, 6) + line('M34 36 H66 M34 47 H66 M34 58 H66 M34 69 H52', BLACK, 4)},
  {id: 'jacobinism', label: 'Phrygian cap and cockade', disc: '#14387f', ring: WHITE,
    art: shape('M18 76 Q14 34 46 18 Q74 4 88 30 Q72 24 66 34 Q84 52 82 76 Z', RED) + box(16, 74, 68, 12, RED, 3) + dot(36, 62, 13, '#14387f') + dot(36, 62, 9, WHITE) + dot(36, 62, 4.5, RED)},
  {id: 'deep-ecology', label: 'Mountain and sun', disc: '#14532d', ring: WHITE,
    art: dot(68, 26, 13, GOLD) + shape('M6 82 L38 30 L70 82 Z', WHITE) + shape('M44 82 L68 48 L94 82 Z', '#86c79a')},
  {id: 'crypto-anarchism', label: 'Private key', disc: BLACK, ring: '#39d353',
    art: `<circle cx="34" cy="50" r="17" fill="none" stroke="#39d353" stroke-width="9"/>` + line('M51 50 H88 M74 50 V66 M87 50 V62', '#39d353', 9)},
  {id: 'network-state', label: 'Connected nodes', disc: '#312e81', ring: '#22d3ee',
    art: line('M50 50 L50 14 M50 50 L83 38 M50 50 L72 82 M50 50 L28 82 M50 50 L17 38 M50 14 L83 38 L72 82 L28 82 L17 38 Z', '#22d3ee', 3.5) + [[50, 14], [83, 38], [72, 82], [28, 82], [17, 38]].map(([x, y]) => dot(x, y, 8, WHITE)).join('') + dot(50, 50, 13, GOLD)},
  {id: 'monetarism', label: 'Measured money stock', disc: '#0f766e', ring: GOLD,
    art: [[18, 62], [42, 46], [66, 30]].map(([x, top]) => Array.from({length: Math.round((84 - top) / 9)}, (_, i) => box(x - 2, 78 - i * 9, 20, 7, GOLD, 3)).join('')).join('') + line('M14 42 L46 26 L84 10', WHITE, 5)},
  {id: 'cooperativism', label: 'Twin pines', disc: GOLD, ring: WHITE,
    art: [32, 68].map((x) => shape(`M${x} 12 L${x + 20} 46 H${x + 9} L${x + 22} 70 H${x - 22} L${x - 9} 46 H${x - 20} Z`, '#14532d') + box(x - 4, 70, 8, 18, '#14532d')).join('')},
  {id: 'swadeshi', label: 'Spinning wheel', disc: '#ef7d00', ring: '#138808',
    art: `<circle cx="38" cy="50" r="28" fill="none" stroke="${WHITE}" stroke-width="6"/>` + [0, 30, 60, 90, 120, 150].map((a) => `<path d="M38 23 V77" stroke="${WHITE}" stroke-width="2.5" transform="rotate(${a} 38 50)"/>`).join('') + dot(38, 50, 6, WHITE) + line('M38 22 L84 60 M38 78 L84 68 M20 88 H92 M84 58 V88', WHITE, 4)},
  {id: 'lunar-commonwealth', label: 'Crescent and habitat', disc: '#0b1026', ring: '#cbd5e1',
    art: shape('M62 8 A26 26 0 1 0 88 46 A20 20 0 0 1 62 8 Z', '#e2e8f0') + shape('M16 82 A30 30 0 0 1 76 82 Z', '#38bdf8') + box(8, 82, 84, 7, WHITE, 3) + star(24, 24, 7, GOLD)},
  {id: 'zapatismo', label: 'Red star on black', disc: BLACK, ring: RED,
    art: star(50, 52, 46, RED)},
];

// NeoHyperAxes medallions in the NeoBetterValues badge language: a deep disc, a hard ring pair, one glyph.
// `icon` names a Game-icons.net glyph; `art` is hand-drawn geometry on the same 512x512 field.
const RED = '#8b2a3a';
const BLACK = '#29292b';
const NAVY = '#18284c';
const BLUE = '#3a4a92';
const GREEN = '#2e6b4f';
const BROWN = '#7c3b1e';
const PURPLE = '#5b3a7a';
const TEAL = '#2a5f7a';
const ROSE = '#9e516e';
const ORANGE = '#b54e34';
const OCHRE = '#6b5a2a';
const WHITE = '#ffffff';
const GOLD = '#f2c230';

const rotate = (angle, body) => `<g transform="rotate(${angle} 256 256)">${body}</g>`;
const bar = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

const fascesRods =
  [196, 226, 256, 286].map((x) => bar(x, 60, 24, 392, GOLD)).join('') +
  [110, 250, 390].map((y) => bar(186, y, 134, 18, BLACK) + bar(190, y + 4, 126, 10, WHITE)).join('') +
  `<path d="M310 112 H344 Q372 78 420 66 Q398 140 420 214 Q372 202 344 168 H310 Z" fill="${WHITE}"/>`;

const fasces = `<g transform="translate(256 256) scale(1.18) translate(-303 -256)">${fascesRods}</g>`;

const arrow = rotate(
  0,
  `<path d="M248 70 H264 V430 H248 Z M256 28 L284 92 H228 Z M256 400 L296 468 L256 446 L216 468 Z" fill="${WHITE}"/>`,
);
const yokeAndArrows =
  [-36, -18, 0, 18, 36].map((a) => rotate(a, arrow)).join('') +
  `<path d="M70 190 H442 V236 H396 Q392 372 256 380 Q120 372 116 236 H70 Z M164 236 Q170 324 256 330 Q342 324 348 236 Z" fill="${WHITE}" fill-rule="evenodd" stroke="${RED}" stroke-width="10"/>`;

const grid =
  [140, 244, 348].map((x) => bar(x, 72, 24, 368, WHITE)).join('') +
  [140, 244, 348].map((y) => bar(72, y, 368, 24, WHITE)).join('');

const star = `<polygon points="256,40 307,196 472,196 339,294 389,450 256,354 123,450 173,294 40,196 205,196" fill="#c2202f"/>`;

const sigma = `<path d="M128 72 H390 V158 H362 Q352 118 300 118 H212 L300 252 L206 394 H310 Q362 394 374 350 H402 L390 440 H122 V420 L236 258 L128 94 Z" fill="${NAVY}"/>`;

const crownAndCross =
  `<path d="M232 226 H280 V280 H348 V328 H280 V460 H232 V328 H164 V280 H232 Z" fill="${WHITE}"/>` +
  `<path d="M108 206 L92 74 L174 136 L256 42 L338 136 L420 74 L404 206 Z" fill="${GOLD}"/>`;

const horizontalBands = (top, middle, bottom) =>
  bar(-80, -80, 672, 256, top) + bar(-80, 176, 672, 160, middle) + bar(-80, 336, 672, 256, bottom);

const uniaBands = horizontalBands('#c2202f', BLACK, '#227a3d');

const falangeFlag =
  bar(-80, -80, 672, 672, '#c2202f') +
  bar(126, -80, 260, 672, BLACK) +
  `<g transform="translate(256 256) scale(0.62) translate(-256 -256)">${yokeAndArrows.replaceAll(WHITE, '#c2202f')}</g>`;

const integralistFlag =
  `<circle cx="256" cy="256" r="178" fill="${WHITE}"/>` +
  `<g transform="translate(256 256) scale(0.7) translate(-256 -256)">${sigma.replaceAll(NAVY, BLACK)}</g>`;

const imperialBands = bar(-80, -80, 672, 256, BLACK) + bar(-80, 176, 672, 160, WHITE) + bar(-80, 336, 672, 256, RED);

export const EMBLEM_DESIGNS = [
  {id: 'golden-liberty', label: 'Crowned eagle', icon: 'eagle-emblem', disc: RED, fg: GOLD},
  {id: 'christian-democracy', label: 'Church', icon: 'church', disc: ORANGE, fg: WHITE},
  {id: 'anarcho-capitalism', label: 'Black and gold flag', disc: '#f2b705', half: BLACK},
  {id: 'anarcho-communism', label: 'Red and black flag', disc: '#c2202f', half: BLACK},
  {id: 'christian-anarchism', label: 'White and black flag', disc: WHITE, half: BLACK},
  {id: 'anarcho-syndicalism', label: 'Red and black flag', disc: '#c2202f', half: BLACK},
  {id: 'mycelial-mutualism', label: 'Mushroom cluster', icon: 'mushroom-gills', disc: ORANGE, half: BLACK, fg: WHITE},
  {id: 'green-anarchism', label: 'Green and black flag', disc: '#227a3d', half: BLACK},
  {id: 'classical-liberalism', label: 'Torch of liberty', icon: 'torch', disc: OCHRE, fg: WHITE},
  {id: 'neoliberalism', label: 'World market', icon: 'globe', disc: BLUE, fg: WHITE},
  {id: 'ujamaa', label: 'Village', icon: 'huts-village', disc: GREEN, fg: GOLD},
  {id: 'seasteading', label: 'Offshore platform', icon: 'oil-rig', disc: TEAL, fg: WHITE},
  {id: 'pirate-politics', label: 'Pirate flag', icon: 'pirate-flag', disc: PURPLE, fg: WHITE},
  {id: 'world-federalism', label: 'One world', icon: 'earth-africa-europe', disc: BLUE, fg: WHITE},
  {id: 'pan-africanism', label: 'UNIA red, black and green flag', art: uniaBands, disc: BLACK, bleed: true},
  {id: 'chartism', label: 'Charter scroll', icon: 'scroll-unfurled', disc: GREEN, fg: WHITE},
  {id: 'jacobinism', label: 'Phrygian cap', icon: 'phrygian-cap', disc: NAVY, fg: WHITE},
  {id: 'deep-ecology', label: 'Pine forest', icon: 'pine-tree', disc: GREEN, fg: WHITE},
  {id: 'crypto-anarchism', label: 'Skeleton key', icon: 'skeleton-key', disc: BLACK, fg: GOLD},
  {id: 'network-state', label: 'Mesh network', icon: 'mesh-network', disc: PURPLE, fg: WHITE},
  {id: 'monetarism', label: 'Money supply', icon: 'coins-pile', disc: TEAL, fg: GOLD},
  {id: 'cooperativism', label: 'Handshake', icon: 'shaking-hands', disc: BROWN, fg: WHITE},
  {id: 'swadeshi', label: 'Spinning wheel', icon: 'spinning-wheel', disc: ORANGE, fg: WHITE},
  {id: 'lunar-commonwealth', label: 'Moon in orbit', icon: 'moon-orbit', disc: NAVY, fg: WHITE},
  {id: 'zapatismo', label: 'Red star on black', art: star, disc: BLACK},
  {id: 'italian-fascism', label: 'Fasces', art: fasces, disc: BLACK},
  {id: 'falangism', label: 'Falange flag with yoke and arrows', art: falangeFlag, disc: BLACK, bleed: true},
  {id: 'legionarianism', label: 'Iron Guard cross', art: grid, disc: GREEN},
  {id: 'brazilian-integralism', label: 'Integralist flag', art: integralistFlag, disc: '#1f3f8f', bleed: true},
  {id: 'rexism', label: 'Crown and cross', art: crownAndCross, disc: RED},
  {id: 'national-socialism', label: 'Black, white and red bands', art: imperialBands, disc: BLACK, bleed: true},
];

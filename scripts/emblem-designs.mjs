// NeoHyperAxes medallions in the NeoBetterValues badge language: a deep disc, a hard ring pair, one glyph.
// `icon` names a Game-icons.net glyph; `art` is hand-drawn geometry on the same 512x512 field.
const RED = '#8f1d2c';
const BLACK = '#1f1f22';
const NAVY = '#16284f';
const BLUE = '#2f4586';
const GREEN = '#1f5138';
const BROWN = '#6f341b';
const PURPLE = '#4e2f6b';
const TEAL = '#14505a';
const ROSE = '#a32648';
const ORANGE = '#b45a0c';
const OCHRE = '#a5780d';
const WHITE = '#f7f4ec';
const GOLD = '#f0c33c';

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

const imperialBands = bar(-80, -80, 672, 256, BLACK) + bar(-80, 176, 672, 160, WHITE) + bar(-80, 336, 672, 256, RED);

export const EMBLEM_DESIGNS = [
  {id: 'golden-liberty', label: 'Crowned eagle', icon: 'eagle-emblem', disc: RED, fg: GOLD},
  {id: 'social-democracy', label: 'Red rose', icon: 'rose', disc: ROSE, fg: WHITE},
  {id: 'christian-democracy', label: 'Church', icon: 'church', disc: ORANGE, fg: WHITE},
  {id: 'anarcho-capitalism', label: 'Coins on black and gold', icon: 'two-coins', disc: OCHRE, half: BLACK, fg: WHITE},
  {id: 'anarcho-syndicalism', label: 'Cog on red and black', icon: 'cog', disc: RED, half: BLACK, fg: WHITE},
  {id: 'mycelial-mutualism', label: 'Mushroom cluster', icon: 'mushroom-gills', disc: ORANGE, half: BLACK, fg: WHITE},
  {id: 'green-anarchism', label: 'Oak leaf on green and black', icon: 'oak-leaf', disc: GREEN, half: BLACK, fg: WHITE},
  {id: 'classical-liberalism', label: 'Torch of liberty', icon: 'torch', disc: OCHRE, fg: BLACK},
  {id: 'neoliberalism', label: 'World market', icon: 'globe', disc: BLUE, fg: WHITE},
  {id: 'ujamaa', label: 'Village', icon: 'huts-village', disc: GREEN, fg: GOLD},
  {id: 'seasteading', label: 'Offshore platform', icon: 'oil-rig', disc: TEAL, fg: WHITE},
  {id: 'pirate-politics', label: 'Pirate flag', icon: 'pirate-flag', disc: PURPLE, fg: WHITE},
  {id: 'world-federalism', label: 'One world', icon: 'earth-africa-europe', disc: BLUE, fg: WHITE},
  {id: 'pan-africanism', label: 'Africa', icon: 'africa', disc: BLACK, fg: GOLD},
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
  {id: 'falangism', label: 'Yoke and arrows', art: yokeAndArrows, disc: RED},
  {id: 'legionarianism', label: 'Iron Guard cross', art: grid, disc: GREEN},
  {id: 'brazilian-integralism', label: 'Integralist sigma', art: sigma, disc: WHITE},
  {id: 'rexism', label: 'Crown and cross', art: crownAndCross, disc: RED},
  {id: 'national-socialism', label: 'Black, white and red bands', art: imperialBands, disc: BLACK, bleed: true},
];

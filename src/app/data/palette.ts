import {ATOMS} from './atoms';
import {IDEOLOGIES} from './ideologies';
import {AxisGroup, AxisId} from './models';
import {QUESTION_MAP} from './questions';
import {findTradition} from './traditions';
import {VALUE_RULES} from './values';

export const DEFAULT_FALLBACK_INK = '#111111';

export interface GroupPaletteMeta {
  readonly chapter: AxisGroup;
  readonly shortLabel: string;
  readonly color: string;
  readonly icon: string;
  readonly summary: string;
  readonly cssVar: string;
}

export interface PoleColorPair {
  readonly a: string;
  readonly b: string;
}

/** Semantic category tokens for the 5 core scales: Groups, Axes, Values, Ideologies, Pole. */
export const CATEGORY_COLORS = {
  groups: 'var(--nha-cat-groups)',
  axes: 'var(--nha-cat-axes)',
  values: 'var(--nha-cat-values)',
  ideologies: 'var(--nha-cat-ideologies)',
  pole: 'var(--nha-cat-pole)',
} as const;

/** 5 unique historically grounded colors for the 5 Groups (synced with src/styles.css). */
export const GROUP_PALETTE: Readonly<Record<AxisGroup, GroupPaletteMeta>> = {
  Governance: {
    chapter: 'Governance',
    shortLabel: 'Governance',
    color: '#3a4a92',
    icon: 'account_balance',
    summary: 'Authority, constitutional form, legal validity, and punitive response.',
    cssVar: 'var(--grp-governance)',
  },
  Economy: {
    chapter: 'Economy',
    shortLabel: 'Economy',
    color: '#d08a1f',
    icon: 'balance',
    summary: 'Ownership title, resource coordination, material parity, and labor.',
    cssVar: 'var(--grp-economy)',
  },
  Society: {
    chapter: 'Society',
    shortLabel: 'Society',
    color: '#b1303f',
    icon: 'groups',
    summary: 'Status ranking, group ontology, borders, and historical orientation.',
    cssVar: 'var(--grp-society)',
  },
  Ethics: {
    chapter: 'Ethics',
    shortLabel: 'Ethics',
    color: '#5b3a7a',
    icon: 'gavel',
    summary: 'Cultural scope, armed coercion, moral reality, and criteria of conduct.',
    cssVar: 'var(--grp-ethics)',
  },
  Philosophy: {
    chapter: 'Philosophy',
    shortLabel: 'Philosophy',
    color: '#2e6b4f',
    icon: 'eco',
    summary: 'Knowledge bedrock, substrate of reality, ecology, and embodiment.',
    cssVar: 'var(--grp-philosophy)',
  },
};

/** 20 unique historically grounded colors, one dedicated color per Axis. */
export const AXIS_COLORS: Readonly<Record<AxisId, string>> = {
  // Governance (constitutional blues and judicial indigo)
  sovereignty: '#132557',
  polity: '#3a4a92',
  jurisprudence: '#2a5f7a',
  penology: '#4a4a8a',
  // Economy (sovereign bronze, exchange orange, dividend gold, forge rust)
  property: '#7c3b1e',
  allocation: '#b54e34',
  distribution: '#d08a1f',
  labor: '#a0522d',
  // Society (claret, solidarity crimson, maritime globe teal, ochre)
  stratification: '#8b2a3a',
  collectivity: '#b1303f',
  territoriality: '#1f4e79',
  temporality: '#6b5a2a',
  // Ethics (pluralist violet, martial scarlet, moral amethyst, deontological purple)
  acculturation: '#5b3a7a',
  coercion: '#7a1f2a',
  normativity: '#5a4a8a',
  axiology: '#6a2c5c',
  // Philosophy (empirical teal, noetic indigo, forest biosphere, bio-cyan)
  epistemology: '#2e7d6b',
  metaphysics: '#4a3a6a',
  biosphere: '#427328',
  embodiment: '#9e516e',
};

/**
 * 40 unique historically and online-symbolically grounded opposing pole pairs.
 * Colors reflect widely recognized political symbolism (e.g., anarchist charcoal,
 * socialist red, libertarian gold, conservative navy, ecological green, UN sky blue).
 */
export const POLE_COLORS: Readonly<Record<AxisId, PoleColorPair>> = {
  sovereignty: {a: '#26262b', b: '#5b3a7a'},
  polity: {a: '#3a4a92', b: '#8b2a3a'},
  jurisprudence: {a: '#2cc772', b: '#132557'},
  penology: {a: '#2a5f7a', b: '#e10000'},
  property: {a: '#e10000', b: '#f2c230'},
  allocation: {a: '#f52539', b: '#ea910f'},
  distribution: {a: '#f52539', b: '#3a4a92'},
  labor: {a: '#5b3a7a', b: '#ea910f'},
  stratification: {a: '#9e516e', b: '#7c3b1e'},
  collectivity: {a: '#f2c230', b: '#8b2a3a'},
  territoriality: {a: '#7c3b1e', b: '#4f9cea'},
  temporality: {a: '#132557', b: '#2a5f7a'},
  acculturation: {a: '#ea910f', b: '#3a4a92'},
  coercion: {a: '#2cc772', b: '#8b2a3a'},
  normativity: {a: '#26262b', b: '#5b3a7a'},
  axiology: {a: '#4f9cea', b: '#9e516e'},
  epistemology: {a: '#2a5f7a', b: '#3a4a92'},
  metaphysics: {a: '#427328', b: '#5b3a7a'},
  biosphere: {a: '#427328', b: '#ea910f'},
  embodiment: {a: '#2e6b4f', b: '#4f9cea'},
};

interface Accent {
  readonly primary: string;
  readonly secondary?: string;
}

/** Priority: documented tradition, then the community color from NeoBetterValues, then the primary axis. */
function resolveAccent(text: string, communityHex: string | undefined, axisId: AxisId | undefined): Accent {
  const tradition = findTradition(text);
  if (tradition) return tradition;
  if (communityHex) return {primary: communityHex};
  return {primary: axisId ? AXIS_COLORS[axisId] : DEFAULT_FALLBACK_INK};
}

function buildCanonicalColorRegistry() {
  const atomColors: Record<string, string> = {};
  const valueColors: Record<string, string> = {};
  const ideologyColors: Record<string, string> = {};
  const secondaryColors: Record<string, string> = {};
  const register = (target: Record<string, string>, id: string, accent: Accent): void => {
    target[id] = accent.primary;
    if (accent.secondary) secondaryColors[id] = accent.secondary;
  };

  for (const atom of ATOMS) {
    register(atomColors, atom.id, resolveAccent(`${atom.id} ${atom.name}`, undefined, atom.axisRefs[0]));
  }
  for (const rule of VALUE_RULES) {
    register(valueColors, rule.id, resolveAccent(`${rule.id} ${rule.name}`, undefined, rule.axisRefs[0]));
  }
  for (const ideology of IDEOLOGIES) {
    // Family labels are broad, so they only apply when neither the name nor a community color exists.
    const named = `${ideology.id} ${ideology.name}`;
    const text =
      findTradition(named) || ideology.nbvColorHex ? named : ideology.families.join(' ');
    const axisId = QUESTION_MAP[ideology.criteria[0]?.questionId]?.axisId;
    register(ideologyColors, ideology.id, resolveAccent(text, ideology.nbvColorHex, axisId));
  }

  return {atomColors, valueColors, ideologyColors, secondaryColors};
}

const REGISTRY = buildCanonicalColorRegistry();

/** Canonical historically grounded Atom colors (shared colors allowed by tradition). */
export const ATOM_COLORS: Readonly<Record<string, string>> = REGISTRY.atomColors;

/** Canonical historically grounded Value colors (shared colors allowed by tradition). */
export const VALUE_COLORS: Readonly<Record<string, string>> = REGISTRY.valueColors;

/** Canonical Ideology colors (preserves verbatim NeoBetterValues hex colors when present). */
export const IDEOLOGY_COLORS: Readonly<Record<string, string>> = REGISTRY.ideologyColors;

export const AXIS_ICON_MAP: Readonly<Record<AxisId, string>> = {
  sovereignty: 'account_balance',
  polity: 'how_to_vote',
  jurisprudence: 'policy',
  penology: 'gavel',
  property: 'key',
  allocation: 'sync_alt',
  distribution: 'stacked_bar_chart',
  labor: 'work_outline',
  stratification: 'layers',
  collectivity: 'groups',
  territoriality: 'public',
  temporality: 'history',
  acculturation: 'language',
  coercion: 'shield',
  normativity: 'fact_check',
  axiology: 'balance',
  epistemology: 'psychology',
  metaphysics: 'auto_awesome',
  biosphere: 'eco',
  embodiment: 'biotech',
};

export function getGroupColor(group: AxisGroup): string {
  return GROUP_PALETTE[group].color;
}

export function getGroupIcon(group: AxisGroup): string {
  return GROUP_PALETTE[group].icon;
}

export function getAxisColor(axisId: AxisId): string {
  return AXIS_COLORS[axisId];
}

export function getPoleColor(axisId: AxisId, side: 'a' | 'b'): string {
  return POLE_COLORS[axisId][side];
}

export function getAtomColor(atomId: string): string {
  return ATOM_COLORS[atomId] ?? '#1d4ed8';
}

export function getValueColor(valueId: string): string {
  return VALUE_COLORS[valueId] ?? '#047857';
}

export function getIdeologyColor(ideologyId: string): string {
  return IDEOLOGY_COLORS[ideologyId] ?? '#1d4ed8';
}

/** CSS background for accent stripes: a diagonal split for two-color flags, else the solid color. */
export function getAccentStripe(entityId: string, color: string): string {
  const secondary = REGISTRY.secondaryColors[entityId];
  return secondary ? `linear-gradient(105deg, ${color} 50%, ${secondary} 50%)` : color;
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Black or white, whichever reads better on a solid fill. The better of the two is always at least 4.5:1. */
export function inkOn(fill: string): '#000000' | '#ffffff' {
  return contrastRatio(fill, '#000000') >= contrastRatio(fill, '#ffffff') ? '#000000' : '#ffffff';
}

/** Moves a color toward black or white until it reaches text contrast on the given surface. */
export function readableOn(color: string, surface: string, minRatio = 4.5): string {
  const target = inkOn(surface);
  for (let step = 0; step <= 20; step += 1) {
    const mixed = mixHex(color, target, step / 20);
    if (contrastRatio(mixed, surface) >= minRatio) return mixed;
  }
  return target;
}

export function mixHex(from: string, to: string, weight: number): string {
  return `#${[1, 3, 5]
    .map((i) => {
      const a = parseInt(from.slice(i, i + 2), 16);
      const b = parseInt(to.slice(i, i + 2), 16);
      return Math.round(a + (b - a) * weight).toString(16).padStart(2, '0');
    })
    .join('')}`;
}

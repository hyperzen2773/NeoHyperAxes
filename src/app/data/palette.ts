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
    color: '#1d4ed8',
    icon: 'account_balance',
    summary: 'Authority, constitutional form, legal validity, and punitive response.',
    cssVar: 'var(--grp-governance)',
  },
  Economy: {
    chapter: 'Economy',
    shortLabel: 'Economy',
    color: '#d97706',
    icon: 'balance',
    summary: 'Ownership title, resource coordination, material parity, and labor.',
    cssVar: 'var(--grp-economy)',
  },
  Society: {
    chapter: 'Society',
    shortLabel: 'Society',
    color: '#be123c',
    icon: 'groups',
    summary: 'Status ranking, group ontology, borders, and historical orientation.',
    cssVar: 'var(--grp-society)',
  },
  Ethics: {
    chapter: 'Ethics',
    shortLabel: 'Ethics',
    color: '#6d28d9',
    icon: 'gavel',
    summary: 'Cultural scope, armed coercion, moral reality, and criteria of conduct.',
    cssVar: 'var(--grp-ethics)',
  },
  Philosophy: {
    chapter: 'Philosophy',
    shortLabel: 'Philosophy',
    color: '#047857',
    icon: 'eco',
    summary: 'Knowledge bedrock, substrate of reality, ecology, and embodiment.',
    cssVar: 'var(--grp-philosophy)',
  },
};

/** 20 unique historically grounded colors, one dedicated color per Axis. */
export const AXIS_COLORS: Readonly<Record<AxisId, string>> = {
  // Governance (constitutional blues and judicial indigo)
  sovereignty: '#1e3a8a',
  polity: '#2563eb',
  jurisprudence: '#0369a1',
  penology: '#4338ca',
  // Economy (sovereign bronze, exchange orange, dividend gold, forge rust)
  property: '#b45309',
  allocation: '#ea580c',
  distribution: '#ca8a04',
  labor: '#c2410c',
  // Society (claret, solidarity crimson, maritime globe teal, ochre)
  stratification: '#9f1239',
  collectivity: '#e11d48',
  territoriality: '#0e7490',
  temporality: '#92400e',
  // Ethics (pluralist violet, martial scarlet, moral amethyst, deontological purple)
  acculturation: '#7c3aed',
  coercion: '#b91c1c',
  normativity: '#5b21b6',
  axiology: '#9333ea',
  // Philosophy (empirical teal, noetic indigo, forest biosphere, bio-cyan)
  epistemology: '#0f766e',
  metaphysics: '#4f46e5',
  biosphere: '#15803d',
  embodiment: '#0891b2',
};

/**
 * 40 unique historically and online-symbolically grounded opposing pole pairs.
 * Colors reflect widely recognized political symbolism (e.g., anarchist charcoal,
 * socialist red, libertarian gold, conservative navy, ecological green, UN sky blue).
 */
export const POLE_COLORS: Readonly<Record<AxisId, PoleColorPair>> = {
  sovereignty: {a: '#27272a', b: '#7e22ce'},
  polity: {a: '#2563eb', b: '#991b1b'},
  jurisprudence: {a: '#16a34a', b: '#1e3a8a'},
  penology: {a: '#0d9488', b: '#dc2626'},
  property: {a: '#dc2626', b: '#eab308'},
  allocation: {a: '#e11d48', b: '#f59e0b'},
  distribution: {a: '#e11d48', b: '#1d4ed8'},
  labor: {a: '#7c3aed', b: '#d97706'},
  stratification: {a: '#ec4899', b: '#78350f'},
  collectivity: {a: '#ca8a04', b: '#be123c'},
  territoriality: {a: '#b45309', b: '#0284c7'},
  temporality: {a: '#1e3a8a', b: '#0891b2'},
  acculturation: {a: '#c2410c', b: '#2563eb'},
  coercion: {a: '#16a34a', b: '#991b1b'},
  normativity: {a: '#475569', b: '#6d28d9'},
  axiology: {a: '#0284c7', b: '#a21caf'},
  epistemology: {a: '#0891b2', b: '#4338ca'},
  metaphysics: {a: '#047857', b: '#7c3aed'},
  biosphere: {a: '#15803d', b: '#ea580c'},
  embodiment: {a: '#65a30d', b: '#0ea5e9'},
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

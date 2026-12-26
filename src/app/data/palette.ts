import {IDEOLOGIES} from './ideologies';
import {AxisChapter, AxisId} from './models';
import {VALUE_RULES} from './values';

export interface GroupPaletteMeta {
  readonly chapter: AxisChapter;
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
  ideologies: 'var(--nha-cat-profiles)',
  pole: 'var(--nha-cat-pole)',
} as const;

/** 5 unique calm solid colors for the 5 Groups (synced with src/styles.css). */
export const GROUP_PALETTE: Readonly<Record<AxisChapter, GroupPaletteMeta>> = {
  Governance: {
    chapter: 'Governance',
    shortLabel: 'Governance',
    color: '#245a73',
    icon: 'account_balance',
    summary: 'Authority, constitutional form, legal validity, and punitive response.',
    cssVar: 'var(--grp-governance)',
  },
  Economy: {
    chapter: 'Economy',
    shortLabel: 'Economy',
    color: '#8f6219',
    icon: 'balance',
    summary: 'Ownership title, resource coordination, material parity, and labor.',
    cssVar: 'var(--grp-economy)',
  },
  Society: {
    chapter: 'Society',
    shortLabel: 'Society',
    color: '#9e3e5a',
    icon: 'groups',
    summary: 'Status ranking, group ontology, borders, and historical orientation.',
    cssVar: 'var(--grp-society)',
  },
  Ethics: {
    chapter: 'Ethics',
    shortLabel: 'Ethics',
    color: '#4f4c73',
    icon: 'gavel',
    summary: 'Cultural scope, armed coercion, moral reality, and criteria of conduct.',
    cssVar: 'var(--grp-ethics)',
  },
  Philosophy: {
    chapter: 'Philosophy',
    shortLabel: 'Philosophy',
    color: '#366146',
    icon: 'eco',
    summary: 'Knowledge bedrock, substrate of reality, ecology, and embodiment.',
    cssVar: 'var(--grp-philosophy)',
  },
};

/** 20 unique calm solid colors — one dedicated color per Axis. */
export const AXIS_COLORS: Readonly<Record<AxisId, string>> = {
  // Governance (cool blues & teals)
  sovereignty: '#1f536e',
  polity: '#2b6f8f',
  jurisprudence: '#2a6f75',
  penology: '#365882',
  // Economy (warm ambers, ochres, rusts)
  property: '#8a5a18',
  allocation: '#a36829',
  distribution: '#7d4d25',
  labor: '#9c7822',
  // Society (muted roses, berries, plums)
  stratification: '#913853',
  collectivity: '#7a3b5e',
  territoriality: '#ab4e5a',
  temporality: '#6b3e4f',
  // Ethics (indigos, slates, violets)
  acculturation: '#4a4678',
  coercion: '#664a78',
  normativity: '#3d517a',
  axiology: '#5d4768',
  // Philosophy (sages, mosses, olives, pines)
  epistemology: '#2f614a',
  metaphysics: '#3c5938',
  biosphere: '#467054',
  embodiment: '#5e6b35',
};

/** 40 unique calm solid colors — one dedicated color per Pole (poleA and poleB of all 20 axes). */
export const POLE_COLORS: Readonly<Record<AxisId, PoleColorPair>> = {
  sovereignty: {a: '#236b78', b: '#783448'},
  polity: {a: '#2b6a8a', b: '#87482f'},
  jurisprudence: {a: '#386e55', b: '#494e82'},
  penology: {a: '#316e66', b: '#8f3d39'},
  property: {a: '#7f3e59', b: '#8c661c'},
  allocation: {a: '#4a5580', b: '#a15b23'},
  distribution: {a: '#2d6c5e', b: '#8a4332'},
  labor: {a: '#695382', b: '#7d6219'},
  stratification: {a: '#296b70', b: '#803445'},
  collectivity: {a: '#375e8a', b: '#943c5c'},
  territoriality: {a: '#7a4b2b', b: '#2f6685'},
  temporality: {a: '#6e4e34', b: '#47598a'},
  acculturation: {a: '#8c4c38', b: '#3d637d'},
  coercion: {a: '#3d7050', b: '#82384b'},
  normativity: {a: '#6b5375', b: '#2c5473'},
  axiology: {a: '#325a70', b: '#8f5236'},
  epistemology: {a: '#4e5d38', b: '#4b4778'},
  metaphysics: {a: '#2e6357', b: '#704973'},
  biosphere: {a: '#2a6b42', b: '#7d5b24'},
  embodiment: {a: '#5d6b38', b: '#3e4e85'},
};

const CORE_VALUE_SEEDS: Readonly<Record<string, string>> = {
  'val-voluntarism': '#256b7d',
  'val-sovereign-command': '#7d3448',
  'val-direct-rule': '#295b80',
  'val-demarchism': '#357063',
  'val-expert-rule': '#4d4f7a',
  'val-natural-law': '#3d6b4e',
  'val-legal-positivism': '#3f5a75',
  'val-restorative-justice': '#2e7368',
  'val-retributive-justice': '#8f3f3c',
  'val-commons-ownership': '#7a3c5b',
  'val-absolute-property': '#8f6519',
  'val-need-allocation': '#8c4a32',
  'val-price-discovery': '#a66d26',
  'val-material-parity': '#366957',
  'val-post-work': '#6b4f7d',
  'val-work-virtue': '#7d5e1e',
  'val-flat-standing': '#2a6e75',
  'val-organic-community': '#8a3b52',
  'val-radical-individualism': '#335f8a',
  'val-borderless-solidarity': '#2c6882',
  'val-inherited-precedent': '#735036',
  'val-future-rupture': '#4f558c',
  'val-cultural-universalism': '#4a4a78',
  'val-pacifism': '#36734e',
  'val-moral-realism': '#594775',
  'val-deontology': '#6e4768',
  'val-fallibilism': '#2f634c',
  'val-physicalism': '#4a5c40',
  'val-ecocentrism': '#2d6e3f',
  'val-transhumanism': '#43528a',
};

const CHAPTER_HUE_ANCHOR: Readonly<Record<AxisChapter, number>> = {
  Governance: 202,
  Economy: 34,
  Society: 340,
  Ethics: 254,
  Philosophy: 142,
};

function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const lig = Math.max(0, Math.min(100, l)) / 100;
  const a = sat * Math.min(lig, 1 - lig);
  const f = (n: number): string => {
    const k = (n + hue / 30) % 12;
    const color = lig - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function buildUniqueColorRegistry(): {
  valueColors: Record<string, string>;
  ideologyColors: Record<string, string>;
} {
  const used = new Set<string>();
  for (const g of Object.values(GROUP_PALETTE)) {
    used.add(g.color.toLowerCase());
  }
  for (const c of Object.values(AXIS_COLORS)) {
    used.add(c.toLowerCase());
  }
  for (const p of Object.values(POLE_COLORS)) {
    used.add(p.a.toLowerCase());
    used.add(p.b.toLowerCase());
  }

  const pickUniqueHex = (
    baseHue: number,
    index: number,
    satCycle: readonly number[],
    lightCycle: readonly number[],
  ): string => {
    let step = 0;
    while (true) {
      const h = baseHue + index * 137.508 + step * 11.3;
      const s = satCycle[(index + step) % satCycle.length];
      const l = lightCycle[(Math.floor(index / satCycle.length) + step) % lightCycle.length];
      const hex = hslToHex(h, s, l).toLowerCase();
      if (!used.has(hex)) {
        used.add(hex);
        return hex;
      }
      step += 1;
    }
  };

  const valueColors: Record<string, string> = {};
  VALUE_RULES.forEach((rule, idx) => {
    const seed = CORE_VALUE_SEEDS[rule.id]?.toLowerCase();
    if (seed && !used.has(seed)) {
      used.add(seed);
      valueColors[rule.id] = seed;
      return;
    }
    const anchor = CHAPTER_HUE_ANCHOR[rule.chapter];
    valueColors[rule.id] = pickUniqueHex(
      anchor + (idx % 5) * 9,
      idx + 1,
      [40, 46, 52, 58],
      [34, 38, 42, 46],
    );
  });

  const ideologyColors: Record<string, string> = {};
  IDEOLOGIES.forEach((ideology, idx) => {
    const anchor = CHAPTER_HUE_ANCHOR[ideology.chapter];
    ideologyColors[ideology.id] = pickUniqueHex(
      anchor + (idx % 7) * 7.5,
      idx + 1,
      [36, 42, 48, 54, 60],
      [31, 35, 39, 43, 47],
    );
  });

  return {valueColors, ideologyColors};
}

const REGISTRY = buildUniqueColorRegistry();

/** 120 unique calm solid colors — one dedicated color per Value rule. */
export const VALUE_COLORS: Readonly<Record<string, string>> = REGISTRY.valueColors;

/** 360 unique calm solid colors — one dedicated color per Ideology. */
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

export function getGroupColor(group: AxisChapter): string {
  return GROUP_PALETTE[group].color;
}

export function getGroupIcon(group: AxisChapter): string {
  return GROUP_PALETTE[group].icon;
}

export function getAxisColor(axisId: AxisId): string {
  return AXIS_COLORS[axisId];
}

export function getPoleColor(axisId: AxisId, side: 'a' | 'b'): string {
  return POLE_COLORS[axisId][side];
}

export function getValueColor(valueId: string): string {
  return VALUE_COLORS[valueId] ?? '#366146';
}

export function getIdeologyColor(ideologyId: string): string {
  return IDEOLOGY_COLORS[ideologyId] ?? '#245a73';
}

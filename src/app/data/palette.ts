import {ATOMS} from './atoms';
import {IDEOLOGIES} from './ideologies';
import {AxisGroup, AxisId} from './models';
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

/**
 * Canonical historical and widely recognized online political/philosophical colors.
 * Entities sharing a genuine tradition are intentionally allowed to share the same
 * iconic color without artificial hue or lightness distortion.
 */
const TRADITION_COLORS: Readonly<Record<string, string>> = {
  // Marxism, Communism, Socialism, Collectivism, Central Planning
  socialistRed: '#dc2626',
  // Social Democracy, Welfare, Care, Nordic, Labor Reformism
  socDemRose: '#e11d48',
  // Anarchism, Egoism, Agorism, Secession, Exit, Voluntaryism (black flag)
  anarchistBlack: '#27272a',
  // Libertarianism, Anarcho-Capitalism, Free Markets, Classical Liberalism, Objectivism
  libertarianGold: '#d97706',
  // Constitutional Liberalism, Democracy, Civic Republicanism, Federalism
  civicBlue: '#2563eb',
  // Conservatism, Traditionalism, Tory, National Conservatism
  conservativeNavy: '#1e3a8a',
  // Monarchism, Royalism, Aristocracy, Legitimism, Imperial Order
  royalPurple: '#6d28d9',
  // Reactionary, Third Position, Martialism, Militarism, Integral Nationalism, Fascism
  martialOxblood: '#7f1d1d',
  // Ecologist, Green, Georgism, Land, Agrarian, Bioregional, Degrowth, Deep Ecology
  ecologyGreen: '#16a34a',
  // Mutualism, Distributism, Guilds, Cooperatives, Christian Democracy, Communitarianism
  mutualistOrange: '#ea580c',
  // Pacifism, Nonviolence, Peace, Quaker, Gandhi, Ahimsa, Restorative Justice
  pacifistSage: '#0d9488',
  // Cosmopolitanism, World Federalism, Global, Open Borders, Internationalism
  cosmopolitanSky: '#0284c7',
  // Technocracy, Cybernetics, Transhumanism, Futurism, AI, Space, Digital
  technoCyan: '#0891b2',
  // Deontology, Kant, Natural Law, Moral Realism, Stoicism, Platonism, Idealism
  philosophyIndigo: '#4f46e5',
  // Utilitarianism, Consequentialism, Rationalism, Fallibilism, Physicalism, Empiricism
  rationalTeal: '#0f766e',
};

function classifyHistoricalColorFamily(
  id: string,
  name: string,
  chapter: AxisGroup,
  family?: string,
  extraFamilies?: readonly string[],
): string {
  const txt = `${id} ${name} ${family ?? ''} ${(extraFamilies ?? []).join(' ')}`.toLowerCase();

  // Specific compound ideologies take priority over broad terms.
  if (
    txt.includes('anarcho-capital') ||
    txt.includes('ancap') ||
    txt.includes('rothbard') ||
    txt.includes('hoppean') ||
    txt.includes('agorist') ||
    txt.includes('konkin') ||
    txt.includes('minarch') ||
    txt.includes('free-market') ||
    txt.includes('free market') ||
    txt.includes('free banking') ||
    txt.includes('free-banking') ||
    txt.includes('laissez') ||
    txt.includes('catallax') ||
    txt.includes('catallact') ||
    txt.includes('misesian') ||
    txt.includes('hayek') ||
    txt.includes('friedman') ||
    txt.includes('chicago monetar') ||
    txt.includes('objectiv') ||
    txt.includes('randian') ||
    txt.includes('propertarian') ||
    (txt.includes('propriet') && !txt.includes('social-propriet') && !txt.includes('social propriet')) ||
    txt.includes('entitlement') ||
    txt.includes('voluntary-tax') ||
    txt.includes('voluntary taxation') ||
    txt.includes('voluntary-fiscal') ||
    txt.includes('voluntary relief') ||
    txt.includes('market libertarian') ||
    (txt.includes('libertarian') && !txt.includes('communal') && !txt.includes('socialis') && !txt.includes('geo-libertarian') && !txt.includes('municipal'))
  ) {
    return 'libertarianGold';
  }

  // Georgism, Ecology, Green, Agrarian, Bioregional, Degrowth
  if (
    txt.includes('georg') ||
    txt.includes('single-tax') ||
    txt.includes('ecocentr') ||
    txt.includes('ecolog') ||
    txt.includes('ecosocial') ||
    txt.includes('green') ||
    txt.includes('degrowth') ||
    txt.includes('bioregion') ||
    txt.includes('biocentr') ||
    txt.includes('permaculture') ||
    txt.includes('solarpunk') ||
    txt.includes('deep-ecolog') ||
    txt.includes('deep ecology') ||
    txt.includes('rewild') ||
    txt.includes('primitiv') ||
    txt.includes('agrarian') ||
    txt.includes('doughnut') ||
    txt.includes('steady-state') ||
    txt.includes('biosphere') ||
    txt.includes('ecomodern') ||
    txt.includes('earth-commons') ||
    txt.includes('buen-vivir') ||
    txt.includes('sumak-kawsay') ||
    txt.includes('oikophilia') ||
    txt.includes('gaia')
  ) {
    return 'ecologyGreen';
  }

  // Anarcho-Syndicalism, Marxism, Communism, Socialism, Planning, Left
  if (
    txt.includes('marx') ||
    txt.includes('lenin') ||
    txt.includes('trotsky') ||
    txt.includes('blanqui') ||
    txt.includes('luxemburg') ||
    txt.includes('kautsky') ||
    txt.includes('titoist') ||
    txt.includes('communis') ||
    txt.includes('syndical') ||
    txt.includes('socialis') ||
    txt.includes('council democrat') ||
    txt.includes('council-democracy') ||
    txt.includes('communalism') ||
    txt.includes('collectivis') ||
    txt.includes('central planning') ||
    txt.includes('central-planning') ||
    txt.includes('need-based planning') ||
    txt.includes('participatory planning') ||
    txt.includes('participatory-plan') ||
    txt.includes('participatory planism') ||
    txt.includes('in-kind planning') ||
    txt.includes('allocativ') ||
    txt.includes('egalitarian') ||
    txt.includes('parecon') ||
    txt.includes('labor') ||
    txt.includes('post-work') ||
    txt.includes('horizontal') ||
    txt.includes('bolshev')
  ) {
    return 'socialistRed';
  }

  // Anarchism, Egoism, Exit, Secession, Voluntaryism (pure black-flag tradition)
  if (
    txt.includes('anarch') ||
    txt.includes('stirner') ||
    txt.includes('egoist') ||
    txt.includes('secession') ||
    txt.includes('panarch') ||
    txt.includes('exit-first') ||
    txt.includes('cypherpunk') ||
    txt.includes('antinomian') ||
    txt.includes('voluntarism') ||
    txt.includes('voluntaryism') ||
    txt.includes('thoreau') ||
    txt.includes('individualist')
  ) {
    return 'anarchistBlack';
  }

  // Social Democracy, Welfare, Care, Nordic, Reformism, Fabian
  if (
    txt.includes('social democr') ||
    txt.includes('social-democr') ||
    txt.includes('nordic') ||
    txt.includes('welfare') ||
    txt.includes('fabian') ||
    txt.includes('keynes') ||
    txt.includes('beveridge') ||
    txt.includes('bernstein') ||
    txt.includes('rhine') ||
    txt.includes('rawls') ||
    txt.includes('sufficientarian') ||
    txt.includes('care') ||
    txt.includes('work-life') ||
    txt.includes('reformism') ||
    txt.includes('dirigism') ||
    txt.includes('social property') ||
    txt.includes('social-property') ||
    txt.includes('social propriet') ||
    txt.includes('social-propriet') ||
    txt.includes('citizen\'s dividend') ||
    txt.includes('ubi')
  ) {
    return 'socDemRose';
  }

  // Pacifism, Nonviolence, Restorative Justice, Abolition, Peace
  if (
    txt.includes('pacif') ||
    txt.includes('antimilitar') ||
    txt.includes('ahimsa') ||
    txt.includes('satyagraha') ||
    txt.includes('gandhi') ||
    txt.includes('tolstoy') ||
    txt.includes('quaker') ||
    txt.includes('mennonite') ||
    txt.includes('disarm') ||
    txt.includes('nonviolen') ||
    txt.includes('restorative') ||
    txt.includes('penal abolition') ||
    txt.includes('abolition') ||
    txt.includes('sanctuary') ||
    txt.includes('reconciliat') ||
    txt.includes('consensus')
  ) {
    return 'pacifistSage';
  }

  // Mutualism, Distributism, Cooperativism, Christian Democracy, Communitarian, Guilds
  if (
    txt.includes('mutual') ||
    txt.includes('proudhon') ||
    txt.includes('distribut') ||
    txt.includes('belloc') ||
    txt.includes('chesterton') ||
    txt.includes('cooperativ') ||
    txt.includes('mondragon') ||
    txt.includes('owen') ||
    txt.includes('guild') ||
    txt.includes('christian dem') ||
    txt.includes('personalist') ||
    txt.includes('solidarity') ||
    txt.includes('stakeholder') ||
    txt.includes('codetermination') ||
    txt.includes('communitarian') ||
    txt.includes('relational') ||
    txt.includes('holism') ||
    txt.includes('subsidiar') ||
    txt.includes('productiv') ||
    txt.includes('commonism') ||
    txt.includes('open commons') ||
    txt.includes('knowledge commons') ||
    txt.includes('peer-to-peer') ||
    txt.includes('ubuntu') ||
    txt.includes('kibbutz')
  ) {
    return 'mutualistOrange';
  }

  // Monarchism, Royalism, Aristocracy, Legitimism, Imperial
  if (
    txt.includes('monarch') ||
    txt.includes('royal') ||
    txt.includes('legitimis') ||
    txt.includes('aristocr') ||
    txt.includes('imperial') ||
    txt.includes('feudal') ||
    txt.includes('chivalr') ||
    txt.includes('tory') ||
    txt.includes('absolut') ||
    txt.includes('hierarch') ||
    txt.includes('sovereign') && txt.includes('command')
  ) {
    return 'royalPurple';
  }

  // Reactionary, Third Position, Martialism, Militarism, Fascism, Sparta, Schmitt
  if (
    txt.includes('martial') ||
    txt.includes('militar') ||
    txt.includes('spartan') ||
    txt.includes('bushido') ||
    txt.includes('schmitt') ||
    txt.includes('hobbes') ||
    txt.includes('bonapart') ||
    txt.includes('fajia') ||
    txt.includes('retributiv') ||
    txt.includes('deterrence') ||
    txt.includes('third position') ||
    txt.includes('integral') ||
    txt.includes('reactionary') ||
    txt.includes('evolian') ||
    txt.includes('maistr') ||
    txt.includes('carlyl') ||
    txt.includes('honor') ||
    txt.includes('kshatriya') ||
    txt.includes('realpolitik') ||
    txt.includes('decisionis') ||
    txt.includes('unitarism')
  ) {
    return 'martialOxblood';
  }

  // Cosmopolitanism, World Federalism, Open Borders, Internationalism, UN
  if (
    txt.includes('cosmopol') ||
    txt.includes('world') ||
    txt.includes('global') ||
    txt.includes('planetary') ||
    txt.includes('open border') ||
    txt.includes('open-border') ||
    txt.includes('movement') ||
    txt.includes('international') ||
    txt.includes('supranational') ||
    txt.includes('european') ||
    txt.includes('esperant') ||
    txt.includes('un-charter') ||
    txt.includes('longterm') ||
    txt.includes('mondialist')
  ) {
    return 'cosmopolitanSky';
  }

  // Technocracy, Cybernetics, Transhumanism, Futurism, AI, Space, Digital
  if (
    txt.includes('technocr') ||
    txt.includes('cyber') ||
    txt.includes('transhuman') ||
    txt.includes('extrop') ||
    txt.includes('singularit') ||
    txt.includes('futur') ||
    txt.includes('accelerat') ||
    txt.includes('space') ||
    txt.includes('seastead') ||
    txt.includes('morpholog') ||
    txt.includes('promethean') ||
    txt.includes('digital') ||
    txt.includes('liquid democracy') ||
    txt.includes('open-protocol') ||
    txt.includes('open science') ||
    txt.includes('epistocr') ||
    txt.includes('biotech') ||
    txt.includes('longev') ||
    txt.includes('mind-') ||
    txt.includes('uplift') ||
    txt.includes('automate') ||
    txt.includes('silicon')
  ) {
    return 'technoCyan';
  }

  // Conservatism, Traditionalism, Particularism, Localism, Bioconservatism
  if (
    txt.includes('conserv') ||
    txt.includes('tradition') ||
    txt.includes('burke') ||
    txt.includes('patriotic') ||
    txt.includes('localism') ||
    txt.includes('particular') ||
    txt.includes('confucian') ||
    txt.includes('heritage') ||
    txt.includes('custom') ||
    txt.includes('bioconserv') ||
    txt.includes('autark') ||
    txt.includes('civic-plural')
  ) {
    return 'conservativeNavy';
  }

  // Deontology, Kant, Natural Law, Moral Realism, Stoic, Thomism, Platonism, Idealism
  if (
    txt.includes('deontol') ||
    txt.includes('kant') ||
    txt.includes('jusnatural') ||
    txt.includes('natural law') ||
    txt.includes('natural-law') ||
    txt.includes('natural rights') ||
    txt.includes('natural-rights') ||
    txt.includes('natural-right') ||
    txt.includes('moral realism') ||
    txt.includes('moral-realism') ||
    txt.includes('moral procedural') ||
    txt.includes('moral construct') ||
    txt.includes('stoic') ||
    txt.includes('thomist') ||
    txt.includes('aquinas') ||
    txt.includes('platon') ||
    txt.includes('ideal') ||
    txt.includes('dualism') ||
    txt.includes('metaphys') ||
    txt.includes('spinoz') ||
    txt.includes('leibniz') ||
    txt.includes('plotin') ||
    txt.includes('hegel') ||
    txt.includes('advaita') ||
    txt.includes('panpsych') ||
    txt.includes('foundational') ||
    txt.includes('ethics of care') ||
    txt.includes('care ethicism') ||
    txt.includes('dignit') ||
    txt.includes('dworkin') ||
    txt.includes('universalism')
  ) {
    return 'philosophyIndigo';
  }

  // Utilitarianism, Consequentialism, Rationalism, Fallibilism, Empiricism, Physicalism
  if (
    txt.includes('utilit') ||
    txt.includes('consequen') ||
    txt.includes('bentham') ||
    txt.includes('singer') ||
    txt.includes('parfit') ||
    txt.includes('sidgwick') ||
    txt.includes('hare') ||
    txt.includes('effective altru') ||
    txt.includes('bayesian') ||
    txt.includes('fallibil') ||
    txt.includes('popper') ||
    txt.includes('coherent') ||
    txt.includes('rational') ||
    txt.includes('physical') ||
    txt.includes('scientific') ||
    txt.includes('empirical') ||
    txt.includes('quine') ||
    txt.includes('kuhn') ||
    txt.includes('lakatos') ||
    txt.includes('peirce') ||
    txt.includes('analytic') ||
    txt.includes('dennett') ||
    txt.includes('bunge') ||
    txt.includes('humanis') ||
    txt.includes('positiv')
  ) {
    return 'rationalTeal';
  }

  // Classical Liberalism, Constitutionalism, Republicanism, Democracy, Sortition
  if (
    txt.includes('liberal') ||
    txt.includes('republic') ||
    txt.includes('constitution') ||
    txt.includes('democra') ||
    txt.includes('sortit') ||
    txt.includes('federal') ||
    txt.includes('ordolib') ||
    txt.includes('locke') ||
    txt.includes('madison') ||
    txt.includes('montesquieu') ||
    txt.includes('cicero') ||
    txt.includes('aristotel') ||
    txt.includes('meritocr') ||
    txt.includes('athen') ||
    txt.includes('swiss') ||
    txt.includes('canton') ||
    txt.includes('pluralis')
  ) {
    return 'civicBlue';
  }

  // Final group-grounded fallback
  switch (chapter) {
    case 'Governance':
      return 'civicBlue';
    case 'Economy':
      return 'libertarianGold';
    case 'Society':
      return 'socDemRose';
    case 'Ethics':
      return 'philosophyIndigo';
    case 'Philosophy':
      return 'ecologyGreen';
  }
}

function buildCanonicalColorRegistry(): {
  atomColors: Record<string, string>;
  valueColors: Record<string, string>;
  ideologyColors: Record<string, string>;
} {
  const resolveColor = (familyKey: string): string =>
    TRADITION_COLORS[familyKey] ?? TRADITION_COLORS['civicBlue'];

  const atomColors: Record<string, string> = {};
  for (const atom of ATOMS) {
    const famKey = classifyHistoricalColorFamily(atom.id, atom.name, atom.chapter);
    atomColors[atom.id] = resolveColor(famKey);
  }

  const valueColors: Record<string, string> = {};
  for (const rule of VALUE_RULES) {
    const famKey = classifyHistoricalColorFamily(rule.id, rule.name, rule.chapter);
    valueColors[rule.id] = resolveColor(famKey);
  }

  const ideologyColors: Record<string, string> = {};
  for (const ideology of IDEOLOGIES) {
    if (ideology.nbvColorHex) {
      ideologyColors[ideology.id] = ideology.nbvColorHex;
      continue;
    }
    const famKey = classifyHistoricalColorFamily(
      ideology.id,
      ideology.name,
      ideology.chapter,
      ideology.family,
      ideology.families,
    );
    ideologyColors[ideology.id] = resolveColor(famKey);
  }

  return {atomColors, valueColors, ideologyColors};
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

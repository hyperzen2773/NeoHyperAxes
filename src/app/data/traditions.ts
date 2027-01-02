/**
 * Political color traditions. `historical` marks a color carried by a movement's own flags or parties,
 * `online` marks a convention that is widely recognized in web political communities.
 */
export interface Tradition {
  readonly primary: string;
  /** Second flag color, drawn as a diagonal split on accent stripes. */
  readonly secondary?: string;
  readonly basis: 'historical' | 'online';
  readonly source: string;
  /** Matched at word starts against id, name and family. */
  readonly keywords: readonly string[];
}

const COLOUR = 'https://en.wikipedia.org/wiki/Political_colour';
const ANARCHIST = 'https://en.wikipedia.org/wiki/Anarchist_symbolism';
const RED_BLACK = 'https://en.wikipedia.org/wiki/Red_and_black_flag';
const BLACK_YELLOW = 'https://en.wikipedia.org/wiki/Black_and_yellow_flag';

const BLACK = '#000000';
const RED = '#e10000';
const GOLD = '#f4d527';
const GREEN = '#2cc772';

/** Order matters: compound schools come before the broad family they belong to. */
export const TRADITIONS = {
  anarchoCapitalism: {
    primary: GOLD, secondary: BLACK, basis: 'historical', source: BLACK_YELLOW,
    keywords: ['anarcho-capital', 'anarcho capital', 'ancap', 'rothbard', 'hoppean', 'voluntaryis', 'agoris', 'konkin'],
  },
  anarchoSyndicalism: {
    primary: RED, secondary: BLACK, basis: 'historical', source: RED_BLACK,
    keywords: ['anarcho-syndical', 'anarcho syndical', 'anarcho-commun', 'anarcho commun', 'libertarian commun', 'libertarian socialis', 'platformis'],
  },
  greenAnarchism: {
    primary: GREEN, secondary: BLACK, basis: 'online', source: ANARCHIST,
    keywords: ['green anarch', 'anarcho-primitiv', 'anarcho primitiv', 'eco-anarch'],
  },
  anarchaFeminism: {
    primary: '#7b3fa0', secondary: BLACK, basis: 'historical', source: ANARCHIST,
    keywords: ['anarcha-femin', 'anarcha femin'],
  },
  anarchoPacifism: {
    primary: BLACK, secondary: '#f2f2ee', basis: 'online', source: ANARCHIST,
    keywords: ['anarcho-pacif', 'anarcho pacif', 'christian anarch'],
  },
  anarchoMonarchism: {
    primary: BLACK, secondary: '#b8912f', basis: 'online', source: ANARCHIST,
    keywords: ['anarcho-monarch', 'anarcho monarch'],
  },
  mutualism: {
    primary: '#ea910f', secondary: BLACK, basis: 'online', source: ANARCHIST,
    keywords: ['mutualis', 'proudhon'],
  },
  ecology: {
    primary: GREEN, basis: 'historical', source: COLOUR,
    keywords: ['ecolog', 'ecocentr', 'ecosocial', 'green', 'environmental', 'degrowth', 'bioregion', 'biocentr', 'permaculture', 'solarpunk', 'deep ecology', 'deep-ecolog', 'rewild', 'primitiv', 'agrarian', 'gaia', 'conservationis', 'georg', 'single-tax'],
  },
  islamism: {
    primary: '#0b7a3b', basis: 'historical', source: COLOUR,
    keywords: ['islam'],
  },
  christianDemocracy: {
    primary: '#ea910f', basis: 'historical', source: COLOUR,
    keywords: ['christian democ', 'christian-democ', 'distribut', 'personalis'],
  },
  socialDemocracy: {
    primary: '#f52539', basis: 'historical', source: COLOUR,
    keywords: ['social democr', 'social-democr', 'nordic', 'welfare', 'fabian', 'keynes', 'beveridge', 'bernstein', 'rhine', 'social market', 'reformis'],
  },
  socialism: {
    primary: RED, basis: 'historical', source: COLOUR,
    keywords: ['marx', 'lenin', 'trotsky', 'luxemburg', 'kautsky', 'titois', 'communis', 'communiz', 'syndical', 'socialis', 'council democ', 'councilis', 'communalis', 'collectivis', 'central plan', 'central-plan', 'participatory plan', 'parecon', 'labor', 'bolshev', 'trade union'],
  },
  anarchism: {
    primary: BLACK, basis: 'historical', source: COLOUR,
    keywords: ['anarch', 'left-libertarian', 'stirner', 'egois', 'secession', 'panarch', 'cypherpunk', 'antinomian'],
  },
  libertarianism: {
    primary: GOLD, basis: 'online', source: COLOUR,
    keywords: ['libertarian', 'minarch', 'free-market', 'free market', 'free banking', 'laissez', 'catallact', 'misesian', 'hayek', 'friedman', 'objectivis', 'randian', 'propertarian', 'austrian'],
  },
  fascism: {
    primary: BLACK, basis: 'historical', source: COLOUR,
    keywords: ['fascis', 'third position'],
  },
  monarchism: {
    primary: '#a8811c', secondary: '#f2ecd8', basis: 'online', source: COLOUR,
    keywords: ['monarch', 'royal', 'legitimis', 'tory', 'feudal', 'aristocr', 'chivalr'],
  },
  conservatism: {
    primary: '#132557', basis: 'historical', source: COLOUR,
    keywords: ['conservati', 'tradition', 'burke', 'paleoconserv'],
  },
  pacifism: {
    primary: '#d9dde2', basis: 'historical', source: COLOUR,
    keywords: ['pacif', 'nonviolen', 'antimilitar', 'satyagraha', 'quaker', 'ahimsa'],
  },
  feminism: {
    primary: '#7b3fa0', secondary: GREEN, basis: 'historical', source: COLOUR,
    keywords: ['femin', 'suffrag'],
  },
  internationalism: {
    primary: '#4f9cea', basis: 'historical', source: COLOUR,
    keywords: ['cosmopolit', 'world federal', 'globalis', 'internationalis', 'supranational', 'un-charter'],
  },
  liberalism: {
    primary: GOLD, basis: 'historical', source: COLOUR,
    keywords: ['liberal', 'ordolib', 'locke'],
  },
} satisfies Record<string, Tradition>;

const MATCHERS: readonly {readonly tradition: Tradition; readonly pattern: RegExp}[] = Object.values(
  TRADITIONS,
).map((tradition: Tradition) => ({
  tradition,
  // Word-start anchoring keeps "tory" out of "participatory" and "hare" out of "shareholder".
  pattern: new RegExp(`\\b(?:${tradition.keywords.join('|')})`),
}));

export function findTradition(text: string): Tradition | undefined {
  const haystack = text.toLowerCase();
  return MATCHERS.find((m) => m.pattern.test(haystack))?.tradition;
}

import {ATOMS, ATOM_MAP} from './atoms';
import {IDEOLOGIES} from './ideologies';
import {ORIGINAL_EMBLEM_LABELS} from './original-emblems';
import {VALUE_RULE_MAP, VALUE_RULES} from './values';

export type EmblemEntityKind = 'atom' | 'value' | 'ideology';
export type EmblemStyle = 'nbv' | 'wikimedia' | 'original';
export type EmblemTone = 'light' | 'dark' | 'full';

export interface EmblemSpec {
  readonly id: string;
  readonly kind: EmblemEntityKind;
  readonly glyphKey: string;
  readonly title: string;
  readonly origin: string;
  readonly source: string;
  readonly license: string;
  readonly src: string;
  readonly style: EmblemStyle;
  readonly tone: EmblemTone;
  readonly backdropHex: string;
}

interface GlyphDef {
  readonly key: string;
  readonly label: string;
  readonly origin: string;
  readonly source: string;
  readonly license: string;
  readonly file: string;
  readonly style: EmblemStyle;
  readonly tone: EmblemTone;
  readonly backdropHex: string;
}

function wikimedia(
  key: string,
  label: string,
  origin: string,
  file: string,
): GlyphDef {
  return {
    key,
    label,
    origin,
    source: 'Wikimedia Commons (Public Domain / CC0)',
    license: 'Public Domain / CC0',
    file: `icons/${file}`,
    style: 'wikimedia',
    tone: 'full',
    backdropHex: 'transparent',
  };
}

function nbv(key: string, label: string, origin: string, file: string): GlyphDef {
  return {
    key,
    label,
    origin,
    source: 'NeoBetterValues (CC BY-NC-SA 4.0)',
    license: 'CC BY-NC-SA 4.0',
    file: `icons/${file}`,
    style: 'nbv',
    tone: 'full',
    backdropHex: 'transparent',
  };
}

/**
 * Shared glyph registry: Wikimedia Commons symbols, NeoBetterValues medallions and the N/A fallback.
 * All SVG assets share the unified NeoBetterValues circular medallion frame.
 */
const originalKey = (ideologyId: string): string => `nha_${ideologyId.replaceAll('-', '_')}`;

const ORIGINAL_GLYPHS: Readonly<Record<string, GlyphDef>> = Object.fromEntries(
  Object.entries(ORIGINAL_EMBLEM_LABELS).map(([id, label]) => [
    originalKey(id),
    {
      key: originalKey(id),
      label,
      origin: 'Original NeoHyperAxes medallion',
      source: 'NeoHyperAxes, glyphs from Game-icons.net (CC BY 3.0)',
      license: 'CC BY-NC-SA 4.0',
      file: `icons/${originalKey(id)}.svg`,
      style: 'original',
      tone: 'full',
      backdropHex: 'transparent',
    },
  ]),
);

export const GLYPHS: Readonly<Record<string, GlyphDef>> = {
  ...ORIGINAL_GLYPHS,
  // 18 Wikimedia Commons SVGs (wrapped in the NeoBetterValues medallion frame)
  anarchist_flag: wikimedia(
    'anarchist_flag',
    'Black Flag of Anarchy',
    'Historical Anarchist movement symbol since the 1880s',
    'anarchist_flag.svg',
  ),
  caduceus: wikimedia(
    'caduceus',
    'Caduceus of Hermes',
    'Classical Mediterranean emblem of commerce, exchange, and negotiation',
    'caduceus.svg',
  ),
  circle_a: wikimedia(
    'circle_a',
    'Circle-A',
    'Universal symbol of Anarchism popularized by the International Workingmen’s Association',
    'circle_a.svg',
  ),
  drei_pfeile: wikimedia(
    'drei_pfeile',
    'Three Arrows (Drei Pfeile)',
    'Iron Front social-democratic anti-totalitarian resistance emblem (1932)',
    'drei_pfeile.svg',
  ),
  europe_flag: wikimedia(
    'europe_flag',
    'Flag of Europe',
    'Council of Europe & European Union supranational solidarity banner (1955)',
    'europe_flag.svg',
  ),
  fasces: wikimedia(
    'fasces',
    'Roman Fasces',
    'Ancient Roman civic magistracy and legal authority symbol',
    'fasces.svg',
  ),
  fist_rose: wikimedia(
    'fist_rose',
    'Rose in the Fist',
    'Historical Democratic Socialism and Labour movement emblem',
    'fist_rose.svg',
  ),
  fleur_de_lis: wikimedia(
    'fleur_de_lis',
    'Fleur-de-lis',
    'Classical French royal heraldry and traditionalist legitimist emblem',
    'fleur_de_lis.svg',
  ),
  hammer_sickle: wikimedia(
    'hammer_sickle',
    'Hammer and Sickle',
    'Historical Marxist-Leninist worker-peasant revolutionary emblem',
    'hammer_sickle.svg',
  ),
  justice_scales: wikimedia(
    'justice_scales',
    'Scales of Justice',
    'Classical Greco-Roman emblem of Lady Justice (Themis/Justitia)',
    'justice_scales.svg',
  ),
  ouroboros: wikimedia(
    'ouroboros',
    'Ouroboros',
    'Ancient cyclicality, renewal, and cosmological infinity emblem',
    'ouroboros.svg',
  ),
  owl_athena: wikimedia(
    'owl_athena',
    'Owl of Athena',
    'Classical Athenian tetradrachm emblem of reason, wisdom, and philosophy',
    'owl_athena.svg',
  ),
  peace_dove: wikimedia(
    'peace_dove',
    'Dove of Peace',
    'Universal emblem of peace, reconciliation, and pacifism',
    'peace_dove.svg',
  ),
  peace_symbol: wikimedia(
    'peace_symbol',
    'Campaign for Nuclear Disarmament Peace Symbol',
    'Gerald Holtom Semaphore peace emblem (1958)',
    'peace_symbol.svg',
  ),
  red_star: wikimedia(
    'red_star',
    'Red Star',
    'Five-pointed socialist star of labor and international solidarity',
    'red_star.svg',
  ),
  rutherford_atom: wikimedia(
    'rutherford_atom',
    'Rutherford-Bohr Atomic Model',
    'Twentieth-century symbol of nuclear physics and scientific rationalism',
    'rutherford_atom.svg',
  ),
  un_emblem: wikimedia(
    'un_emblem',
    'United Nations Emblem',
    'World map framed by olive branches of international peace (1945)',
    'un_emblem.svg',
  ),
  yin_yang: wikimedia(
    'yin_yang',
    'Taijitu (Yin and Yang)',
    'Ancient philosophical emblem of dynamic balance and complementary forces',
    'yin_yang.svg',
  ),

  // ── 141 NeoBetterValues Circular Medallion SVGs ───────────────────────────
  nbv_absolute: nbv('nbv_absolute', 'Absolute Monarchy', 'NeoBetterValues Absolute Monarchy Medallion', 'nbv_absolute.svg'),
  nbv_agrarianism: nbv('nbv_agrarianism', 'Agrarianism', 'NeoBetterValues Agrarianism Medallion', 'nbv_agrarianism.svg'),
  nbv_alternative_modernism: nbv('nbv_alternative_modernism', 'Alternative Modernism', 'NeoBetterValues Alternative Modernism Medallion', 'nbv_alternative_modernism.svg'),
  nbv_amoralism: nbv('nbv_amoralism', 'Amoralism', 'NeoBetterValues Amoralism Medallion', 'nbv_amoralism.svg'),
  nbv_anarchism: nbv('nbv_anarchism', 'Anarchism', 'NeoBetterValues Anarchism Medallion', 'nbv_anarchism.svg'),
  nbv_anarcho_monarchism: nbv('nbv_anarcho_monarchism', 'Anarcho-Monarchism', 'NeoBetterValues Anarcho-Monarchism Medallion', 'nbv_anarcho_monarchism.svg'),
  nbv_armed_neutrality: nbv('nbv_armed_neutrality', 'Armed Neutrality', 'NeoBetterValues Armed Neutrality Medallion', 'nbv_armed_neutrality.svg'),
  nbv_autocracy: nbv('nbv_autocracy', 'Autocracy', 'NeoBetterValues Autocracy Medallion', 'nbv_autocracy.svg'),
  nbv_centralism: nbv('nbv_centralism', 'Centralism', 'NeoBetterValues Centralism Medallion', 'nbv_centralism.svg'),
  nbv_civil_liberalism: nbv('nbv_civil_liberalism', 'Civil Liberalism', 'NeoBetterValues Civil Liberalism Medallion', 'nbv_civil_liberalism.svg'),
  nbv_civic_nationalism: nbv('nbv_civic_nationalism', 'Civic Nationalism', 'NeoBetterValues Civic Nationalism Medallion', 'nbv_civic_nationalism.svg'),
  nbv_communalism: nbv('nbv_communalism', 'Communalism', 'NeoBetterValues Communalism Medallion', 'nbv_communalism.svg'),
  nbv_communitarianism: nbv('nbv_communitarianism', 'Communitarianism', 'NeoBetterValues Communitarianism Medallion', 'nbv_communitarianism.svg'),
  nbv_confederalism: nbv('nbv_confederalism', 'Confederalism', 'NeoBetterValues Confederalism Medallion', 'nbv_confederalism.svg'),
  nbv_conservationism: nbv('nbv_conservationism', 'Conservationism', 'NeoBetterValues Conservationism Medallion', 'nbv_conservationism.svg'),
  nbv_conservatism: nbv('nbv_conservatism', 'Conservatism', 'NeoBetterValues Conservatism Medallion', 'nbv_conservatism.svg'),
  nbv_conservative_liberalism: nbv('nbv_conservative_liberalism', 'Conservative Liberalism', 'NeoBetterValues Conservative Liberalism Medallion', 'nbv_conservative_liberalism.svg'),
  nbv_constitutional: nbv('nbv_constitutional', 'Constitutional Monarchy', 'NeoBetterValues Constitutional Monarchy Medallion', 'nbv_constitutional.svg'),
  nbv_corporatism: nbv('nbv_corporatism', 'Corporatism', 'NeoBetterValues Corporatism Medallion', 'nbv_corporatism.svg'),
  nbv_cosmopolitanism: nbv('nbv_cosmopolitanism', 'Cosmopolitanism', 'NeoBetterValues Cosmopolitanism Medallion', 'nbv_cosmopolitanism.svg'),
  nbv_councilism: nbv('nbv_councilism', 'Councilism', 'NeoBetterValues Councilism Medallion', 'nbv_councilism.svg'),
  nbv_counter_economics: nbv('nbv_counter_economics', 'Counter-Economics', 'NeoBetterValues Counter-Economics Medallion', 'nbv_counter_economics.svg'),
  nbv_demarchy: nbv('nbv_demarchy', 'Demarchy', 'NeoBetterValues Demarchy Medallion', 'nbv_demarchy.svg'),
  nbv_digital_democracy: nbv('nbv_digital_democracy', 'Digital Democracy', 'NeoBetterValues Digital Democracy Medallion', 'nbv_digital_democracy.svg'),
  nbv_dirigisme: nbv('nbv_dirigisme', 'Dirigisme', 'NeoBetterValues Dirigisme Medallion', 'nbv_dirigisme.svg'),
  nbv_distributism: nbv('nbv_distributism', 'Distributism', 'NeoBetterValues Distributism Medallion', 'nbv_distributism.svg'),
  nbv_ecomodernism: nbv('nbv_ecomodernism', 'Ecomodernism', 'NeoBetterValues Ecomodernism Medallion', 'nbv_ecomodernism.svg'),
  nbv_egoism: nbv('nbv_egoism', 'Egoism', 'NeoBetterValues Egoism Medallion', 'nbv_egoism.svg'),
  nbv_environmentalism: nbv('nbv_environmentalism', 'Environmentalism', 'NeoBetterValues Environmentalism Medallion', 'nbv_environmentalism.svg'),
  nbv_ethical_statism: nbv('nbv_ethical_statism', 'Ethical Statism', 'NeoBetterValues Ethical Statism Medallion', 'nbv_ethical_statism.svg'),
  nbv_extropianism: nbv('nbv_extropianism', 'Extropianism', 'NeoBetterValues Extropianism Medallion', 'nbv_extropianism.svg'),
  nbv_federalism: nbv('nbv_federalism', 'Federalism', 'NeoBetterValues Federalism Medallion', 'nbv_federalism.svg'),
  nbv_feudalism: nbv('nbv_feudalism', 'Feudalism', 'NeoBetterValues Feudalism Medallion', 'nbv_feudalism.svg'),
  nbv_folk_traditionalism: nbv('nbv_folk_traditionalism', 'Folk Traditionalism', 'NeoBetterValues Folk Traditionalism Medallion', 'nbv_folk_traditionalism.svg'),
  nbv_futurism: nbv('nbv_futurism', 'Futurism', 'NeoBetterValues Futurism Medallion', 'nbv_futurism.svg'),
  nbv_guild_socialism: nbv('nbv_guild_socialism', 'Guild Socialism', 'NeoBetterValues Guild Socialism Medallion', 'nbv_guild_socialism.svg'),
  nbv_keynesianism: nbv('nbv_keynesianism', 'Keynesianism', 'NeoBetterValues Keynesianism Medallion', 'nbv_keynesianism.svg'),
  nbv_laissez_faire: nbv('nbv_laissez_faire', 'Laissez-Faire', 'NeoBetterValues Laissez-Faire Medallion', 'nbv_laissez_faire.svg'),
  nbv_liberal_conservatism: nbv('nbv_liberal_conservatism', 'Liberal Conservatism', 'NeoBetterValues Liberal Conservatism Medallion', 'nbv_liberal_conservatism.svg'),
  nbv_libertinism: nbv('nbv_libertinism', 'Libertinism', 'NeoBetterValues Libertinism Medallion', 'nbv_libertinism.svg'),
  nbv_lvt: nbv('nbv_lvt', 'Land Value Tax', 'NeoBetterValues Land Value Tax Medallion', 'nbv_lvt.svg'),
  nbv_market_socialism: nbv('nbv_market_socialism', 'Market Socialism', 'NeoBetterValues Market Socialism Medallion', 'nbv_market_socialism.svg'),
  nbv_meritocracy: nbv('nbv_meritocracy', 'Meritocracy', 'NeoBetterValues Meritocracy Medallion', 'nbv_meritocracy.svg'),
  nbv_minarchism: nbv('nbv_minarchism', 'Minarchism', 'NeoBetterValues Minarchism Medallion', 'nbv_minarchism.svg'),
  nbv_multiculturalism: nbv('nbv_multiculturalism', 'Multiculturalism', 'NeoBetterValues Multiculturalism Medallion', 'nbv_multiculturalism.svg'),
  nbv_municipalism: nbv('nbv_municipalism', 'Municipalism', 'NeoBetterValues Municipalism Medallion', 'nbv_municipalism.svg'),
  nbv_mutualism: nbv('nbv_mutualism', 'Mutualism', 'NeoBetterValues Mutualism Medallion', 'nbv_mutualism.svg'),
  nbv_neocameralism: nbv('nbv_neocameralism', 'Neocameralism', 'NeoBetterValues Neocameralism Medallion', 'nbv_neocameralism.svg'),
  nbv_neoluddism: nbv('nbv_neoluddism', 'Neo-Luddism', 'NeoBetterValues Neo-Luddism Medallion', 'nbv_neoluddism.svg'),
  nbv_neoreactionaryism: nbv('nbv_neoreactionaryism', 'Neoreactionaryism', 'NeoBetterValues Neoreactionaryism Medallion', 'nbv_neoreactionaryism.svg'),
  nbv_oligarchy: nbv('nbv_oligarchy', 'Oligarchy', 'NeoBetterValues Oligarchy Medallion', 'nbv_oligarchy.svg'),
  nbv_ordnungspolitik: nbv('nbv_ordnungspolitik', 'Ordnungspolitik', 'NeoBetterValues Ordnungspolitik Medallion', 'nbv_ordnungspolitik.svg'),
  nbv_pacifism: nbv('nbv_pacifism', 'Pacifism', 'NeoBetterValues Pacifism Medallion', 'nbv_pacifism.svg'),
  nbv_paleoconservatism: nbv('nbv_paleoconservatism', 'Paleoconservatism', 'NeoBetterValues Paleoconservatism Medallion', 'nbv_paleoconservatism.svg'),
  nbv_parecon: nbv('nbv_parecon', 'Participatory Economics', 'NeoBetterValues Participatory Economics Medallion', 'nbv_parecon.svg'),
  nbv_perennial_traditionalism: nbv('nbv_perennial_traditionalism', 'Perennial Traditionalism', 'NeoBetterValues Perennial Traditionalism Medallion', 'nbv_perennial_traditionalism.svg'),
  nbv_posthumanism: nbv('nbv_posthumanism', 'Posthumanism', 'NeoBetterValues Posthumanism Medallion', 'nbv_posthumanism.svg'),
  nbv_postmodernism: nbv('nbv_postmodernism', 'Postmodernism', 'NeoBetterValues Postmodernism Medallion', 'nbv_postmodernism.svg'),
  nbv_primitivism: nbv('nbv_primitivism', 'Primitivism', 'NeoBetterValues Primitivism Medallion', 'nbv_primitivism.svg'),
  nbv_progressivism: nbv('nbv_progressivism', 'Progressivism', 'NeoBetterValues Progressivism Medallion', 'nbv_progressivism.svg'),
  nbv_progressive_conservatism: nbv('nbv_progressive_conservatism', 'Progressive Conservatism', 'NeoBetterValues Progressive Conservatism Medallion', 'nbv_progressive_conservatism.svg'),
  nbv_prometheanism: nbv('nbv_prometheanism', 'Prometheanism', 'NeoBetterValues Prometheanism Medallion', 'nbv_prometheanism.svg'),
  nbv_puritanism: nbv('nbv_puritanism', 'Puritanism', 'NeoBetterValues Puritanism Medallion', 'nbv_puritanism.svg'),
  nbv_reactionaryism: nbv('nbv_reactionaryism', 'Reactionaryism', 'NeoBetterValues Reactionaryism Medallion', 'nbv_reactionaryism.svg'),
  nbv_reactionary_modernism: nbv('nbv_reactionary_modernism', 'Reactionary Modernism', 'NeoBetterValues Reactionary Modernism Medallion', 'nbv_reactionary_modernism.svg'),
  nbv_realpolitik: nbv('nbv_realpolitik', 'Realpolitik', 'NeoBetterValues Realpolitik Medallion', 'nbv_realpolitik.svg'),
  nbv_religious_traditionalism: nbv('nbv_religious_traditionalism', 'Religious Traditionalism', 'NeoBetterValues Religious Traditionalism Medallion', 'nbv_religious_traditionalism.svg'),
  nbv_referendum_democracy: nbv('nbv_referendum_democracy', 'Referendum Democracy', 'NeoBetterValues Referendum Democracy Medallion', 'nbv_referendum_democracy.svg'),
  nbv_representative_democracy: nbv('nbv_representative_democracy', 'Representative Democracy', 'NeoBetterValues Representative Democracy Medallion', 'nbv_representative_democracy.svg'),
  nbv_rhine_capitalism: nbv('nbv_rhine_capitalism', 'Rhine Capitalism', 'NeoBetterValues Rhine Capitalism Medallion', 'nbv_rhine_capitalism.svg'),
  nbv_secular_humanism: nbv('nbv_secular_humanism', 'Secular Humanism', 'NeoBetterValues Secular Humanism Medallion', 'nbv_secular_humanism.svg'),
  nbv_social_progressivism: nbv('nbv_social_progressivism', 'Social Progressivism', 'NeoBetterValues Social Progressivism Medallion', 'nbv_social_progressivism.svg'),
  nbv_socialism: nbv('nbv_socialism', 'Socialism', 'NeoBetterValues Socialism Medallion', 'nbv_socialism.svg'),
  nbv_state_socialism: nbv('nbv_state_socialism', 'State Socialism', 'NeoBetterValues State Socialism Medallion', 'nbv_state_socialism.svg'),
  nbv_syndicalism: nbv('nbv_syndicalism', 'Syndicalism', 'NeoBetterValues Syndicalism Medallion', 'nbv_syndicalism.svg'),
  nbv_technocracy: nbv('nbv_technocracy', 'Technocracy', 'NeoBetterValues Technocracy Medallion', 'nbv_technocracy.svg'),
  nbv_technogaianism: nbv('nbv_technogaianism', 'Technogaianism', 'NeoBetterValues Technogaianism Medallion', 'nbv_technogaianism.svg'),
  nbv_theocracy: nbv('nbv_theocracy', 'Theocracy', 'NeoBetterValues Theocracy Medallion', 'nbv_theocracy.svg'),
  nbv_traditionalism: nbv('nbv_traditionalism', 'Traditionalism', 'NeoBetterValues Traditionalism Medallion', 'nbv_traditionalism.svg'),
  nbv_traditionalist_conservatism: nbv('nbv_traditionalist_conservatism', 'Traditionalist Conservatism', 'NeoBetterValues Traditionalist Conservatism Medallion', 'nbv_traditionalist_conservatism.svg'),
  nbv_transhumanism: nbv('nbv_transhumanism', 'Transhumanism', 'NeoBetterValues Transhumanism Medallion', 'nbv_transhumanism.svg'),
  nbv_voluntaryism: nbv('nbv_voluntaryism', 'Voluntaryism', 'NeoBetterValues Voluntaryism Medallion', 'nbv_voluntaryism.svg'),
  nbv_appointed_councils: nbv('nbv_appointed_councils', 'Appointed Council Government', 'NeoBetterValues Appointed Council Government Medallion', 'nbv_appointed_councils.svg'),
  nbv_aristocracy: nbv('nbv_aristocracy', 'Aristocracy', 'NeoBetterValues Aristocracy Medallion', 'nbv_aristocracy.svg'),
  nbv_elective_dictatorship: nbv('nbv_elective_dictatorship', 'Elective Dictatorship', 'NeoBetterValues Elective Dictatorship Medallion', 'nbv_elective_dictatorship.svg'),
  nbv_elective_monarchy: nbv('nbv_elective_monarchy', 'Elective Monarchy', 'NeoBetterValues Elective Monarchy Medallion', 'nbv_elective_monarchy.svg'),
  nbv_epistocracy: nbv('nbv_epistocracy', 'Epistocracy', 'NeoBetterValues Epistocracy Medallion', 'nbv_epistocracy.svg'),
  nbv_gerontocracy: nbv('nbv_gerontocracy', 'Gerontocracy', 'NeoBetterValues Gerontocracy Medallion', 'nbv_gerontocracy.svg'),
  nbv_hierocracy: nbv('nbv_hierocracy', 'Hierocracy', 'NeoBetterValues Hierocracy Medallion', 'nbv_hierocracy.svg'),
  nbv_kakistocracy: nbv('nbv_kakistocracy', 'Kakistocracy', 'NeoBetterValues Kakistocracy Medallion', 'nbv_kakistocracy.svg'),
  nbv_kritarchy: nbv('nbv_kritarchy', 'Kritarchy', 'NeoBetterValues Kritarchy Medallion', 'nbv_kritarchy.svg'),
  nbv_ochlocracy: nbv('nbv_ochlocracy', 'Ochlocracy', 'NeoBetterValues Ochlocracy Medallion', 'nbv_ochlocracy.svg'),
  nbv_organic_state: nbv('nbv_organic_state', 'Organic State', 'NeoBetterValues Organic State Medallion', 'nbv_organic_state.svg'),
  nbv_parliamentary_democracy: nbv('nbv_parliamentary_democracy', 'Parliamentary Democracy', 'NeoBetterValues Parliamentary Democracy Medallion', 'nbv_parliamentary_democracy.svg'),
  nbv_participatory_democracy: nbv('nbv_participatory_democracy', 'Participatory Democracy', 'NeoBetterValues Participatory Democracy Medallion', 'nbv_participatory_democracy.svg'),
  nbv_partocracy: nbv('nbv_partocracy', 'Partocracy', 'NeoBetterValues Partocracy Medallion', 'nbv_partocracy.svg'),
  nbv_polycentrism: nbv('nbv_polycentrism', 'Polycentrism', 'NeoBetterValues Polycentrism Medallion', 'nbv_polycentrism.svg'),
  nbv_presidential_democracy: nbv('nbv_presidential_democracy', 'Presidential Democracy', 'NeoBetterValues Presidential Democracy Medallion', 'nbv_presidential_democracy.svg'),
  nbv_religious_authoritarianism: nbv('nbv_religious_authoritarianism', 'Religious Authoritarianism', 'NeoBetterValues Religious Authoritarianism Medallion', 'nbv_religious_authoritarianism.svg'),
  nbv_semi_constitutional: nbv('nbv_semi_constitutional', 'Semi-Constitutional Monarchy', 'NeoBetterValues Semi-Constitutional Monarchy Medallion', 'nbv_semi_constitutional.svg'),
  nbv_semi_presidential_democracy: nbv('nbv_semi_presidential_democracy', 'Semi-Presidential Democracy', 'NeoBetterValues Semi-Presidential Democracy Medallion', 'nbv_semi_presidential_democracy.svg'),
  nbv_stratocracy: nbv('nbv_stratocracy', 'Stratocracy', 'NeoBetterValues Stratocracy Medallion', 'nbv_stratocracy.svg'),
  nbv_syndicracy: nbv('nbv_syndicracy', 'Syndicracy', 'NeoBetterValues Syndicracy Medallion', 'nbv_syndicracy.svg'),
  nbv_agrarian_socialism: nbv('nbv_agrarian_socialism', 'Agrarian Socialism', 'NeoBetterValues Agrarian Socialism Medallion', 'nbv_agrarian_socialism.svg'),
  nbv_austrian_economics: nbv('nbv_austrian_economics', 'Austrian Economics', 'NeoBetterValues Austrian Economics Medallion', 'nbv_austrian_economics.svg'),
  nbv_basic_income_capitalism: nbv('nbv_basic_income_capitalism', 'Basic Income Capitalism', 'NeoBetterValues Basic Income Capitalism Medallion', 'nbv_basic_income_capitalism.svg'),
  nbv_cameralism: nbv('nbv_cameralism', 'Cameralism', 'NeoBetterValues Cameralism Medallion', 'nbv_cameralism.svg'),
  nbv_command_economy: nbv('nbv_command_economy', 'Command Economy', 'NeoBetterValues Command Economy Medallion', 'nbv_command_economy.svg'),
  nbv_communization: nbv('nbv_communization', 'Communization', 'NeoBetterValues Communization Medallion', 'nbv_communization.svg'),
  nbv_corporatocracy: nbv('nbv_corporatocracy', 'Corporatocracy', 'NeoBetterValues Corporatocracy Medallion', 'nbv_corporatocracy.svg'),
  nbv_council_planning: nbv('nbv_council_planning', 'Council Planning', 'NeoBetterValues Council Planning Medallion', 'nbv_council_planning.svg'),
  nbv_cyber_council_planning: nbv('nbv_cyber_council_planning', 'Cyber-Council Planning', 'NeoBetterValues Cyber-Council Planning Medallion', 'nbv_cyber_council_planning.svg'),
  nbv_cybernetic_socialism: nbv('nbv_cybernetic_socialism', 'Cybernetic Socialism', 'NeoBetterValues Cybernetic Socialism Medallion', 'nbv_cybernetic_socialism.svg'),
  nbv_developmentalism: nbv('nbv_developmentalism', 'Neo-Industrialism', 'NeoBetterValues Neo-Industrialism Medallion', 'nbv_developmentalism.svg'),
  nbv_energy_accounting: nbv('nbv_energy_accounting', 'Energy Accounting', 'NeoBetterValues Energy Accounting Medallion', 'nbv_energy_accounting.svg'),
  nbv_enterprise_management_committees: nbv('nbv_enterprise_management_committees', 'Management Committees', 'NeoBetterValues Management Committees Medallion', 'nbv_enterprise_management_committees.svg'),
  nbv_free_market_distributism: nbv('nbv_free_market_distributism', 'Free Market Distributism', 'NeoBetterValues Free Market Distributism Medallion', 'nbv_free_market_distributism.svg'),
  nbv_free_socialism: nbv('nbv_free_socialism', 'Free Socialism', 'NeoBetterValues Free Socialism Medallion', 'nbv_free_socialism.svg'),
  nbv_ghent_system: nbv('nbv_ghent_system', 'Ghent System', 'NeoBetterValues Ghent System Medallion', 'nbv_ghent_system.svg'),
  nbv_gift_economy: nbv('nbv_gift_economy', 'Gift Economy', 'NeoBetterValues Gift Economy Medallion', 'nbv_gift_economy.svg'),
  nbv_hyperconsumerism: nbv('nbv_hyperconsumerism', 'Hyperconsumerism', 'NeoBetterValues Hyperconsumerism Medallion', 'nbv_hyperconsumerism.svg'),
  nbv_islamic_economics: nbv('nbv_islamic_economics', 'Islamic Economics', 'NeoBetterValues Islamic Economics Medallion', 'nbv_islamic_economics.svg'),
  nbv_kleptocracy: nbv('nbv_kleptocracy', 'Kleptocracy', 'NeoBetterValues Kleptocracy Medallion', 'nbv_kleptocracy.svg'),
  nbv_modern_monetary_theory: nbv('nbv_modern_monetary_theory', 'Modern Monetary Theory', 'NeoBetterValues Modern Monetary Theory Medallion', 'nbv_modern_monetary_theory.svg'),
  nbv_mutual_distributism: nbv('nbv_mutual_distributism', 'Mutual Distributism', 'NeoBetterValues Mutual Distributism Medallion', 'nbv_mutual_distributism.svg'),
  nbv_neo_corporatism: nbv('nbv_neo_corporatism', 'Neocorporatism', 'NeoBetterValues Neocorporatism Medallion', 'nbv_neo_corporatism.svg'),
  nbv_paternalistic_capitalism: nbv('nbv_paternalistic_capitalism', 'Paternalistic Capitalism', 'NeoBetterValues Paternalistic Capitalism Medallion', 'nbv_paternalistic_capitalism.svg'),
  nbv_plutocracy: nbv('nbv_plutocracy', 'Plutocracy', 'NeoBetterValues Plutocracy Medallion', 'nbv_plutocracy.svg'),
  nbv_residualism: nbv('nbv_residualism', 'Residualism', 'NeoBetterValues Residualism Medallion', 'nbv_residualism.svg'),
  nbv_social_corporatism: nbv('nbv_social_corporatism', 'Social Corporatism', 'NeoBetterValues Social Corporatism Medallion', 'nbv_social_corporatism.svg'),
  nbv_social_distributism: nbv('nbv_social_distributism', 'Social Distributism', 'NeoBetterValues Social Distributism Medallion', 'nbv_social_distributism.svg'),
  nbv_social_market: nbv('nbv_social_market', 'Social Market', 'NeoBetterValues Social Market Medallion', 'nbv_social_market.svg'),
  nbv_social_solidarity_economy: nbv('nbv_social_solidarity_economy', 'Social Solidarity Economy', 'NeoBetterValues Social Solidarity Economy Medallion', 'nbv_social_solidarity_economy.svg'),
  nbv_stakeholder_capitalism: nbv('nbv_stakeholder_capitalism', 'Stakeholder Capitalism', 'NeoBetterValues Stakeholder Capitalism Medallion', 'nbv_stakeholder_capitalism.svg'),
  nbv_state_capitalism: nbv('nbv_state_capitalism', 'State Capitalism', 'NeoBetterValues State Capitalism Medallion', 'nbv_state_capitalism.svg'),
  nbv_state_ownership_of_wealth: nbv('nbv_state_ownership_of_wealth', 'State Ownership of Wealth', 'NeoBetterValues State Ownership of Wealth Medallion', 'nbv_state_ownership_of_wealth.svg'),
  nbv_technofeudalism: nbv('nbv_technofeudalism', 'Technofeudalism', 'NeoBetterValues Technofeudalism Medallion', 'nbv_technofeudalism.svg'),
  nbv_third_way: nbv('nbv_third_way', 'Third Way', 'NeoBetterValues Third Way Medallion', 'nbv_third_way.svg'),
  nbv_utopian_socialism: nbv('nbv_utopian_socialism', 'Utopian Socialism', 'NeoBetterValues Utopian Socialism Medallion', 'nbv_utopian_socialism.svg'),
  nbv_yellow_socialism: nbv('nbv_yellow_socialism', 'Yellow Socialism', 'NeoBetterValues Yellow Socialism Medallion', 'nbv_yellow_socialism.svg'),
  nbv_national_distributism: nbv('nbv_national_distributism', 'National Distributism', 'NeoBetterValues National Distributism Medallion', 'nbv_national_distributism.svg'),
  nbv_social_credit: nbv('nbv_social_credit', 'Social Credit', 'NeoBetterValues Social Credit Medallion', 'nbv_social_credit.svg'),
  nbv_developmental_autonomy: nbv('nbv_developmental_autonomy', 'Developmental Autonomy', 'NeoBetterValues Developmental Autonomy Medallion', 'nbv_developmental_autonomy.svg'),
  nbv_integral_humanism: nbv('nbv_integral_humanism', 'Integral Humanism', 'NeoBetterValues Integral Humanism Medallion', 'nbv_integral_humanism.svg'),
  nbv_proprietary_corporatism: nbv('nbv_proprietary_corporatism', 'Proprietary Corporatism', 'NeoBetterValues Proprietary Corporatism Medallion', 'nbv_proprietary_corporatism.png'),
  nbv_mixed_lvt: nbv('nbv_mixed_lvt', 'Mixed Land Tax', 'NeoBetterValues Mixed Land Tax Medallion', 'nbv_mixed_lvt.svg'),
  nbv_tariff_funding: nbv('nbv_tariff_funding', 'Tariff-Based Funding', 'NeoBetterValues Tariff-Based Funding Medallion', 'nbv_tariff_funding.svg'),
  nbv_fair_tax: nbv('nbv_fair_tax', 'FairTax', 'NeoBetterValues FairTax Medallion', 'nbv_fair_tax.svg'),
  nbv_flat_taxation: nbv('nbv_flat_taxation', 'Flat Taxation', 'NeoBetterValues Flat Taxation Medallion', 'nbv_flat_taxation.svg'),
  nbv_progressive_taxation: nbv('nbv_progressive_taxation', 'Progressive Taxation', 'NeoBetterValues Progressive Taxation Medallion', 'nbv_progressive_taxation.svg'),
  nbv_confiscatory_taxation: nbv('nbv_confiscatory_taxation', 'Confiscatory Taxation', 'NeoBetterValues Confiscatory Taxation Medallion', 'nbv_confiscatory_taxation.svg'),
  nbv_collective_distribution: nbv('nbv_collective_distribution', 'Collective Distribution', 'NeoBetterValues Collective Distribution Medallion', 'nbv_collective_distribution.png'),
  nbv_regressive_taxation: nbv('nbv_regressive_taxation', 'Regressive Taxation', 'NeoBetterValues Regressive Taxation Medallion', 'nbv_regressive_taxation.svg'),
  nbv_state_enterprise_revenue: nbv('nbv_state_enterprise_revenue', 'State Enterprise Revenue', 'NeoBetterValues State Enterprise Revenue Medallion', 'nbv_state_enterprise_revenue.svg'),
  nbv_wealth_tax: nbv('nbv_wealth_tax', 'Wealth Tax', 'NeoBetterValues Wealth Tax Medallion', 'nbv_wealth_tax.svg'),
  nbv_ubi_dividend: nbv('nbv_ubi_dividend', 'Basic Income Dividend', 'NeoBetterValues Basic Income Dividend Medallion', 'nbv_ubi_dividend.svg'),
  nbv_sovereign_wealth_fund: nbv('nbv_sovereign_wealth_fund', 'Sovereign Wealth Fund', 'NeoBetterValues Sovereign Wealth Fund Medallion', 'nbv_sovereign_wealth_fund.svg'),
  nbv_tripartite_taxation: nbv('nbv_tripartite_taxation', 'Tripartite Taxation', 'NeoBetterValues Tripartite Taxation Medallion', 'nbv_tripartite_taxation.svg'),
  nbv_single_state_bank: nbv('nbv_single_state_bank', 'Single State Bank', 'NeoBetterValues Single State Bank Medallion', 'nbv_single_state_bank.svg'),
  nbv_traditional_progressivism: nbv('nbv_traditional_progressivism', 'Traditional Progressivism', 'NeoBetterValues Traditional Progressivism Medallion', 'nbv_traditional_progressivism.png'),
  nbv_cultural_nationalism: nbv('nbv_cultural_nationalism', 'Cultural Nationalism', 'NeoBetterValues Cultural Nationalism Medallion', 'nbv_cultural_nationalism.svg'),
  nbv_religious_nationalism: nbv('nbv_religious_nationalism', 'Religious Nationalism', 'NeoBetterValues Religious Nationalism Medallion', 'nbv_religious_nationalism.svg'),
  nbv_ethnic_nationalism: nbv('nbv_ethnic_nationalism', 'Ethnic Nationalism', 'NeoBetterValues Ethnic Nationalism Medallion', 'nbv_ethnic_nationalism.svg'),
  nbv_pan_nationalism: nbv('nbv_pan_nationalism', 'Pan-Nationalism', 'NeoBetterValues Pan-Nationalism Medallion', 'nbv_pan_nationalism.svg'),
  nbv_racial_nationalism: nbv('nbv_racial_nationalism', 'Racial Nationalism', 'NeoBetterValues Racial Nationalism Medallion', 'nbv_racial_nationalism.svg'),
  nbv_tribalism: nbv('nbv_tribalism', 'Tribalism', 'NeoBetterValues Tribalism Medallion', 'nbv_tribalism.svg'),
  nbv_romantic_nationalism: nbv('nbv_romantic_nationalism', 'Romantic Nationalism', 'NeoBetterValues Romantic Nationalism Medallion', 'nbv_romantic_nationalism.svg'),
  nbv_civilizationism: nbv('nbv_civilizationism', 'Civilizationism', 'NeoBetterValues Civilizationism Medallion', 'nbv_civilizationism.svg'),
  nbv_constitutional_patriotism: nbv('nbv_constitutional_patriotism', 'Constitutional Patriotism', 'NeoBetterValues Constitutional Patriotism Medallion', 'nbv_constitutional_patriotism.svg'),
  nbv_localism: nbv('nbv_localism', 'Localism', 'NeoBetterValues Localism Medallion', 'nbv_localism.svg'),
  nbv_assimilationism: nbv('nbv_assimilationism', 'Assimilationism', 'NeoBetterValues Assimilationism Medallion', 'nbv_assimilationism.svg'),
  nbv_dynastic_loyalty: nbv('nbv_dynastic_loyalty', 'Dynastic Loyalty', 'NeoBetterValues Dynastic Loyalty Medallion', 'nbv_dynastic_loyalty.svg'),
  nbv_liberal_nationalism: nbv('nbv_liberal_nationalism', 'Liberal Nationalism', 'NeoBetterValues Liberal Nationalism Medallion', 'nbv_liberal_nationalism.svg'),
  nbv_regional_nationalism: nbv('nbv_regional_nationalism', 'Regional Nationalism', 'NeoBetterValues Regional Nationalism Medallion', 'nbv_regional_nationalism.svg'),
  nbv_linguistic_nationalism: nbv('nbv_linguistic_nationalism', 'Linguistic Nationalism', 'NeoBetterValues Linguistic Nationalism Medallion', 'nbv_linguistic_nationalism.svg'),
  nbv_ultra_nationalism: nbv('nbv_ultra_nationalism', 'Ultra Nationalism', 'NeoBetterValues Ultra Nationalism Medallion', 'nbv_ultra_nationalism.svg'),
  nbv_patriotic_nationalism: nbv('nbv_patriotic_nationalism', 'Patriotic Nationalism', 'NeoBetterValues Patriotic Nationalism Medallion', 'nbv_patriotic_nationalism.svg'),
  nbv_economic_nationalism: nbv('nbv_economic_nationalism', 'Economic Nationalism', 'NeoBetterValues Economic Nationalism Medallion', 'nbv_economic_nationalism.svg'),
  nbv_state_nationalism: nbv('nbv_state_nationalism', 'State Nationalism', 'NeoBetterValues State Nationalism Medallion', 'nbv_state_nationalism.svg'),
  nbv_heritage_nationalism: nbv('nbv_heritage_nationalism', 'Heritage Nationalism', 'NeoBetterValues Heritage Nationalism Medallion', 'nbv_heritage_nationalism.svg'),
  nbv_green_nationalism: nbv('nbv_green_nationalism', 'Green Nationalism', 'NeoBetterValues Green Nationalism Medallion', 'nbv_green_nationalism.svg'),
  nbv_organic_nationalism: nbv('nbv_organic_nationalism', 'Organic Nationalism', 'NeoBetterValues Organic Nationalism Medallion', 'nbv_organic_nationalism.svg'),
  nbv_class_nationalism: nbv('nbv_class_nationalism', 'Class Nationalism', 'NeoBetterValues Class Nationalism Medallion', 'nbv_class_nationalism.svg'),
  nbv_isolationism: nbv('nbv_isolationism', 'Isolationism', 'NeoBetterValues Isolationism Medallion', 'nbv_isolationism.svg'),
  nbv_non_interventionism: nbv('nbv_non_interventionism', 'Non-Interventionism', 'NeoBetterValues Non-Interventionism Medallion', 'nbv_non_interventionism.svg'),
  nbv_imperialism: nbv('nbv_imperialism', 'Imperialism', 'NeoBetterValues Imperialism Medallion', 'nbv_imperialism.svg'),
  nbv_interventionism: nbv('nbv_interventionism', 'Interventionism', 'NeoBetterValues Interventionism Medallion', 'nbv_interventionism.svg'),
  nbv_globalism: nbv('nbv_globalism', 'Globalism', 'NeoBetterValues Globalism Medallion', 'nbv_globalism.svg'),
  nbv_internationalism: nbv('nbv_internationalism', 'Internationalism', 'NeoBetterValues Internationalism Medallion', 'nbv_internationalism.svg'),
  nbv_alter_globalism: nbv('nbv_alter_globalism', 'Alter-Globalism', 'NeoBetterValues Alter-Globalism Medallion', 'nbv_alter_globalism.svg'),
  nbv_irredentism: nbv('nbv_irredentism', 'Irredentism', 'NeoBetterValues Irredentism Medallion', 'nbv_irredentism.svg'),
  nbv_mercantilism: nbv('nbv_mercantilism', 'Mercantilism', 'NeoBetterValues Mercantilism Medallion', 'nbv_mercantilism.svg'),
  nbv_non_alignment: nbv('nbv_non_alignment', 'Non-Alignment', 'NeoBetterValues Non-Alignment Medallion', 'nbv_non_alignment.svg'),
  nbv_collective_security: nbv('nbv_collective_security', 'Collective Security', 'NeoBetterValues Collective Security Medallion', 'nbv_collective_security.svg'),
  nbv_autarky: nbv('nbv_autarky', 'Autarky', 'NeoBetterValues Autarky Medallion', 'nbv_autarky.svg'),
  nbv_instrumentalism: nbv('nbv_instrumentalism', 'Instrumentalism', 'NeoBetterValues Instrumentalism Medallion', 'nbv_instrumentalism.svg'),
  nbv_industrialism: nbv('nbv_industrialism', 'Industrialism', 'NeoBetterValues Industrialism Medallion', 'nbv_industrialism.svg'),
  nbv_post_industrialism: nbv('nbv_post_industrialism', 'Post-Industrialism', 'NeoBetterValues Post-Industrialism Medallion', 'nbv_post_industrialism.svg'),
  nbv_technocapitalism: nbv('nbv_technocapitalism', 'Technocapitalism', 'NeoBetterValues Technocapitalism Medallion', 'nbv_technocapitalism.svg'),
  nbv_techno_fatalism: nbv('nbv_techno_fatalism', 'Techno-Fatalism', 'NeoBetterValues Techno-Fatalism Medallion', 'nbv_techno_fatalism.svg'),
  nbv_convivialism: nbv('nbv_convivialism', 'Convivialism', 'NeoBetterValues Convivialism Medallion', 'nbv_convivialism.svg'),
  nbv_appropriate_technology: nbv('nbv_appropriate_technology', 'Appropriate Technology', 'NeoBetterValues Appropriate Technology Medallion', 'nbv_appropriate_technology.svg'),
  nbv_open_source_commons: nbv('nbv_open_source_commons', 'Open-Source Commons', 'NeoBetterValues Open-Source Commons Medallion', 'nbv_open_source_commons.svg'),
  nbv_degrowth: nbv('nbv_degrowth', 'Degrowth', 'NeoBetterValues Degrowth Medallion', 'nbv_degrowth.svg'),
  nbv_meliorism: nbv('nbv_meliorism', 'Technological Meliorism', 'NeoBetterValues Technological Meliorism Medallion', 'nbv_meliorism.svg'),
  nbv_civil_libertarianism: nbv('nbv_civil_libertarianism', 'Civil Libertarianism', 'NeoBetterValues Civil Libertarianism Medallion', 'nbv_civil_libertarianism.svg'),
  nbv_permissivism: nbv('nbv_permissivism', 'Permissivism', 'NeoBetterValues Permissivism Medallion', 'nbv_permissivism.svg'),
  nbv_civic_paternalism: nbv('nbv_civic_paternalism', 'Civic Paternalism', 'NeoBetterValues Civic Paternalism Medallion', 'nbv_civic_paternalism.svg'),
  nbv_legal_moralism: nbv('nbv_legal_moralism', 'Legal Moralism', 'NeoBetterValues Legal Moralism Medallion', 'nbv_legal_moralism.svg'),
  nbv_securitism: nbv('nbv_securitism', 'Securitism', 'NeoBetterValues Securitism Medallion', 'nbv_securitism.svg'),
  nbv_disciplinarianism: nbv('nbv_disciplinarianism', 'Disciplinarianism', 'NeoBetterValues Disciplinarianism Medallion', 'nbv_disciplinarianism.svg'),
  nbv_regimentalism: nbv('nbv_regimentalism', 'Regimentalism', 'NeoBetterValues Regimentalism Medallion', 'nbv_regimentalism.svg'),
  nbv_totalism: nbv('nbv_totalism', 'Totalism', 'NeoBetterValues Totalism Medallion', 'nbv_totalism.svg'),
  nbv_retributivism: nbv('nbv_retributivism', 'Retributivism', 'NeoBetterValues Retributivism Medallion', 'nbv_retributivism.svg'),
  nbv_reputationalism: nbv('nbv_reputationalism', 'Reputationalism', 'NeoBetterValues Reputationalism Medallion', 'nbv_reputationalism.svg'),
  nbv_rehabilitationism: nbv('nbv_rehabilitationism', 'Rehabilitationism', 'NeoBetterValues Rehabilitationism Medallion', 'nbv_rehabilitationism.svg'),
  nbv_harm_reduction: nbv('nbv_harm_reduction', 'Harm Reduction', 'NeoBetterValues Harm Reduction Medallion', 'nbv_harm_reduction.svg'),
  nbv_zero_tolerance: nbv('nbv_zero_tolerance', 'Zero Tolerance', 'NeoBetterValues Zero Tolerance Medallion', 'nbv_zero_tolerance.svg'),
  nbv_managerialism: nbv('nbv_managerialism', 'Managerialism', 'NeoBetterValues Managerialism Medallion', 'nbv_managerialism.svg'),
  nbv_natural_hierarchy: nbv('nbv_natural_hierarchy', 'Natural Hierarchy', 'NeoBetterValues Natural Hierarchy Medallion', 'nbv_natural_hierarchy.svg'),
  nbv_corporate_order: nbv('nbv_corporate_order', 'Corporate Order', 'NeoBetterValues Corporate Order Medallion', 'nbv_corporate_order.svg'),
  nbv_education_for_production: nbv('nbv_education_for_production', 'Education for Production', 'NeoBetterValues Education for Production Medallion', 'nbv_education_for_production.svg'),
  nbv_youth_labour_houses: nbv('nbv_youth_labour_houses', 'Youth Labour Houses', 'NeoBetterValues Youth Labour Houses Medallion', 'nbv_youth_labour_houses.svg'),
  nbv_popular_militia: nbv('nbv_popular_militia', 'Popular Militia', 'NeoBetterValues Popular Militia Medallion', 'nbv_popular_militia.svg'),
  nbv_regionalism: nbv('nbv_regionalism', 'Regionalism', 'NeoBetterValues Regionalism Medallion', 'nbv_regionalism.svg'),
  nbv_hypercentralism: nbv('nbv_hypercentralism', 'Hypercentralism', 'NeoBetterValues Hypercentralism Medallion', 'nbv_hypercentralism.svg'),
  nbv_subsidiarity: nbv('nbv_subsidiarity', 'Subsidiarity', 'NeoBetterValues Subsidiarity Medallion', 'nbv_subsidiarity.svg'),
  nbv_suzerainty: nbv('nbv_suzerainty', 'Suzerainty', 'NeoBetterValues Suzerainty Medallion', 'nbv_suzerainty.svg'),
  nbv_anti_organizationalism: nbv('nbv_anti_organizationalism', 'Anti-Organizationalism', 'NeoBetterValues Anti-Organizationalism Medallion', 'nbv_anti_organizationalism.svg'),
  nbv_patchwork: nbv('nbv_patchwork', 'Patchwork', 'NeoBetterValues Patchwork Medallion', 'nbv_patchwork.svg'),
  nbv_city_state: nbv('nbv_city_state', 'City-State', 'NeoBetterValues City-State Medallion', 'nbv_city_state.svg'),
  nbv_bioregionalism: nbv('nbv_bioregionalism', 'Bioregionalism', 'NeoBetterValues Bioregionalism Medallion', 'nbv_bioregionalism.svg'),
  nbv_supranational_union: nbv('nbv_supranational_union', 'Supranational Union', 'NeoBetterValues Supranational Union Medallion', 'nbv_supranational_union.svg'),
  nbv_stoicism: nbv('nbv_stoicism', 'Stoicism', 'NeoBetterValues Stoicism Medallion', 'nbv_stoicism.png'),
  nbv_epicureanism: nbv('nbv_epicureanism', 'Epicureanism', 'NeoBetterValues Epicureanism Medallion', 'nbv_epicureanism.png'),
  nbv_existentialism: nbv('nbv_existentialism', 'Existentialism', 'NeoBetterValues Existentialism Medallion', 'nbv_existentialism.png'),
  nbv_absurdism: nbv('nbv_absurdism', 'Absurdism', 'NeoBetterValues Absurdism Medallion', 'nbv_absurdism.png'),
  nbv_nihilism: nbv('nbv_nihilism', 'Nihilism', 'NeoBetterValues Nihilism Medallion', 'nbv_nihilism.png'),
  nbv_pragmatism: nbv('nbv_pragmatism', 'Pragmatism', 'NeoBetterValues Pragmatism Medallion', 'nbv_pragmatism.png'),
  nbv_rationalism: nbv('nbv_rationalism', 'Rationalism', 'NeoBetterValues Rationalism Medallion', 'nbv_rationalism.png'),
  nbv_humanism: nbv('nbv_humanism', 'Humanism', 'NeoBetterValues Humanism Medallion', 'nbv_humanism.png'),
  nbv_materialism: nbv('nbv_materialism', 'Materialism', 'NeoBetterValues Materialism Medallion', 'nbv_materialism.png'),
  nbv_empiricism: nbv('nbv_empiricism', 'Empiricism', 'NeoBetterValues Empiricism Medallion', 'nbv_empiricism.png'),
  nbv_kantianism: nbv('nbv_kantianism', 'Kantianism', 'NeoBetterValues Kantianism Medallion', 'nbv_kantianism.svg'),
  nbv_nietzscheanism: nbv('nbv_nietzscheanism', 'Nietzscheanism', 'NeoBetterValues Nietzscheanism Medallion', 'nbv_nietzscheanism.svg'),
  nbv_german_idealism: nbv('nbv_german_idealism', 'German Idealism', 'NeoBetterValues German Idealism Medallion', 'nbv_german_idealism.svg'),
  nbv_actual_idealism: nbv('nbv_actual_idealism', 'Actual Idealism', 'NeoBetterValues Actual Idealism Medallion', 'nbv_actual_idealism.svg'),
  nbv_spinozism: nbv('nbv_spinozism', 'Spinozism', 'NeoBetterValues Spinozism Medallion', 'nbv_spinozism.svg'),
  nbv_machiavellianism: nbv('nbv_machiavellianism', 'Machiavellianism', 'NeoBetterValues Machiavellianism Medallion', 'nbv_machiavellianism.svg'),
  nbv_hegelianism: nbv('nbv_hegelianism', 'Hegelianism', 'NeoBetterValues Hegelianism Medallion', 'nbv_hegelianism.svg'),
  nbv_rousseauianism: nbv('nbv_rousseauianism', 'Rousseauianism', 'NeoBetterValues Rousseauianism Medallion', 'nbv_rousseauianism.svg'),
  nbv_platonism: nbv('nbv_platonism', 'Platonism and Neo-Platonism', 'NeoBetterValues Platonism and Neo-Platonism Medallion', 'nbv_platonism.svg'),
  nbv_aristotelianism: nbv('nbv_aristotelianism', 'Aristotelianism', 'NeoBetterValues Aristotelianism Medallion', 'nbv_aristotelianism.svg'),
  nbv_fichteanism: nbv('nbv_fichteanism', 'Fichteanism', 'NeoBetterValues Fichteanism Medallion', 'nbv_fichteanism.svg'),
  nbv_cynicism: nbv('nbv_cynicism', 'Cynicism', 'NeoBetterValues Cynicism Medallion', 'nbv_cynicism.svg'),
  nbv_relativism: nbv('nbv_relativism', 'Relativism', 'NeoBetterValues Relativism Medallion', 'nbv_relativism.svg'),
  nbv_solipsism: nbv('nbv_solipsism', 'Solipsism', 'NeoBetterValues Solipsism Medallion', 'nbv_solipsism.svg'),
  nbv_fatalism: nbv('nbv_fatalism', 'Fatalism', 'NeoBetterValues Fatalism Medallion', 'nbv_fatalism.svg'),
  nbv_determinism: nbv('nbv_determinism', 'Determinism', 'NeoBetterValues Determinism Medallion', 'nbv_determinism.svg'),
  nbv_skepticism: nbv('nbv_skepticism', 'Skepticism', 'NeoBetterValues Skepticism Medallion', 'nbv_skepticism.svg'),
  nbv_confucianism: nbv('nbv_confucianism', 'Confucianism', 'NeoBetterValues Confucianism Medallion', 'nbv_confucianism.svg'),
  nbv_daoism: nbv('nbv_daoism', 'Daoism', 'NeoBetterValues Daoism Medallion', 'nbv_daoism.svg'),
  nbv_legalism: nbv('nbv_legalism', 'Legalism', 'NeoBetterValues Legalism Medallion', 'nbv_legalism.svg'),
  nbv_thomism: nbv('nbv_thomism', 'Thomism', 'NeoBetterValues Thomism Medallion', 'nbv_thomism.svg'),
  nbv_hobbesianism: nbv('nbv_hobbesianism', 'Hobbesianism', 'NeoBetterValues Hobbesianism Medallion', 'nbv_hobbesianism.svg'),
  nbv_lockeanism: nbv('nbv_lockeanism', 'Lockeanism', 'NeoBetterValues Lockeanism Medallion', 'nbv_lockeanism.svg'),
  nbv_positivism: nbv('nbv_positivism', 'Positivism', 'NeoBetterValues Positivism Medallion', 'nbv_positivism.svg'),
  nbv_phenomenology: nbv('nbv_phenomenology', 'Phenomenology', 'NeoBetterValues Phenomenology Medallion', 'nbv_phenomenology.svg'),
  nbv_dialectical_materialism: nbv('nbv_dialectical_materialism', 'Dialectical Materialism', 'NeoBetterValues Dialectical Materialism Medallion', 'nbv_dialectical_materialism.svg'),
  nbv_transcendentalism: nbv('nbv_transcendentalism', 'Transcendentalism', 'NeoBetterValues Transcendentalism Medallion', 'nbv_transcendentalism.svg'),
  nbv_objectivism: nbv('nbv_objectivism', 'Objectivism (Philosophy)', 'NeoBetterValues Objectivism (Philosophy) Medallion', 'nbv_objectivism.svg'),
  nbv_stirnerism: nbv('nbv_stirnerism', 'Stirnerism', 'NeoBetterValues Stirnerism Medallion', 'nbv_stirnerism.svg'),
  nbv_pantheism: nbv('nbv_pantheism', 'Pantheism', 'NeoBetterValues Pantheism Medallion', 'nbv_pantheism.svg'),
  nbv_buddhism: nbv('nbv_buddhism', 'Buddhism', 'NeoBetterValues Buddhism Medallion', 'nbv_buddhism.svg'),
  nbv_mohism: nbv('nbv_mohism', 'Mohism', 'NeoBetterValues Mohism Medallion', 'nbv_mohism.svg'),
  nbv_ubuntu: nbv('nbv_ubuntu', 'Ubuntu', 'NeoBetterValues Ubuntu Medallion', 'nbv_ubuntu.svg'),
  nbv_pessimism: nbv('nbv_pessimism', 'Pessimism', 'NeoBetterValues Pessimism Medallion', 'nbv_pessimism.svg'),
  nbv_perennialism: nbv('nbv_perennialism', 'Perennialism', 'NeoBetterValues Perennialism Medallion', 'nbv_perennialism.svg'),
  nbv_personalism: nbv('nbv_personalism', 'Personalism', 'NeoBetterValues Personalism Medallion', 'nbv_personalism.svg'),
  nbv_gnosticism: nbv('nbv_gnosticism', 'Gnosticism', 'NeoBetterValues Gnosticism Medallion', 'nbv_gnosticism.svg'),
  nbv_naturalism: nbv('nbv_naturalism', 'Naturalism', 'NeoBetterValues Naturalism Medallion', 'nbv_naturalism.svg'),
  nbv_cartesianism: nbv('nbv_cartesianism', 'Cartesianism', 'NeoBetterValues Cartesianism Medallion', 'nbv_cartesianism.svg'),
  nbv_humeanism: nbv('nbv_humeanism', 'Humeanism', 'NeoBetterValues Humeanism Medallion', 'nbv_humeanism.svg'),
  nbv_burkeanism: nbv('nbv_burkeanism', 'Burkeanism', 'NeoBetterValues Burkeanism Medallion', 'nbv_burkeanism.svg'),
  nbv_obscurantism: nbv('nbv_obscurantism', 'Obscurantism', 'NeoBetterValues Obscurantism Medallion', 'nbv_obscurantism.svg'),
  nbv_dilettantism: nbv('nbv_dilettantism', 'Dilettantism', 'NeoBetterValues Dilettantism Medallion', 'nbv_dilettantism.svg'),
  nbv_augustinianism: nbv('nbv_augustinianism', 'Augustinianism', 'NeoBetterValues Augustinianism Medallion', 'nbv_augustinianism.svg'),
  nbv_organicism: nbv('nbv_organicism', 'Organicism', 'NeoBetterValues Organicism Medallion', 'nbv_organicism.svg'),
  nbv_metaphysical_statism: nbv('nbv_metaphysical_statism', 'Metaphysical Statism', 'NeoBetterValues Metaphysical Statism Medallion', 'nbv_metaphysical_statism.svg'),
  nbv_hedonism: nbv('nbv_hedonism', 'Hedonism', 'NeoBetterValues Hedonism Medallion', 'nbv_hedonism.png'),
  nbv_utilitarianism: nbv('nbv_utilitarianism', 'Utilitarianism', 'NeoBetterValues Utilitarianism Medallion', 'nbv_utilitarianism.png'),
  nbv_ethical_egoism: nbv('nbv_ethical_egoism', 'Ethical Egoism', 'NeoBetterValues Ethical Egoism Medallion', 'nbv_ethical_egoism.png'),
  nbv_deontology: nbv('nbv_deontology', 'Deontology', 'NeoBetterValues Deontology Medallion', 'nbv_deontology.svg'),
  nbv_virtue_ethics: nbv('nbv_virtue_ethics', 'Virtue Ethics', 'NeoBetterValues Virtue Ethics Medallion', 'nbv_virtue_ethics.svg'),
  nbv_altruism: nbv('nbv_altruism', 'Altruism', 'NeoBetterValues Altruism Medallion', 'nbv_altruism.svg'),
  nbv_collectivism: nbv('nbv_collectivism', 'Collectivism', 'NeoBetterValues Collectivism Medallion', 'nbv_collectivism.svg'),
  nbv_reciprocal_ethics: nbv('nbv_reciprocal_ethics', 'Reciprocal Ethics', 'NeoBetterValues Reciprocal Ethics Medallion', 'nbv_reciprocal_ethics.svg'),
  nbv_moral_relativism: nbv('nbv_moral_relativism', 'Moral Relativism', 'NeoBetterValues Moral Relativism Medallion', 'nbv_moral_relativism.svg'),
  nbv_moral_absolutism: nbv('nbv_moral_absolutism', 'Moral Absolutism', 'NeoBetterValues Moral Absolutism Medallion', 'nbv_moral_absolutism.svg'),
  nbv_compassionism: nbv('nbv_compassionism', 'Compassionism', 'NeoBetterValues Compassionism Medallion', 'nbv_compassionism.svg'),
  nbv_perfectionism: nbv('nbv_perfectionism', 'Perfectionism', 'NeoBetterValues Perfectionism Medallion', 'nbv_perfectionism.svg'),
  nbv_asceticism: nbv('nbv_asceticism', 'Asceticism', 'NeoBetterValues Asceticism Medallion', 'nbv_asceticism.svg'),
  nbv_contractualism: nbv('nbv_contractualism', 'Contractualism', 'NeoBetterValues Contractualism Medallion', 'nbv_contractualism.svg'),
  nbv_care_ethics: nbv('nbv_care_ethics', 'Care Ethics', 'NeoBetterValues Care Ethics Medallion', 'nbv_care_ethics.svg'),
  nbv_divine_command: nbv('nbv_divine_command', 'Divine Command Ethics', 'NeoBetterValues Divine Command Ethics Medallion', 'nbv_divine_command.svg'),
  nbv_natural_law: nbv('nbv_natural_law', 'Natural Law', 'NeoBetterValues Natural Law Medallion', 'nbv_natural_law.svg'),
  nbv_eudaimonism: nbv('nbv_eudaimonism', 'Eudaimonism', 'NeoBetterValues Eudaimonism Medallion', 'nbv_eudaimonism.svg'),
  nbv_natural_rights: nbv('nbv_natural_rights', 'Natural Rights', 'NeoBetterValues Natural Rights Medallion', 'nbv_natural_rights.svg'),
  nbv_authenticity: nbv('nbv_authenticity', 'Authenticity Ethics', 'NeoBetterValues Authenticity Ethics Medallion', 'nbv_authenticity.svg'),
  nbv_nonviolence: nbv('nbv_nonviolence', 'Nonviolence', 'NeoBetterValues Nonviolence Medallion', 'nbv_nonviolence.svg'),
  nbv_moral_sentimentalism: nbv('nbv_moral_sentimentalism', 'Moral Sentimentalism', 'NeoBetterValues Moral Sentimentalism Medallion', 'nbv_moral_sentimentalism.svg'),
  nbv_honor_ethics: nbv('nbv_honor_ethics', 'Honor Ethics', 'NeoBetterValues Honor Ethics Medallion', 'nbv_honor_ethics.svg'),
  nbv_social_darwinism: nbv('nbv_social_darwinism', 'Social Darwinism', 'NeoBetterValues Social Darwinism Medallion', 'nbv_social_darwinism.svg'),
  nbv_differentiated_freedom: nbv('nbv_differentiated_freedom', 'Differentiated Freedom', 'NeoBetterValues Differentiated Freedom Medallion', 'nbv_differentiated_freedom.svg'),
  nbv_reformism: nbv('nbv_reformism', 'Reformism', 'NeoBetterValues Reformism Medallion', 'nbv_reformism.png'),
  nbv_spontaneous_insurrection: nbv('nbv_spontaneous_insurrection', 'Spontaneous Insurrection', 'NeoBetterValues Spontaneous Insurrection Medallion', 'nbv_spontaneous_insurrection.png'),
  nbv_revolutionary_vanguardism: nbv('nbv_revolutionary_vanguardism', 'Revolutionary Vanguardism', 'NeoBetterValues Revolutionary Vanguardism Medallion', 'nbv_revolutionary_vanguardism.png'),
  nbv_general_strike: nbv('nbv_general_strike', 'General Strike', 'NeoBetterValues General Strike Medallion', 'nbv_general_strike.png'),
  nbv_dual_power: nbv('nbv_dual_power', 'Dual Power', 'NeoBetterValues Dual Power Medallion', 'nbv_dual_power.png'),
  nbv_civil_disobedience: nbv('nbv_civil_disobedience', 'Civil Disobedience', 'NeoBetterValues Civil Disobedience Medallion', 'nbv_civil_disobedience.svg'),
  nbv_guerrilla_warfare: nbv('nbv_guerrilla_warfare', 'Guerrilla Struggle', 'NeoBetterValues Guerrilla Struggle Medallion', 'nbv_guerrilla_warfare.svg'),
  nbv_community_organizing: nbv('nbv_community_organizing', 'Community Organizing', 'NeoBetterValues Community Organizing Medallion', 'nbv_community_organizing.svg'),
  nbv_entryism: nbv('nbv_entryism', 'Entryism', 'NeoBetterValues Entryism Medallion', 'nbv_entryism.svg'),
  nbv_metapolitics: nbv('nbv_metapolitics', 'Metapolitics', 'NeoBetterValues Metapolitics Medallion', 'nbv_metapolitics.svg'),
  nbv_prefigurative_politics: nbv('nbv_prefigurative_politics', 'Prefigurative Politics', 'NeoBetterValues Prefigurative Politics Medallion', 'nbv_prefigurative_politics.svg'),
  nbv_mutual_aid: nbv('nbv_mutual_aid', 'Mutual Aid', 'NeoBetterValues Mutual Aid Medallion', 'nbv_mutual_aid.svg'),
  nbv_trade_unionism: nbv('nbv_trade_unionism', 'Trade Unionism', 'NeoBetterValues Trade Unionism Medallion', 'nbv_trade_unionism.svg'),
  nbv_secession_exit: nbv('nbv_secession_exit', 'Secession and Exit', 'NeoBetterValues Secession and Exit Medallion', 'nbv_secession_exit.svg'),
  nbv_coup_detat: nbv('nbv_coup_detat', "Coup d'État", "NeoBetterValues Coup d'État Medallion", 'nbv_coup_detat.svg'),
  nbv_populist_mobilization: nbv('nbv_populist_mobilization', 'Populist Mobilization', 'NeoBetterValues Populist Mobilization Medallion', 'nbv_populist_mobilization.svg'),
  nbv_acceleration_strategy: nbv('nbv_acceleration_strategy', 'Acceleration Strategy', 'NeoBetterValues Acceleration Strategy Medallion', 'nbv_acceleration_strategy.svg'),
  nbv_strategic_withdrawal: nbv('nbv_strategic_withdrawal', 'Strategic Withdrawal', 'NeoBetterValues Strategic Withdrawal Medallion', 'nbv_strategic_withdrawal.svg'),
  nbv_restorationism: nbv('nbv_restorationism', 'Restorationism', 'NeoBetterValues Restorationism Medallion', 'nbv_restorationism.svg'),
  nbv_mass_party_building: nbv('nbv_mass_party_building', 'Mass Party Building', 'NeoBetterValues Mass Party Building Medallion', 'nbv_mass_party_building.svg'),
  nbv_popular_education: nbv('nbv_popular_education', 'Popular Education', 'NeoBetterValues Popular Education Medallion', 'nbv_popular_education.svg'),
  nbv_agitation_propaganda: nbv('nbv_agitation_propaganda', 'Agitation and Propaganda', 'NeoBetterValues Agitation and Propaganda Medallion', 'nbv_agitation_propaganda.svg'),
  nbv_boycott: nbv('nbv_boycott', 'Boycott and Divestment', 'NeoBetterValues Boycott and Divestment Medallion', 'nbv_boycott.svg'),
  nbv_accelerated_collapse: nbv('nbv_accelerated_collapse', 'Accelerated Collapse', 'NeoBetterValues Accelerated Collapse Medallion', 'nbv_accelerated_collapse.svg'),
  nbv_na: {
    key: 'nbv_na',
    label: 'N/A',
    origin: 'Placeholder medallion for NeoBetterValues entries without an exact matching SVG asset',
    source: 'NeoHyperAxes (Local Placeholder)',
    license: 'CC0',
    file: 'icons/nbv_na.svg',
    style: 'nbv',
    tone: 'full',
    backdropHex: 'transparent',
  },
};

/**
 * Exact 1:1 mapping for all 72 canonical Starter Atoms (verified against ATOMS IDs).
 */
const ATOM_GLYPH_MAP: Readonly<Record<string, string>> = {
  // Sovereignty (6)
  'atom-voluntarism': 'nbv_voluntaryism',
  'atom-constitutionalism': 'nbv_constitutional',
  'atom-unitarism': 'nbv_centralism',
  'atom-anarchism': 'circle_a',
  'atom-integral-statism': 'nbv_ethical_statism',
  'atom-secessionism': 'nbv_confederalism',

  // Polity (4)
  'atom-direct-democratism': 'nbv_referendum_democracy',
  'atom-representative-democratism': 'nbv_representative_democracy',
  'atom-technocratism': 'nbv_technocracy',
  'atom-consensus-democratism': 'nbv_demarchy',

  // Jurisprudence (3)
  'atom-jusnaturalism': 'justice_scales',
  'atom-legal-pluralism': 'nbv_federalism',
  'atom-legal-positivism': 'fasces',

  // Penology (3)
  'atom-restorative-penologism': 'peace_dove',
  'atom-deterrence-penologism': 'nbv_armed_neutrality',
  'atom-retributive-penologism': 'fasces',

  // Property (5)
  'atom-communalism': 'nbv_communalism',
  'atom-social-proprietism': 'nbv_distributism',
  'atom-propertarianism': 'nbv_laissez_faire',
  'atom-georgism': 'nbv_lvt',
  'atom-open-access-commonism': 'nbv_mutualism',

  // Allocation (3)
  'atom-planned-allocativism': 'nbv_state_socialism',
  'atom-dirigism': 'nbv_dirigisme',
  'atom-free-market-catallactism': 'caduceus',

  // Distribution (5)
  'atom-distributive-egalitarianism': 'drei_pfeile',
  'atom-sufficientarianism': 'nbv_rhine_capitalism',
  'atom-entitlement-proprietism': 'nbv_minarchism',
  'atom-universal-welfarism': 'fist_rose',
  'atom-voluntary-fiscalism': 'nbv_counter_economics',

  // Labor (3)
  'atom-post-work-liberationism': 'nbv_futurism',
  'atom-balanced-laborism': 'nbv_guild_socialism',
  'atom-productivism': 'nbv_corporatism',

  // Stratification (3)
  'atom-horizontalism': 'anarchist_flag',
  'atom-meritocratism': 'nbv_meritocracy',
  'atom-hierarchism': 'nbv_oligarchy',

  // Collectivity (3)
  'atom-individualism': 'nbv_egoism',
  'atom-relationalism': 'nbv_communitarianism',
  'atom-organic-holism': 'nbv_corporatism',

  // Territoriality (5)
  'atom-territorial-localism': 'nbv_municipalism',
  'atom-civic-internationalism': 'nbv_civic_nationalism',
  'atom-cosmopolitanism': 'nbv_cosmopolitanism',
  'atom-open-border-mobilityism': 'europe_flag',
  'atom-global-federalism': 'un_emblem',

  // Temporality (3)
  'atom-traditionalism': 'nbv_traditionalism',
  'atom-reformism': 'nbv_progressivism',
  'atom-futurism': 'nbv_futurism',

  // Acculturation (3)
  'atom-cultural-particularism': 'nbv_agrarianism',
  'atom-civic-pluralism': 'nbv_multiculturalism',
  'atom-ethical-universalism': 'nbv_secular_humanism',

  // Coercion (4)
  'atom-pacifism': 'nbv_pacifism',
  'atom-deterrence-realism': 'nbv_realpolitik',
  'atom-martialism': 'nbv_absolute',
  'atom-antimilitarism': 'peace_symbol',

  // Normativity (3)
  'atom-moral-constructivism': 'nbv_postmodernism',
  'atom-moral-proceduralism': 'nbv_ordnungspolitik',
  'atom-moral-realism': 'justice_scales',

  // Axiology (3)
  'atom-consequentialism': 'rutherford_atom',
  'atom-threshold-deontologism': 'yin_yang',
  'atom-deontologism': 'justice_scales',

  // Epistemology (3)
  'atom-fallibilism': 'owl_athena',
  'atom-epistemic-coherentism': 'rutherford_atom',
  'atom-foundationalism': 'owl_athena',

  // Metaphysics (3)
  'atom-physicalism': 'rutherford_atom',
  'atom-dualism': 'yin_yang',
  'atom-idealism': 'ouroboros',

  // Biosphere (4)
  'atom-ecocentrism': 'nbv_environmentalism',
  'atom-ecological-stewardshipism': 'nbv_conservationism',
  'atom-anthropocentrism': 'nbv_prometheanism',
  'atom-degrowthism': 'nbv_primitivism',

  // Embodiment (3)
  'atom-bioconservatism': 'nbv_neoluddism',
  'atom-morphological-autonomism': 'nbv_extropianism',
  'atom-transhumanism': 'nbv_transhumanism',
};

/**
 * Exact glyph overrides for all 78 multi-atom synthesized Values.
 * (All 42 single-atom Values inherit their exact Atom's glyph automatically.)
 */
const VALUE_GLYPH_OVERRIDES: Readonly<Record<string, string>> = {
  // Governance
  'val-polycentric-anarchism': 'nbv_anarchism',
  'val-integral-absolutism': 'nbv_absolute',
  'val-deliberative-consensusism': 'nbv_demarchy',
  'val-confederal-secessionism': 'nbv_confederalism',
  'val-constitutional-positivism': 'nbv_constitutional',
  'val-anarcho-pacifism': 'peace_dove',
  'val-libertarian-communalism': 'nbv_municipalism',
  'val-technocratic-planism': 'nbv_technocracy',
  'val-penal-abolitionism': 'peace_dove',
  'val-liberal-constitutionalism': 'nbv_constitutional',
  'val-council-communalism': 'nbv_councilism',
  'val-technocratic-meritocratism': 'nbv_meritocracy',
  'val-anarcho-syndicalism': 'nbv_syndicalism',
  'val-deliberative-republicanism': 'nbv_representative_democracy',
  'val-green-constitutionalism': 'nbv_conservationism',
  'val-martial-absolutism': 'fasces',

  // Economy
  'val-civic-georgism': 'nbv_lvt',
  'val-democratic-welfarism': 'drei_pfeile',
  'val-voluntary-philanthropism': 'nbv_voluntaryism',
  'val-geo-libertarianism': 'nbv_lvt',
  'val-ecosocialism': 'nbv_environmentalism',
  'val-anarcho-capitalism': 'nbv_voluntaryism',
  'val-market-socialism': 'nbv_market_socialism',
  'val-automated-post-workism': 'nbv_futurism',
  'val-social-democratism': 'drei_pfeile',
  'val-classical-liberalism': 'caduceus',
  'val-hayekian-catallactism': 'nbv_laissez_faire',
  'val-ecological-welfarism': 'nbv_conservationism',
  'val-ordoliberalism': 'nbv_ordnungspolitik',
  'val-civic-georgist-dividendism': 'nbv_lvt',

  // Society
  'val-world-federalism': 'un_emblem',
  'val-borderless-mobilityism': 'europe_flag',
  'val-civic-communitarianism': 'nbv_communitarianism',
  'val-patriotic-traditionalism': 'nbv_civic_nationalism',
  'val-individualist-anarchism': 'nbv_egoism',
  'val-participatory-egalitarianism': 'nbv_referendum_democracy',
  'val-aristocratic-traditionalism': 'fleur_de_lis',
  'val-cosmopolitan-egalitarianism': 'nbv_cosmopolitanism',
  'val-pluralist-internationalism': 'nbv_multiculturalism',
  'val-relational-communalism': 'nbv_communitarianism',
  'val-communal-distributism': 'nbv_distributism',
  'val-liberal-cosmopolitanism': 'nbv_cosmopolitanism',
  'val-exit-first-individualism': 'nbv_counter_economics',
  'val-longtermist-federalism': 'un_emblem',
  'val-paleo-libertarianism': 'nbv_traditionalism',
  'val-integral-holism': 'nbv_ethical_statism',

  // Ethics
  'val-pacifist-disarmamentism': 'peace_symbol',
  'val-kantian-cosmopolitanism': 'nbv_cosmopolitanism',
  'val-deontological-proprietism': 'nbv_minarchism',
  'val-kantian-retributivism': 'fasces',
  'val-utilitarian-welfarism': 'nbv_keynesianism',
  'val-humanist-egalitarianism': 'nbv_secular_humanism',
  'val-stoic-deontologism': 'justice_scales',
  'val-constructivist-pluralism': 'nbv_postmodernism',
  'val-principled-pacifism': 'nbv_pacifism',
  'val-eco-pacifism': 'peace_dove',
  'val-relational-personalism': 'nbv_communitarianism',
  'val-decolonial-pluralism': 'nbv_multiculturalism',
  'val-bayesian-consequentialism': 'rutherford_atom',
  'val-tolstoyan-anarcho-pacifism': 'peace_dove',
  'val-communal-martialism': 'nbv_armed_neutrality',
  'val-cosmopolitan-pacifism': 'peace_dove',

  // Philosophy
  'val-steady-state-ecologism': 'nbv_conservationism',
  'val-ecological-autonomism': 'nbv_environmentalism',
  'val-bioregional-localism': 'nbv_agrarianism',
  'val-hedonic-transhumanism': 'nbv_transhumanism',
  'val-fallibilist-physicalism': 'rutherford_atom',
  'val-platonic-jusnaturalism': 'owl_athena',
  'val-promethean-transhumanism': 'nbv_prometheanism',
  'val-restorative-ecologism': 'nbv_environmentalism',
  'val-extropian-futurism': 'nbv_extropianism',
  'val-bioconservative-traditionalism': 'nbv_neoluddism',
  'val-open-science-commonism': 'rutherford_atom',
  'val-fallibilist-constitutionalism': 'nbv_constitutional',
  'val-egalitarian-transhumanism': 'nbv_technogaianism',
  'val-degrowth-anarchism': 'nbv_primitivism',
  'val-scientific-socialism': 'nbv_socialism',
  'val-ecomodernism': 'nbv_ecomodernism',
};

/**
 * Tailored glyph overrides for specific historical and canonical Ideologies.
 * Every key is verified against live IDEOLOGIES IDs in validateEmblemRegistry().
 */
const IDEOLOGY_GLYPH_OVERRIDES: Readonly<Record<string, string>> = {
  'social-democracy': 'fist_rose',
  'marxism': 'hammer_sickle',
  'leninism': 'hammer_sickle',
  'marxism-leninism': 'hammer_sickle',
  'stalinism': 'hammer_sickle',
  'mao-zedong-thought': 'hammer_sickle',
  'trotskyism': 'red_star',
  'luxemburgism': 'red_star',
  'guevarism': 'red_star',
  'insurrectionary-anarchism': 'circle_a',
  'individualist-anarchism': 'circle_a',
  'platformism': 'circle_a',
  'bakuninism': 'circle_a',
  'european-federalism': 'europe_flag',
  // Governance - Market Libertarian
  'lockean-constitutionalism': 'nbv_constitutional',
  'polycentric-arbitrationism': 'justice_scales',
  'minarchism': 'nbv_minarchism',
  'confederal-kantianism': 'nbv_confederalism',
  'panarchism': 'nbv_anarchism',
  'compact-federalism': 'nbv_federalism',
  'spencerian-liberalism': 'nbv_laissez_faire',
  'jeffersonian-ward-republicanism': 'nbv_agrarianism',
  'natural-law-anarchism': 'circle_a',
  'cantonal-confederalism': 'nbv_confederalism',
  'counter-economic-agorism': 'nbv_counter_economics',
  'libertarian-municipalism': 'nbv_municipalism',
  'social-market-libertarianism': 'nbv_rhine_capitalism',
  'whig-constitutionalism': 'nbv_liberal_conservatism',
  'mutual-defense-associationism': 'nbv_armed_neutrality',
  'geo-libertarianism': 'nbv_lvt',
  'free-city-republicanism': 'nbv_municipalism',

  // Governance - Radical Democratic
  'athenian-sortitionism': 'nbv_demarchy',
  'council-democratism': 'nbv_councilism',
  'deliberative-constitutionalism': 'nbv_constitutional',
  'civic-sovereignism': 'nbv_civic_nationalism',
  'liquid-democratism': 'nbv_digital_democracy',
  'semi-direct-cantonalism': 'nbv_referendum_democracy',
  'democratic-confederalism': 'nbv_municipalism',
  'consensus-pacifism': 'nbv_pacifism',
  'epistemic-sortitionism': 'nbv_demarchy',
  'citizen-jury-republicanism': 'nbv_demarchy',
  'producer-council-syndicalism': 'nbv_syndicalism',
  'open-protocol-democratism': 'nbv_digital_democracy',
  'participatory-budgetism': 'nbv_parecon',
  'cosmopolitan-assemblyism': 'un_emblem',

  // Governance - Civic Republican
  'aristotelian-republicanism': 'owl_athena',
  'ciceronian-republicanism': 'justice_scales',
  'thomistic-constitutionalism': 'nbv_theocracy',
  'burkean-parliamentarianism': 'nbv_liberal_conservatism',
  'balanced-constitutionalism': 'nbv_constitutional',
  'madisonian-federal-republicanism': 'nbv_federalism',
  'harringtonian-agrarian-republicanism': 'nbv_agrarianism',
  'confederal-guild-republicanism': 'nbv_guild_socialism',
  'scottish-commercial-republicanism': 'caduceus',
  'christian-democratism': 'nbv_communitarianism',
  'ordoliberal-constitutionalism': 'nbv_ordnungspolitik',
  'associationist-subsidiarism': 'nbv_distributism',
  'stoic-constitutionalism': 'nbv_constitutional',
  'preservative-reformism': 'nbv_liberal_conservatism',

  // Governance - Technocratic / Authoritarian
  'hobbesian-absolutism': 'nbv_absolute',
  'schmittian-decisionism': 'nbv_autocracy',
  'saint-simonian-technocratism': 'nbv_technocracy',
  'mandarinate-meritocratism': 'nbv_meritocracy',
  'westphalian-realism': 'nbv_realpolitik',
  'kelsenian-legal-positivism': 'justice_scales',
  'developmental-dirigism': 'nbv_dirigisme',
  'cameralist-statism': 'nbv_centralism',
  'hamiltonian-energetic-statism': 'nbv_federalism',
  'performance-meritocratism': 'nbv_meritocracy',
  'cybernetic-systems-statism': 'nbv_technocracy',
  'chinese-legalism': 'fasces',
  'gaullist-presidentialism': 'nbv_centralism',
  'bodinian-absolutism': 'nbv_absolute',
  'executive-plebiscitarianism': 'nbv_autocracy',
  'authoritarian-eco-technocratism': 'nbv_technocracy',

  // Economy - Classical Liberal
  'rothbardian-anarcho-capitalism': 'nbv_voluntaryism',
  'hayekian-liberalism': 'nbv_laissez_faire',
  'misesian-praxeological-liberalism': 'nbv_laissez_faire',
  'chicago-monetarist-liberalism': 'caduceus',
  'objectivism': 'nbv_egoism',
  'paleo-libertarian-covenantism': 'nbv_traditionalism',
  'left-rothbardian-agorism': 'nbv_counter_economics',
  'consequentialist-market-anarchism': 'nbv_anarchism',
  'manchester-free-trade-pacifism': 'peace_dove',
  'neoliberal-cosmopolitanism': 'nbv_cosmopolitanism',
  'free-banking-catallactism': 'caduceus',
  'public-choice-constitutionalism': 'nbv_constitutional',
  'venture-accelerationism': 'nbv_futurism',
  'bastiat-harmonic-liberalism': 'caduceus',
  'single-tax-enterprise-liberalism': 'nbv_lvt',

  // Economy - Mutualist
  'proudhonian-mutualism': 'nbv_mutualism',
  'chestertonian-distributism': 'nbv_distributism',
  'georgist-land-commonism': 'nbv_lvt',
  'freed-market-anti-capitalism': 'nbv_market_socialism',
  'cole-guild-socialism': 'nbv_guild_socialism',
  'ricardian-market-socialism': 'nbv_market_socialism',
  'owenite-cooperative-communalism': 'nbv_communalism',
  'peer-to-peer-commonism': 'nbv_mutualism',
  'solidarity-economism': 'nbv_communitarianism',
  'schumacherian-appropriate-localism': 'nbv_agrarianism',
  'agrarian-credit-cooperativism': 'nbv_agrarianism',
  'stakeholder-codeterminism': 'nbv_corporatism',
  'mutual-banking-federalism': 'nbv_mutualism',

  // Economy - Social Democratic
  'nordic-social-democratism': 'drei_pfeile',
  'property-owning-democratism': 'nbv_distributism',
  'keynesian-social-liberalism': 'nbv_keynesianism',
  'bernsteinian-reformism': 'drei_pfeile',
  'rhine-social-market-capitalism': 'nbv_rhine_capitalism',
  'green-social-democratism': 'nbv_conservationism',
  'fabian-democratic-collectivism': 'fist_rose',
  'beveridgean-welfare-constitutionalism': 'nbv_keynesianism',
  'new-deal-civic-liberalism': 'nbv_keynesianism',
  'meidner-wage-earner-socialism': 'fist_rose',

  // Economy - Marxist
  'kropotkinite-anarcho-communism': 'circle_a',
  'council-communism': 'nbv_councilism',
  'luxemburgist-spontaneist-communism': 'red_star',
  'participatory-planism': 'nbv_parecon',
  'cybernetic-planned-socialism': 'nbv_state_socialism',
  'classical-marxian-socialism': 'nbv_socialism',
  'revolutionary-anarcho-syndicalism': 'nbv_syndicalism',
  'leninist-vanguard-centralism': 'hammer_sickle',
  'permanent-internationalist-socialism': 'red_star',
  'red-green-ecosocialism': 'nbv_environmentalism',
  'self-managed-state-socialism': 'nbv_state_socialism',
  'orthodox-parliamentary-marxism': 'nbv_socialism',
  'blanquist-command-egalitarianism': 'hammer_sickle',

  // Society - Individualist
  'stirnerite-conscious-egoism': 'nbv_egoism',
  'philosophical-anarchism': 'nbv_anarchism',
  'tuckerite-individualist-anarchism': 'nbv_counter_economics',
  'cypherpunk-autonomism': 'nbv_counter_economics',
  'daoist-zen-wu-wei-individualism': 'yin_yang',
  'syncretic-anarchism': 'anarchist_flag',

  // Society - Communitarian
  'sandelian-civic-communitarianism': 'nbv_communitarianism',
  'organic-solidarism': 'nbv_corporatism',
  'neo-confucian-civic-harmonism': 'yin_yang',
  'intergenerational-stewardshipism': 'nbv_conservationism',
  'catholic-subsidiarity-personalism': 'nbv_distributism',
  'constitutional-patriotism': 'nbv_civic_nationalism',

  // Society - Conservative
  'national-conservatism': 'nbv_civic_nationalism',
  'maurrasian-integral-nationalism': 'fasces',
  'paleoconservatism': 'nbv_paleoconservatism',
  'southern-agrarian-localism': 'nbv_agrarianism',
  'national-autarkism': 'nbv_dirigisme',
  'closed-loop-bioregionalism': 'nbv_environmentalism',
  'sovereigntist-nation-statism': 'nbv_civic_nationalism',
  'armed-neutrality-cantonalism': 'nbv_armed_neutrality',
  'red-tory-communitarianism': 'nbv_liberal_conservatism',
  'national-mercantilism': 'nbv_dirigisme',
  'legitimist-crown-regionalism': 'nbv_anarcho_monarchism',
  'ancien-guild-conservatism': 'nbv_feudalism',
  'developmental-sovereignism': 'nbv_dirigisme',

  // Society - Cosmopolitan
  'kantian-perpetual-peace-federalism': 'peace_dove',
  'cosmopolitan-democratism': 'nbv_cosmopolitanism',
  'stoic-cosmopolitanism': 'nbv_cosmopolitanism',
  'world-citizen-cosmopolitanism': 'un_emblem',
  'supranational-functional-federalism': 'europe_flag',
  'proletarian-internationalism': 'red_star',
  'charter-international-legalism': 'un_emblem',
  'no-borders-anarchism': 'circle_a',
  'scientific-humanism': 'nbv_secular_humanism',

  // Ethics - Pacifist
  'gandhian-satyagrahism': 'peace_dove',
  'tolstoyan-non-resistanceism': 'peace_dove',
  'quaker-pacifism': 'peace_symbol',
  'anabaptist-peace-church-pacifism': 'nbv_pacifism',
  'disarmed-diplomatic-neutralism': 'peace_symbol',
  'civilian-defense-syndicalism': 'nbv_syndicalism',

  // Ethics - Deontological & Reactionary
  'thomistic-moral-absolutism': 'nbv_theocracy',
  'chivalric-covenant-feudalism': 'nbv_feudalism',
  'evolian-perennial-traditionalism': 'nbv_reactionaryism',
  'counter-enlightenment-traditionalism': 'nbv_reactionaryism',
  'high-tory-crown-royalism': 'fleur_de_lis',
  'kshatriya-dharmic-traditionalism': 'nbv_theocracy',
  'realpolitik-pragmatism': 'nbv_realpolitik',
  'roman-constitutionalism': 'fasces',

  // Philosophy - Rationalist & Platonist
  'open-society-fallibilism': 'owl_athena',
  'positivism': 'rutherford_atom',
  'scientific-naturalism': 'rutherford_atom',
  'secular-scientific-republicanism': 'nbv_secular_humanism',
  'epistemological-anarchism': 'nbv_anarchism',
  'platonic-ideal-republicanism': 'owl_athena',
  'hegelian-ethical-statism': 'nbv_ethical_statism',
  'spinozism': 'yin_yang',
  'neoplatonism': 'ouroboros',
  'thomism': 'nbv_theocracy',

  // Philosophy - Ecologist & Transhumanist
  'deep-ecologism': 'nbv_environmentalism',
  'social-ecologism': 'nbv_municipalism',
  'convivial-degrowthism': 'nbv_primitivism',
  'earth-first-syndicalism': 'nbv_syndicalism',
  'anarcho-primitivism': 'nbv_primitivism',
  'eco-authoritarianism': 'nbv_autocracy',
  'free-market-environmentalism': 'nbv_conservationism',
  'eco-georgist-commonism': 'nbv_lvt',
  'permaculturalism': 'nbv_agrarianism',
  'solarpunk-futurism': 'nbv_technogaianism',
  'conservative-environmentalism': 'nbv_conservationism',
  'industrial-ecologism': 'nbv_ecomodernism',
  'extropianism': 'nbv_extropianism',
  'democratic-transhumanism': 'nbv_technogaianism',
  'singularitarianism': 'nbv_posthumanism',
  'fully-automated-luxury-communism': 'red_star',
  'thermodynamic-accelerationism': 'nbv_futurism',
  'left-promethean-accelerationism': 'nbv_prometheanism',
  'ai-governance-futurism': 'nbv_technocracy',
  'substrate-independent-mindism': 'nbv_posthumanism',
  'promethean-ecomodernism': 'nbv_ecomodernism',
  'neocameralist-sovereign-corporatism': 'nbv_neocameralism',
  'open-hardware-abundance-anarchism': 'nbv_anarchism',
};

/**
 * Signature default glyph per Ideology Family (covers all 24 families in IDEOLOGY_FAMILIES).
 */
const FAMILY_GLYPH_DEFAULTS: Readonly<Record<string, string>> = {
  // Governance
  'Market Libertarian': 'nbv_minarchism',
  'Radical Democratic': 'nbv_referendum_democracy',
  'Civic Republican': 'nbv_constitutional',
  Technocratic: 'nbv_technocracy',
  Anarchist: 'circle_a',
  Confederal: 'nbv_confederalism',
  Federal: 'nbv_federalism',
  Deliberative: 'nbv_representative_democracy',
  Authoritarian: 'nbv_autocracy',

  // Economy
  'Classical Liberal': 'caduceus',
  Mutualist: 'nbv_mutualism',
  'Social Democratic': 'drei_pfeile',
  Marxist: 'nbv_socialism',
  'Third Position': 'nbv_corporatism',

  // Society
  Individualist: 'nbv_egoism',
  Communitarian: 'nbv_communitarianism',
  Conservative: 'nbv_traditionalism',
  Cosmopolitan: 'nbv_cosmopolitanism',

  // Ethics
  Pacifist: 'nbv_pacifism',
  Deontological: 'justice_scales',
  Utilitarian: 'rutherford_atom',
  Reactionary: 'nbv_reactionaryism',

  // Philosophy
  Rationalist: 'owl_athena',
  Platonist: 'ouroboros',
  Ecologist: 'nbv_environmentalism',
  Transhumanist: 'nbv_transhumanism',
};

/**
 * Ordered from most-specific historical/doctrinal terms to broader terms
 * so e.g. "Guild Socialism" matches guild_socialism rather than fist_rose,
 * and "Legal Positivism" matches justice_scales rather than rutherford_atom.
 */
function inferGlyphFromKeywords(id: string, name: string): string | undefined {
  const txt = `${id} ${name}`.toLowerCase();

  // Specific compound doctrines first
  if (txt.includes('anarcho-syndic')) return 'nbv_syndicalism';
  if (txt.includes('anarcho-commun')) return 'circle_a';
  if (txt.includes('anarcho-capit')) return 'nbv_voluntaryism';
  if (txt.includes('anarcho-primit')) return 'nbv_primitivism';
  if (txt.includes('anarcho-monarch')) return 'nbv_anarcho_monarchism';
  if (txt.includes('guild social') || txt.includes('guild republic')) return 'nbv_guild_socialism';
  if (txt.includes('market social')) return 'nbv_market_socialism';
  if (txt.includes('state social')) return 'nbv_state_socialism';
  if (txt.includes('social market') || txt.includes('rhine')) return 'nbv_rhine_capitalism';
  if (txt.includes('legal positiv') || txt.includes('statutory')) return 'justice_scales';
  if (txt.includes('keynes') || txt.includes('new-deal') || txt.includes('beveridge')) return 'nbv_keynesianism';
  if (txt.includes('ordolib') || txt.includes('ordolo')) return 'nbv_ordnungspolitik';
  if (txt.includes('parecon') || txt.includes('participatory plan') || txt.includes('participatory budget')) return 'nbv_parecon';
  if (txt.includes('neocameral') || txt.includes('cameral')) return 'nbv_neocameralism';
  if (txt.includes('ecomodern') || txt.includes('industrial ecol')) return 'nbv_ecomodernism';
  if (txt.includes('technogai') || txt.includes('solarpunk')) return 'nbv_technogaianism';
  if (txt.includes('armed neutral') || txt.includes('militia')) return 'nbv_armed_neutrality';
  if (txt.includes('counter-econ') || txt.includes('agorism') || txt.includes('cypherpunk')) return 'nbv_counter_economics';
  if (txt.includes('digital democ') || txt.includes('liquid democ') || txt.includes('open-protocol')) return 'nbv_digital_democracy';
  if (txt.includes('council commun') || txt.includes('council democ') || txt.includes('producer-council')) return 'nbv_councilism';
  if (txt.includes('direct democ') || txt.includes('referendum')) return 'nbv_referendum_democracy';
  if (txt.includes('sortit') || txt.includes('demarch') || txt.includes('citizen-jury')) return 'nbv_demarchy';
  if (txt.includes('free-market') || txt.includes('laissez') || txt.includes('austrian') || txt.includes('praxeolog')) return 'nbv_laissez_faire';
  if (txt.includes('georgis') || txt.includes('single-tax') || txt.includes('land-value') || txt.includes('land-common')) return 'nbv_lvt';
  if (txt.includes('distribut') || txt.includes('subsidiar')) return 'nbv_distributism';
  if (txt.includes('municipal')) return 'nbv_municipalism';
  if (txt.includes('world fed') || txt.includes('charter international') || txt.includes('planetary')) return 'un_emblem';
  if (txt.includes('supranational') || txt.includes('europe')) return 'europe_flag';

  // Core historical movements
  if (txt.includes('marx') || txt.includes('lenin') || txt.includes('blanquist')) return 'hammer_sickle';
  if (txt.includes('luxemburg') || txt.includes('trotsky') || txt.includes('proletarian international')) return 'red_star';
  if (txt.includes('social dem') || txt.includes('bernstein') || txt.includes('iron front')) return 'drei_pfeile';
  if (txt.includes('fabian') || txt.includes('meidner') || txt.includes('labour')) return 'fist_rose';
  if (txt.includes('syndical')) return 'nbv_syndicalism';
  if (txt.includes('mutualis') || txt.includes('proudhon') || txt.includes('cooperativ')) return 'nbv_mutualism';
  if (txt.includes('anarch')) return 'circle_a';
  if (txt.includes('minarch')) return 'nbv_minarchism';
  if (txt.includes('voluntary')) return 'nbv_voluntaryism';
  if (txt.includes('dirigis') || txt.includes('mercantil') || txt.includes('autark')) return 'nbv_dirigisme';
  if (txt.includes('corporat')) return 'nbv_corporatism';
  if (txt.includes('meritocr') || txt.includes('mandarinate')) return 'nbv_meritocracy';
  if (txt.includes('egoism') || txt.includes('stirner') || txt.includes('objectivism')) return 'nbv_egoism';

  // Governance, State & Law
  if (txt.includes('constitutional')) return 'nbv_constitutional';
  if (txt.includes('confeder') || txt.includes('canton')) return 'nbv_confederalism';
  if (txt.includes('federal')) return 'nbv_federalism';
  if (txt.includes('centralis') || txt.includes('unitary')) return 'nbv_centralism';
  if (txt.includes('technocr') || txt.includes('epistocr')) return 'nbv_technocracy';
  if (txt.includes('autocr') || txt.includes('decisionis') || txt.includes('plebiscit')) return 'nbv_autocracy';
  if (txt.includes('absolut')) return 'nbv_absolute';
  if (txt.includes('theocr') || txt.includes('thomist') || txt.includes('dharmic')) return 'nbv_theocracy';
  if (txt.includes('royal') || txt.includes('crown') || txt.includes('legitim')) return 'fleur_de_lis';
  if (txt.includes('feudal') || txt.includes('chivalr')) return 'nbv_feudalism';
  if (txt.includes('realpolitik')) return 'nbv_realpolitik';
  if (txt.includes('deontolog') || txt.includes('jusnatural') || txt.includes('natural-law') || txt.includes('natural-rights') || txt.includes('contractual') || txt.includes('rights-')) return 'justice_scales';
  if (txt.includes('retribut') || txt.includes('martial')) return 'fasces';

  // Society, Culture & Peace
  if (txt.includes('pacif') || txt.includes('non-resist') || txt.includes('satyagrah') || txt.includes('ahimsa')) return 'peace_dove';
  if (txt.includes('disarm') || txt.includes('quaker')) return 'peace_symbol';
  if (txt.includes('cosmopolit')) return 'nbv_cosmopolitanism';
  if (txt.includes('multicult') || txt.includes('plurivers') || txt.includes('decolonial')) return 'nbv_multiculturalism';
  if (txt.includes('civic-national') || txt.includes('national-conserv') || txt.includes('patriot')) return 'nbv_civic_nationalism';
  if (txt.includes('communit') || txt.includes('solidar') || txt.includes('parish')) return 'nbv_communitarianism';
  if (txt.includes('reactionar') || txt.includes('counter-enlightenment')) return 'nbv_reactionaryism';
  if (txt.includes('agrarian') || txt.includes('permacult') || txt.includes('homestead')) return 'nbv_agrarianism';
  if (txt.includes('traditional') || txt.includes('paleoconserv')) return 'nbv_traditionalism';
  if (txt.includes('reform') || txt.includes('progressiv')) return 'nbv_progressivism';

  // Ecology & Future
  if (txt.includes('primitiv') || txt.includes('degrowth')) return 'nbv_primitivism';
  if (txt.includes('ludd') || txt.includes('bioconserv')) return 'nbv_neoluddism';
  if (txt.includes('conservat') && (txt.includes('enviro') || txt.includes('ecol'))) return 'nbv_conservationism';
  if (txt.includes('stewardship') || txt.includes('bioregion')) return 'nbv_conservationism';
  if (txt.includes('ecolog') || txt.includes('biocentr') || txt.includes('earth-')) return 'nbv_environmentalism';
  if (txt.includes('extropi')) return 'nbv_extropianism';
  if (txt.includes('posthuman') || txt.includes('singulari') || txt.includes('substrate-independent')) return 'nbv_posthumanism';
  if (txt.includes('transhuman') || txt.includes('morpholog')) return 'nbv_transhumanism';
  if (txt.includes('promethean')) return 'nbv_prometheanism';
  if (txt.includes('futur') || txt.includes('accelerat')) return 'nbv_futurism';

  // Philosophy & Epistemology
  if (txt.includes('secular') || txt.includes('humanism')) return 'nbv_secular_humanism';
  if (txt.includes('postmodern')) return 'nbv_postmodernism';
  if (txt.includes('dao') || txt.includes('zen') || txt.includes('confucian') || txt.includes('spinoz') || txt.includes('dualism')) return 'yin_yang';
  if (txt.includes('neoplaton') || txt.includes('idealism') || txt.includes('perennial')) return 'ouroboros';
  if (txt.includes('physical') || txt.includes('empiric') || txt.includes('scientif') || txt.includes('positiv') || txt.includes('bayesian')) return 'rutherford_atom';
  if (txt.includes('rational') || txt.includes('fallibil') || txt.includes('epistem') || txt.includes('platon') || txt.includes('aristotel') || txt.includes('socratic')) return 'owl_athena';

  return undefined;
}

function resolveGlyph(glyphKey: string): GlyphDef {
  const def = GLYPHS[glyphKey];
  if (def) {
    return def;
  }
  return GLYPHS['justice_scales'];
}

export function getAtomEmblem(atomId: string): EmblemSpec {
  const atom = ATOM_MAP[atomId];
  if (atom?.source === 'nbv') {
    const glyph = resolveGlyph(atom.iconKey && GLYPHS[atom.iconKey] ? atom.iconKey : 'nbv_na');
    return {
      id: atomId,
      kind: 'atom',
      glyphKey: glyph.key,
      title: atom.iconKey && GLYPHS[atom.iconKey] ? glyph.label : atom.name,
      origin: glyph.origin,
      source: glyph.source,
      license: glyph.license,
      src: glyph.file,
      style: glyph.style,
      tone: glyph.tone,
      backdropHex: glyph.backdropHex,
    };
  }
  const glyphKey = ATOM_GLYPH_MAP[atomId] ?? inferGlyphFromKeywords(atomId, atom?.name ?? '') ?? 'nbv_constitutional';
  const glyph = resolveGlyph(glyphKey);
  return {
    id: atomId,
    kind: 'atom',
    glyphKey: glyph.key,
    title: glyph.label,
    origin: glyph.origin,
    source: glyph.source,
    license: glyph.license,
    src: glyph.file,
    style: glyph.style,
    tone: glyph.tone,
    backdropHex: glyph.backdropHex,
  };
}

export function getValueEmblem(valueId: string): EmblemSpec {
  const rule = VALUE_RULE_MAP[valueId];

  if (rule?.source === 'nbv') {
    const glyph = resolveGlyph(rule.iconKey && GLYPHS[rule.iconKey] ? rule.iconKey : 'nbv_na');
    return {
      id: valueId,
      kind: 'value',
      glyphKey: glyph.key,
      title: rule.name,
      origin: glyph.origin,
      source: glyph.source,
      license: glyph.license,
      src: glyph.file,
      style: glyph.style,
      tone: glyph.tone,
      backdropHex: glyph.backdropHex,
    };
  }

  // Single-atom values share the exact same emblem as their Atom
  if (rule && rule.atomIds.length === 1) {
    const atomEmblem = getAtomEmblem(rule.atomIds[0]);
    return {
      ...atomEmblem,
      id: valueId,
      kind: 'value',
      title: rule.name,
    };
  }

  const glyphKey =
    VALUE_GLYPH_OVERRIDES[valueId] ??
    (rule ? inferGlyphFromKeywords(valueId, rule.name) : undefined) ??
    (rule?.atomIds[0] ? ATOM_GLYPH_MAP[rule.atomIds[0]] : undefined) ??
    'nbv_communalism';

  const glyph = resolveGlyph(glyphKey);
  return {
    id: valueId,
    kind: 'value',
    glyphKey: glyph.key,
    title: glyph.label,
    origin: glyph.origin,
    source: glyph.source,
    license: glyph.license,
    src: glyph.file,
    style: glyph.style,
    tone: glyph.tone,
    backdropHex: glyph.backdropHex,
  };
}

export function getIdeologyEmblem(ideologyId: string): EmblemSpec {
  const ideology = IDEOLOGIES.find((i) => i.id === ideologyId);
  if (ORIGINAL_EMBLEM_LABELS[ideologyId]) {
    const glyph = resolveGlyph(originalKey(ideologyId));
    return {
      id: ideologyId,
      kind: 'ideology',
      glyphKey: glyph.key,
      title: glyph.label,
      origin: glyph.origin,
      source: glyph.source,
      license: glyph.license,
      src: glyph.file,
      style: glyph.style,
      tone: glyph.tone,
      backdropHex: glyph.backdropHex,
    };
  }
  const overrideKey = IDEOLOGY_GLYPH_OVERRIDES[ideologyId];
  if (overrideKey) {
    const glyph = resolveGlyph(overrideKey);
    return {
      id: ideologyId,
      kind: 'ideology',
      glyphKey: glyph.key,
      title: glyph.label,
      origin: glyph.origin,
      source: glyph.source,
      license: glyph.license,
      src: glyph.file,
      style: glyph.style,
      tone: glyph.tone,
      backdropHex: glyph.backdropHex,
    };
  }

  if (ideology?.source === 'nbv') {
    const glyph = resolveGlyph(ideology.iconKey && GLYPHS[ideology.iconKey] ? ideology.iconKey : 'nbv_na');
    return {
      id: ideologyId,
      kind: 'ideology',
      glyphKey: glyph.key,
      title: ideology.iconKey && GLYPHS[ideology.iconKey] ? glyph.label : ideology.name,
      origin: glyph.origin,
      source: glyph.source,
      license: glyph.license,
      src: glyph.file,
      style: glyph.style,
      tone: glyph.tone,
      backdropHex: glyph.backdropHex,
    };
  }
  const keywordKey = ideology ? inferGlyphFromKeywords(ideology.id, ideology.name) : undefined;
  if (keywordKey) {
    const glyph = resolveGlyph(keywordKey);
    return {
      id: ideologyId,
      kind: 'ideology',
      glyphKey: glyph.key,
      title: glyph.label,
      origin: glyph.origin,
      source: glyph.source,
      license: glyph.license,
      src: glyph.file,
      style: glyph.style,
      tone: glyph.tone,
      backdropHex: glyph.backdropHex,
    };
  }

  const famKey = ideology?.family ? FAMILY_GLYPH_DEFAULTS[ideology.family] : undefined;
  const glyph = resolveGlyph(famKey ?? 'nbv_constitutional');
  return {
    id: ideologyId,
    kind: 'ideology',
    glyphKey: glyph.key,
    title: glyph.label,
    origin: glyph.origin,
    source: glyph.source,
    license: glyph.license,
    src: glyph.file,
    style: glyph.style,
    tone: glyph.tone,
    backdropHex: glyph.backdropHex,
  };
}

/** Pre-indexed emblem maps for O(1) synchronous rendering. */
export const ATOM_EMBLEMS: ReadonlyMap<string, EmblemSpec> = new Map(
  ATOMS.map((atom) => [atom.id, getAtomEmblem(atom.id)]),
);

export const VALUE_EMBLEMS: ReadonlyMap<string, EmblemSpec> = new Map(
  VALUE_RULES.map((rule) => [rule.id, getValueEmblem(rule.id)]),
);

export const IDEOLOGY_EMBLEMS: ReadonlyMap<string, EmblemSpec> = new Map(
  IDEOLOGIES.map((ideology) => [ideology.id, getIdeologyEmblem(ideology.id)]),
);

/**
 * Strict validation check for test suites and dev diagnostics:
 * verifies 100% coverage, zero dead keys, valid glyph keys, and 100% asset utilization.
 */
export function validateEmblemRegistry(): {
  readonly valid: boolean;
  readonly errors: readonly string[];
  readonly glyphCount: number;
  readonly usedGlyphCount: number;
} {
  const errors: string[] = [];
  const ideologyIds = new Set(IDEOLOGIES.map((i) => i.id));
  const usedGlyphs = new Set<string>();

  for (const [atomId, glyphKey] of Object.entries(ATOM_GLYPH_MAP)) {
    if (!ATOM_MAP[atomId]) errors.push(`Dead ATOM_GLYPH_MAP key: ${atomId}`);
    if (!GLYPHS[glyphKey]) errors.push(`Unknown glyph "${glyphKey}" in ATOM_GLYPH_MAP[${atomId}]`);
  }

  for (const [valId, glyphKey] of Object.entries(VALUE_GLYPH_OVERRIDES)) {
    if (!VALUE_RULE_MAP[valId]) errors.push(`Dead VALUE_GLYPH_OVERRIDES key: ${valId}`);
    if (!GLYPHS[glyphKey]) errors.push(`Unknown glyph "${glyphKey}" in VALUE_GLYPH_OVERRIDES[${valId}]`);
  }

  for (const [idgId, glyphKey] of Object.entries(IDEOLOGY_GLYPH_OVERRIDES)) {
    if (!ideologyIds.has(idgId)) errors.push(`Dead IDEOLOGY_GLYPH_OVERRIDES key: ${idgId}`);
    if (!GLYPHS[glyphKey]) errors.push(`Unknown glyph "${glyphKey}" in IDEOLOGY_GLYPH_OVERRIDES[${idgId}]`);
  }

  for (const atom of ATOMS) {
    if (atom.source !== 'nbv' && !ATOM_GLYPH_MAP[atom.id]) {
      errors.push(`Atom missing explicit ATOM_GLYPH_MAP entry: ${atom.id}`);
    }
    const emb = ATOM_EMBLEMS.get(atom.id);
    if (!emb) errors.push(`Missing emblem for atom ${atom.id}`);
    else if (!emb.src) errors.push(`Empty src for atom ${atom.id}`);
    else usedGlyphs.add(emb.glyphKey);
  }

  for (const rule of VALUE_RULES) {
    const emb = VALUE_EMBLEMS.get(rule.id);
    if (!emb) errors.push(`Missing emblem for value ${rule.id}`);
    else if (!emb.src) errors.push(`Empty src for value ${rule.id}`);
    else usedGlyphs.add(emb.glyphKey);

    if (rule.source !== 'nbv' && rule.atomIds.length === 1) {
      const atomEmb = ATOM_EMBLEMS.get(rule.atomIds[0]);
      if (atomEmb && emb && emb.glyphKey !== atomEmb.glyphKey) {
        errors.push(`Single-atom value ${rule.id} glyph (${emb.glyphKey}) mismatches atom ${rule.atomIds[0]} (${atomEmb.glyphKey})`);
      }
    }
  }

  for (const ideology of IDEOLOGIES) {
    const emb = IDEOLOGY_EMBLEMS.get(ideology.id);
    if (!emb) errors.push(`Missing emblem for ideology ${ideology.id}`);
    else if (!emb.src) errors.push(`Empty src for ideology ${ideology.id}`);
    else usedGlyphs.add(emb.glyphKey);
  }

  const glyphKeys = Object.keys(GLYPHS);
  for (const key of glyphKeys) {
    if (!usedGlyphs.has(key)) {
      errors.push(`Unused glyph file in GLYPHS: ${key}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    glyphCount: glyphKeys.length,
    usedGlyphCount: usedGlyphs.size,
  };
}

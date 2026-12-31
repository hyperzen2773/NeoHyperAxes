import {ATOMS, ATOM_MAP} from './atoms';
import {IDEOLOGIES} from './ideologies';
import {VALUE_RULE_MAP, VALUE_RULES} from './values';

export type EmblemEntityKind = 'atom' | 'value' | 'ideology';
export type EmblemStyle = 'nbv' | 'wikimedia';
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
    source: 'NeoBetterValues (CC BY 4.0)',
    license: 'CC BY 4.0',
    file: `icons/${file}`,
    style: 'nbv',
    tone: 'full',
    backdropHex: 'transparent',
  };
}

/**
 * Registry of 160 historical and community vector emblems:
 * 18 from Wikimedia Commons (Public Domain/CC0) + 141 circular medallions from NeoBetterValues (CC BY 4.0) + 1 N/A fallback medallion.
 * All SVG assets share the unified NeoBetterValues circular medallion frame.
 */
export const GLYPHS: Readonly<Record<string, GlyphDef>> = {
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

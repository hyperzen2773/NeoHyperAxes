import {
  AtomDef,
  AxisGroup,
  AxisId,
  IdeologyCriterion,
  IdeologyDef,
  ValueCondition,
  ValueRule,
} from './models';
import {NBV_IDEOLOGY_DESCRIPTIONS_A} from './nbv-ideology-descriptions-a';
import {NBV_IDEOLOGY_DESCRIPTIONS_B} from './nbv-ideology-descriptions-b';
import {NBV_VALUE_DESCRIPTIONS, NBV_VALUE_NAMES} from './nbv-value-translations';

const NBV_IDEOLOGY_DESCRIPTIONS: Readonly<Record<string, string>> = {
  ...NBV_IDEOLOGY_DESCRIPTIONS_A,
  ...NBV_IDEOLOGY_DESCRIPTIONS_B,
};

export type NbvCategory =
  | 'economics'
  | 'resource_management'
  | 'culture'
  | 'authority'
  | 'nation'
  | 'foreign'
  | 'technology'
  | 'social_control'
  | 'territorial_organization'
  | 'philosophical_values'
  | 'ethical_values'
  | 'praxis_ideologies';

/** Verbatim category keys from NeoBetterValues data.js. */
export const NBV_CATEGORIES: readonly NbvCategory[] = [
  'economics',
  'resource_management',
  'culture',
  'authority',
  'nation',
  'foreign',
  'technology',
  'social_control',
  'territorial_organization',
  'philosophical_values',
  'ethical_values',
  'praxis_ideologies',
];

export const NBV_CATEGORY_TITLES: Readonly<Record<NbvCategory, string>> = {
  economics: 'Economics',
  resource_management: 'Resource Management',
  culture: 'Culture',
  authority: 'Authority',
  nation: 'Nation',
  foreign: 'Foreign Policy',
  technology: 'Technology',
  social_control: 'Social Control',
  territorial_organization: 'Territorial Organization',
  philosophical_values: 'Philosophical Values',
  ethical_values: 'Ethical Values',
  praxis_ideologies: 'Praxis Ideologies',
};

/** Maps NeoBetterValues's 12 categories onto NeoHyperAxes's 5 AxisGroups. */
export const NBV_CATEGORY_TO_GROUP: Readonly<Record<NbvCategory, AxisGroup>> = {
  economics: 'Economy',
  resource_management: 'Economy',
  culture: 'Society',
  authority: 'Governance',
  nation: 'Society',
  foreign: 'Society',
  technology: 'Philosophy',
  social_control: 'Governance',
  territorial_organization: 'Governance',
  philosophical_values: 'Philosophy',
  ethical_values: 'Ethics',
  praxis_ideologies: 'Governance',
};

/** Verbatim icon credits from NeoBetterValues data.js. */
export const NBV_ICON_CREDITS: Readonly<Record<string, string>> = {
  traditional_progressivism: '@k.6746 (Discord)',
};

/** Verbatim 16 ideology group names from NeoBetterValues data.js. */
export const NBV_IDEOLOGY_GROUPS: readonly string[] = [
  'Third Position',
  'Reactionary',
  'Conservative',
  'Centrist',
  'Centre-Left',
  'Liberal',
  'Socialist',
  'Marxist',
  'Left-Libertarian',
  'Centre-Libertarian',
  'Right-Libertarian',
  'Left-Anarchist',
  'Centre-Anarchist',
  'Right-Anarchist',
  'Accelerationist',
  'Dystopian',
];

type NbvValueTuple = readonly [key: string, catIdx: number, iconKey?: string];
type NbvIdeologyTuple = readonly [
  name: string,
  groupIdx: number,
  colorHex: string,
  valueIndices: readonly number[],
  iconKey?: string,
];

/** Exact 336 values from NeoBetterValues data.js (index-stable for NBV_IDEOLOGY_TUPLES). */
const NBV_VALUE_TUPLES: readonly NbvValueTuple[] = [
  ['social_market', 0, 'nbv_social_market'],
  ['rhine_capitalism', 0, 'nbv_rhine_capitalism'],
  ['paternalistic_capitalism', 0, 'nbv_paternalistic_capitalism'],
  ['social_solidarity_economy', 0, 'nbv_social_solidarity_economy'],
  ['ordnungspolitik', 0, 'nbv_ordnungspolitik'],
  ['residualism', 0, 'nbv_residualism'],
  ['basic_income_capitalism', 0, 'nbv_basic_income_capitalism'],
  ['laissez_faire', 0, 'nbv_laissez_faire'],
  ['state_capitalism', 0, 'nbv_state_capitalism'],
  ['state_socialism', 0, 'nbv_state_socialism'],
  ['dirigisme', 0, 'nbv_dirigisme'],
  ['keynesianism', 0, 'nbv_keynesianism'],
  ['third_way', 0, 'nbv_third_way'],
  ['neo_corporatism', 0, 'nbv_neo_corporatism'],
  ['corporatism', 0, 'nbv_corporatism'],
  ['social_corporatism', 0, 'nbv_social_corporatism'],
  ['yellow_socialism', 0, 'nbv_yellow_socialism'],
  ['mutualism', 0, 'nbv_mutualism'],
  ['guild_socialism', 0, 'nbv_guild_socialism'],
  ['syndicalism', 0, 'nbv_syndicalism'],
  ['market_socialism', 0, 'nbv_market_socialism'],
  ['free_socialism', 0, 'nbv_free_socialism'],
  ['communization', 0, 'nbv_communization'],
  ['utopian_socialism', 0, 'nbv_utopian_socialism'],
  ['mutual_distributism', 0, 'nbv_mutual_distributism'],
  ['social_distributism', 0, 'nbv_social_distributism'],
  ['agrarian_socialism', 0, 'nbv_agrarian_socialism'],
  ['distributism', 0, 'nbv_distributism'],
  ['feudalism', 0, 'nbv_feudalism'],
  ['cameralism', 0, 'nbv_cameralism'],
  ['free_market_distributism', 0, 'nbv_free_market_distributism'],
  ['parecon', 0, 'nbv_parecon'],
  ['corporatocracy', 0, 'nbv_corporatocracy'],
  ['proprietary_corporatism', 0],
  ['cybernetic_socialism', 0, 'nbv_cybernetic_socialism'],
  ['ghent_system', 0, 'nbv_ghent_system'],
  ['islamic_economics', 0, 'nbv_islamic_economics'],
  ['gift_economy', 0, 'nbv_gift_economy'],
  ['energy_accounting', 0, 'nbv_energy_accounting'],
  ['stakeholder_capitalism', 0, 'nbv_stakeholder_capitalism'],
  ['slavery_system', 0, 'nbv_slavery_system'],
  ['developmentalism', 0, 'nbv_developmentalism'],
  ['kleptocracy', 0, 'nbv_kleptocracy'],
  ['plutocracy', 0, 'nbv_plutocracy'],
  ['technofeudalism', 0, 'nbv_technofeudalism'],
  ['hyperconsumerism', 0, 'nbv_hyperconsumerism'],
  ['austrian_economics', 0, 'nbv_austrian_economics'],
  ['modern_monetary_theory', 0, 'nbv_modern_monetary_theory'],
  ['council_planning', 0, 'nbv_council_planning'],
  ['cyber_council_planning', 0, 'nbv_cyber_council_planning'],
  ['command_economy', 0, 'nbv_command_economy'],
  ['state_ownership_of_wealth', 0, 'nbv_state_ownership_of_wealth'],
  ['enterprise_management_committees', 0, 'nbv_enterprise_management_committees'],
  ['Voluntaryism', 1, 'nbv_voluntaryism'],
  ['lvt', 1, 'nbv_lvt'],
  ['mixed_lvt', 1],
  ['tariff_funding', 1],
  ['fair_tax', 1],
  ['flat_taxation', 1],
  ['Progressive_Taxation', 1],
  ['Confiscatory_Taxation', 1],
  ['collective_distribution', 1],
  ['regressive_taxation', 1],
  ['state_enterprise_revenue', 1],
  ['wealth_tax', 1],
  ['ubi_dividend', 1],
  ['sovereign_wealth_fund', 1],
  ['tripartite_taxation', 1],
  ['single_state_bank', 1],
  ['postmodernism', 2, 'nbv_postmodernism'],
  ['civil_liberalism', 2, 'nbv_civil_liberalism'],
  ['progressivism', 2, 'nbv_progressivism'],
  ['traditional_progressivism', 2],
  ['social_progressivism', 2, 'nbv_social_progressivism'],
  ['conservative_liberalism', 2, 'nbv_conservative_liberalism'],
  ['liberal_conservatism', 2, 'nbv_liberal_conservatism'],
  ['progressive_conservatism', 2, 'nbv_progressive_conservatism'],
  ['conservatism', 2, 'nbv_conservatism'],
  ['traditionalist_conservatism', 2, 'nbv_traditionalist_conservatism'],
  ['reactionaryism', 2, 'nbv_reactionaryism'],
  ['paleoconservatism', 2, 'nbv_paleoconservatism'],
  ['neoreactionaryism', 2, 'nbv_neoreactionaryism'],
  ['religious_traditionalism', 2, 'nbv_religious_traditionalism'],
  ['perennial_traditionalism', 2, 'nbv_perennial_traditionalism'],
  ['reactionary_modernism', 2, 'nbv_reactionary_modernism'],
  ['alternative_modernism', 2, 'nbv_alternative_modernism'],
  ['secular_humanism', 2, 'nbv_secular_humanism'],
  ['amoralism', 2, 'nbv_amoralism'],
  ['libertinism', 2, 'nbv_libertinism'],
  ['puritanism', 2, 'nbv_puritanism'],
  ['folk_traditionalism', 2, 'nbv_folk_traditionalism'],
  ['futurism', 2, 'nbv_futurism'],
  ['theocracy', 3, 'nbv_theocracy'],
  ['absolute', 3, 'nbv_absolute'],
  ['religious_authoritarianism', 3, 'nbv_religious_authoritarianism'],
  ['autocracy', 3, 'nbv_autocracy'],
  ['anarchism', 3, 'nbv_anarchism'],
  ['partocracy', 3, 'nbv_partocracy'],
  ['parliamentary_democracy', 3, 'nbv_parliamentary_democracy'],
  ['presidential_democracy', 3, 'nbv_presidential_democracy'],
  ['semi_presidential_democracy', 3, 'nbv_semi_presidential_democracy'],
  ['referendum_democracy', 3, 'nbv_referendum_democracy'],
  ['councilism', 3, 'nbv_councilism'],
  ['communalism', 3, 'nbv_communalism'],
  ['digital_democracy', 3, 'nbv_digital_democracy'],
  ['constitutional', 3, 'nbv_constitutional'],
  ['minarchism', 3, 'nbv_minarchism'],
  ['meritocracy', 3, 'nbv_meritocracy'],
  ['technocracy', 3, 'nbv_technocracy'],
  ['stratocracy', 3, 'nbv_stratocracy'],
  ['aristocracy', 3, 'nbv_aristocracy'],
  ['anarcho_monarchism', 3, 'nbv_anarcho_monarchism'],
  ['neocameralism', 3, 'nbv_neocameralism'],
  ['syndicracy', 3, 'nbv_syndicracy'],
  ['demarchy', 3, 'nbv_demarchy'],
  ['polycentrism', 3, 'nbv_polycentrism'],
  ['oligarchy', 3, 'nbv_oligarchy'],
  ['semi_constitutional', 3, 'nbv_semi_constitutional'],
  ['ochlocracy', 3, 'nbv_ochlocracy'],
  ['epistocracy', 3, 'nbv_epistocracy'],
  ['kritarchy', 3, 'nbv_kritarchy'],
  ['elective_monarchy', 3, 'nbv_elective_monarchy'],
  ['participatory_democracy', 3, 'nbv_participatory_democracy'],
  ['kakistocracy', 3, 'nbv_kakistocracy'],
  ['gerontocracy', 3, 'nbv_gerontocracy'],
  ['elective_dictatorship', 3, 'nbv_elective_dictatorship'],
  ['organic_state', 3, 'nbv_organic_state'],
  ['hierocracy', 3, 'nbv_hierocracy'],
  ['appointed_councils', 3, 'nbv_appointed_councils'],
  ['Cosmopolitanism', 4, 'nbv_cosmopolitanism'],
  ['civic_nationalism', 4, 'nbv_civic_nationalism'],
  ['cultural_nationalism', 4],
  ['religious_nationalism', 4],
  ['ethnic_nationalism', 4],
  ['pan_nationalism', 4],
  ['racial_nationalism', 4],
  ['Tribalism', 4],
  ['egoism', 4, 'nbv_egoism'],
  ['communitarianism', 4, 'nbv_communitarianism'],
  ['romantic_nationalism', 4],
  ['civilizationism', 4],
  ['multiculturalism', 4, 'nbv_multiculturalism'],
  ['constitutional_patriotism', 4],
  ['localism', 4],
  ['assimilationism', 4],
  ['dynastic_loyalty', 4],
  ['liberal_nationalism', 4],
  ['regional_nationalism', 4],
  ['linguistic_nationalism', 4],
  ['ultra_nationalism', 4],
  ['patriotic_nationalism', 4],
  ['economic_nationalism', 4],
  ['state_nationalism', 4],
  ['heritage_nationalism', 4],
  ['green_nationalism', 4],
  ['organic_nationalism', 4],
  ['class_nationalism', 4],
  ['Isolationism', 5],
  ['Non_Interventionism', 5],
  ['Realpolitik', 5, 'nbv_realpolitik'],
  ['Imperialism', 5],
  ['Interventionism', 5],
  ['Globalism', 5],
  ['armed_neutrality', 5, 'nbv_armed_neutrality'],
  ['Internationalism', 5],
  ['alter_globalism', 5],
  ['irredentism', 5],
  ['pacifism', 5, 'nbv_pacifism'],
  ['mercantilism', 5],
  ['non_alignment', 5],
  ['collective_security', 5],
  ['autarky', 5],
  ['primitivism', 6, 'nbv_primitivism'],
  ['neoluddism', 6, 'nbv_neoluddism'],
  ['agrarianism', 6, 'nbv_agrarianism'],
  ['conservationism', 6, 'nbv_conservationism'],
  ['environmentalism', 6, 'nbv_environmentalism'],
  ['instrumentalism', 6],
  ['industrialism', 6],
  ['post_industrialism', 6],
  ['ecomodernism', 6, 'nbv_ecomodernism'],
  ['technogaianism', 6, 'nbv_technogaianism'],
  ['prometheanism', 6, 'nbv_prometheanism'],
  ['technocapitalism', 6],
  ['extropianism', 6, 'nbv_extropianism'],
  ['techno_fatalism', 6],
  ['transhumanism', 6, 'nbv_transhumanism'],
  ['posthumanism', 6, 'nbv_posthumanism'],
  ['convivialism', 6],
  ['appropriate_technology', 6],
  ['open_source_commons', 6],
  ['degrowth', 6],
  ['meliorism', 6],
  ['civil_libertarianism', 7],
  ['permissivism', 7],
  ['civic_paternalism', 7],
  ['legal_moralism', 7],
  ['securitism', 7],
  ['disciplinarianism', 7],
  ['regimentalism', 7],
  ['totalism', 7],
  ['retributivism', 7],
  ['reputationalism', 7],
  ['rehabilitationism', 7],
  ['harm_reduction', 7],
  ['zero_tolerance', 7],
  ['managerialism', 7],
  ['natural_hierarchy', 7],
  ['corporate_order', 7],
  ['education_for_production', 7],
  ['youth_labour_houses', 7],
  ['popular_militia', 7],
  ['municipalism', 8, 'nbv_municipalism'],
  ['confederalism', 8, 'nbv_confederalism'],
  ['federalism', 8, 'nbv_federalism'],
  ['regionalism', 8],
  ['centralism', 8, 'nbv_centralism'],
  ['hypercentralism', 8],
  ['subsidiarity', 8],
  ['suzerainty', 8],
  ['anti_organizationalism', 8],
  ['patchwork', 8],
  ['city_state', 8],
  ['bioregionalism', 8],
  ['supranational_union', 8],
  ['stoicism', 9],
  ['epicureanism', 9],
  ['existentialism', 9],
  ['absurdism', 9],
  ['nihilism', 9],
  ['pragmatism', 9],
  ['rationalism', 9],
  ['humanism', 9],
  ['materialism', 9],
  ['idealism', 9],
  ['empiricism', 9],
  ['kantianism', 9],
  ['nietzscheanism', 9],
  ['german_idealism', 9],
  ['actual_idealism', 9],
  ['spinozism', 9],
  ['machiavellianism', 9],
  ['hegelianism', 9],
  ['rousseauianism', 9],
  ['platonism', 9],
  ['aristotelianism', 9],
  ['fichteanism', 9],
  ['cynicism', 9],
  ['relativism', 9],
  ['solipsism', 9],
  ['fatalism', 9],
  ['determinism', 9],
  ['skepticism', 9],
  ['confucianism', 9],
  ['daoism', 9],
  ['legalism', 9],
  ['thomism', 9],
  ['hobbesianism', 9],
  ['lockeanism', 9],
  ['positivism', 9],
  ['phenomenology', 9],
  ['dialectical_materialism', 9],
  ['transcendentalism', 9],
  ['objectivism', 9],
  ['stirnerism', 9],
  ['pantheism', 9],
  ['buddhism', 9],
  ['mohism', 9],
  ['ubuntu', 9],
  ['pessimism', 9],
  ['perennialism', 9],
  ['personalism', 9],
  ['gnosticism', 9],
  ['naturalism', 9],
  ['cartesianism', 9],
  ['humeanism', 9],
  ['burkeanism', 9],
  ['obscurantism', 9],
  ['dilettantism', 9],
  ['augustinianism', 9],
  ['organicism', 9],
  ['metaphysical_statism', 9],
  ['hedonism', 10],
  ['utilitarianism', 10],
  ['ethical_egoism', 10],
  ['ethical_statism', 10, 'nbv_ethical_statism'],
  ['deontology', 10],
  ['virtue_ethics', 10],
  ['altruism', 10],
  ['collectivism', 10],
  ['individualism', 10],
  ['reciprocal_ethics', 10],
  ['consequentialism', 10],
  ['moral_relativism', 10],
  ['moral_absolutism', 10],
  ['compassionism', 10],
  ['perfectionism', 10],
  ['asceticism', 10],
  ['contractualism', 10],
  ['care_ethics', 10],
  ['divine_command', 10],
  ['natural_law', 10],
  ['eudaimonism', 10],
  ['natural_rights', 10],
  ['ecocentrism', 10],
  ['authenticity', 10],
  ['nonviolence', 10],
  ['moral_sentimentalism', 10],
  ['honor_ethics', 10],
  ['social_darwinism', 10],
  ['differentiated_freedom', 10],
  ['reformism', 11],
  ['spontaneous_insurrection', 11],
  ['revolutionary_vanguardism', 11],
  ['general_strike', 11],
  ['dual_power', 11],
  ['counter_economics', 11, 'nbv_counter_economics'],
  ['civil_disobedience', 11],
  ['guerrilla_warfare', 11],
  ['community_organizing', 11],
  ['entryism', 11],
  ['metapolitics', 11],
  ['prefigurative_politics', 11],
  ['mutual_aid', 11],
  ['trade_unionism', 11],
  ['secession_exit', 11],
  ['coup_detat', 11],
  ['populist_mobilization', 11],
  ['acceleration_strategy', 11],
  ['strategic_withdrawal', 11],
  ['restorationism', 11],
  ['mass_party_building', 11],
  ['popular_education', 11],
  ['agitation_propaganda', 11],
  ['boycott', 11],
  ['accelerated_collapse', 11],
];

/** Exact 410 ideologies from NeoBetterValues data.js (verbatim, unfiltered). */
const NBV_IDEOLOGY_TUPLES: readonly NbvIdeologyTuple[] = [
  ['National Syndicalism', 0, '#372f53', [19, 33, 84, 85, 113, 285, 289, 139, 149, 151, 199, 216, 233, 313, 324, 314]],
  ['Brazilian Integralism', 0, '#253f50', [14, 82, 94, 131, 149, 151, 198, 216, 234, 285, 289, 327, 333]],
  ['Italian Fascism', 0, '#663718', [14, 33, 84, 85, 285, 289, 139, 149, 151, 160, 178, 200, 199, 216, 234, 238, 242, 239, 327, 313]],
  ['Evolianism', 0, '#3c2e4b', [28, 83, 110, 140, 149, 151, 160, 185, 198, 234, 225, 237, 244, 250, 270, 272, 287, 297, 294, 305, 308, 321, 329]],
  ['Futurism', 0, '#2b314e', [14, 91, 85, 108, 139, 149, 151, 160, 182, 234, 237, 296, 333, 312], 'nbv_futurism'],
  ['National-Socialism', 0, '#2B2B2B', [10, 8, 14, 40, 84, 85, 285, 289, 134, 135, 149, 151, 160, 178, 200, 217, 216, 233, 331, 327, 333]],
  ['Agrarian Fascism', 0, '#1f421c', [26, 78, 95, 285, 139, 149, 151, 174, 198, 234, 327]],
  ['Strasserism', 0, '#3f1e1e', [18, 15, 33, 84, 285, 135, 133, 149, 151, 178, 199, 216, 234, 331, 327]],
  ['Falangism', 0, '#4a1c1c', [16, 14, 78, 285, 287, 139, 149, 151, 160, 199, 216, 234, 313, 327]],
  ['Sansepolcrismo', 0, '#59331e', [14, 15, 85, 91, 95, 130, 139, 160, 178, 234, 239, 285, 289, 333, 313]],
  ['Ecofascism', 0, '#1b381e', [10, 40, 79, 285, 133, 149, 151, 157, 175, 172, 200, 234, 327, 329]],
  ['Sorelianism', 0, '#4a2424', [19, 33, 85, 285, 131, 149, 151, 159, 234, 237, 314]],
  ['Legionarianism', 0, '#183820', [14, 15, 82, 94, 132, 139, 149, 151, 199, 216, 234, 285, 289, 327, 313]],
  ['Peronism', 0, '#23506e', [10, 15, 40, 59, 76, 131, 130, 149, 151, 158, 195, 230, 289, 291, 327, 324]],
  ['Techno-Fascism', 0, '#2b2e53', [14, 84, 285, 131, 149, 151, 160, 186, 234, 328, 327]],
  ['National Solidarity', 0, '#4f2b38', [16, 84, 95, 131, 149, 151, 160, 234, 285, 289, 331]],
  ['Clerical Fascism', 0, '#58542c', [14, 82, 94, 132, 149, 151, 160, 159, 196, 198, 199, 216, 234, 285, 289, 327]],
  ['Rexism', 0, '#461b2e', [14, 82, 94, 132, 149, 151, 163, 234, 285, 289, 327, 331]],
  ["Ba'athism", 0, '#1e4d2b', [8, 40, 63, 59, 85, 95, 134, 149, 151, 160, 233, 289, 285, 313, 326]],
  ['Cosmist Vanguardism', 0, '#36214f', [8, 40, 85, 285, 134, 149, 151, 184, 234, 244, 313, 321]],
  ['Duginism', 0, '#3d1833', [14, 83, 95, 140, 149, 151, 160, 196, 234, 244, 270, 272, 285, 289, 321]],
  ['Fiumanism', 0, '#542238', [15, 85, 84, 95, 285, 139, 149, 151, 158, 194, 234, 239, 313]],
  ['National Reedification', 0, '#1e4638', [10, 8, 40, 59, 78, 77, 108, 131, 149, 151, 163, 159, 178, 198, 196, 216, 234, 239, 285, 289, 327]],
  ['Social Nationalism', 0, '#592834', [1, 0, 40, 59, 55, 78, 82, 98, 97, 131, 132, 149, 151, 156, 159, 178, 196, 216, 234, 246, 285, 289, 327]],
  ['Ethnocacerismo', 0, '#6b1d1d', [9, 26, 61, 79, 78, 109, 135, 133, 149, 151, 160, 159, 178, 177, 199, 216, 234, 285, 289, 327]],
  ['National Primitivism', 0, '#2b3d1f', [14, 27, 61, 79, 83, 90, 95, 285, 304, 133, 136, 149, 151, 157, 172, 199, 198, 216, 215, 234, 243, 329]],
  ['Social-Bonapartism', 0, '#1f3a60', [10, 40, 59, 85, 84, 76, 95, 130, 131, 149, 151, 160, 178, 195, 216, 234, 241, 285, 289, 327, 326]],
  ['Tridemism', 0, '#002b80', [10, 40, 54, 55, 107, 130, 149, 151, 159, 195, 216, 234, 285, 289, 311]],
  ['Nationalist Kemalism', 0, '#5c2020', [10, 14, 8, 40, 41, 59, 58, 77, 84, 76, 97, 95, 285, 133, 131, 149, 151, 159, 157, 178, 198, 199, 197, 216, 234, 246, 313]],
  ['National Collectivism', 0, '#421212', [9, 61, 84, 285, 133, 149, 151, 157, 177, 178, 200, 217, 216, 234, 246, 331, 327]],
  ['Nazi-Maoism', 0, '#7a1a1a', [26, 61, 84, 95, 285, 135, 149, 151, 165, 177, 178, 200, 199, 216, 234, 313]],
  ['Savinkovism', 0, '#5c3317', [10, 14, 40, 59, 84, 95, 139, 149, 151, 160, 166, 178, 199, 216, 234, 285, 289, 313]],
  ['Mosleyism', 0, '#1a1a36', [14, 84, 113, 285, 140, 149, 151, 160, 168, 178, 199, 216, 234, 327, 333]],
  ['Revolutionary Nationalism', 0, '#59202c', [18, 19, 20, 26, 61, 59, 60, 85, 73, 71, 113, 102, 101, 103, 134, 131, 133, 139, 149, 151, 156, 165, 164, 166, 202, 195, 198, 199, 197, 218, 212, 213, 214, 215, 234, 246, 285, 289, 313]],
  ['Volkism', 1, '#3b1515', [26, 28, 79, 90, 95, 139, 133, 153, 174, 196, 225, 238, 246, 287, 294, 321]],
  ['Optimateism', 1, '#21273d', [28, 29, 62, 78, 110, 160, 196, 225, 237, 244, 287, 294, 308, 321, 153]],
  ['Integralism', 1, '#63a9c5', [25, 27, 14, 82, 94, 138, 153, 215, 216, 218, 225, 256, 279, 287, 294, 300, 301, 320, 321]],
  ['National Capitalism', 1, '#77632a', [7, 40, 56, 79, 95, 131, 153, 160, 225, 287, 294, 311]],
  ['Carlism', 1, '#822424', [27, 14, 82, 93, 121, 132, 153, 196, 215, 214, 225, 256, 287, 294, 300, 301, 308, 330]],
  ['Autocratic Monarchism', 1, '#1d233d', [29, 28, 10, 8, 40, 78, 93, 121, 131, 153, 159, 178, 177, 225, 241, 257, 287, 294, 308, 330]],
  ['Theocratic Distributism', 1, '#634727', [27, 82, 89, 92, 138, 153, 157, 225, 245, 256, 279, 287, 294, 300, 321]],
  ['Reactionary Feudalism', 1, '#2c1c38', [28, 62, 79, 110, 131, 153, 157, 196, 225, 287, 294, 330, 325]],
  ['Neo-Absolutism', 1, '#1a1e36', [8, 40, 81, 93, 131, 153, 159, 225, 241, 257, 287, 294, 308, 330]],
  ['Aristocratic Cameralism', 1, '#2f3825', [29, 79, 110, 131, 153, 157, 63, 225, 237, 244, 287, 294, 308, 325, 222]],
  ['Feudal Monarchism', 1, '#2a2d47', [28, 82, 78, 93, 121, 131, 153, 158, 157, 163, 173, 219, 225, 287, 294, 330]],
  ['Clerical Monarchism', 1, '#442b57', [29, 82, 117, 132, 153, 158, 225, 256, 279, 287, 294, 300, 330]],
  ['Developmental Theocracy', 1, '#614e2d', [12, 40, 78, 92, 132, 153, 178, 225, 287, 294, 311]],
  ['Classical Eurasianism', 1, '#263e36', [10, 40, 78, 107, 140, 153, 159, 198, 214, 219, 225, 244, 270, 287, 294, 321]],
  ['Mladorossism', 1, '#1c2e47', [9, 78, 82, 93, 140, 153, 199, 225, 287, 294, 330]],
  ['National Social Capitalism', 1, '#635324', [0, 1, 40, 59, 55, 79, 78, 95, 98, 133, 153, 157, 159, 178, 196, 198, 216, 225, 287, 294, 311]],
  ['Right-State Liberalism', 1, '#3b5675', [7, 40, 58, 71, 70, 95, 135, 140, 153, 160, 186, 178, 198, 199, 217, 216, 225, 238, 242, 287, 294, 311]],
  ['Monarquia Syndicalista', 1, '#1b4370', [19, 59, 82, 105, 117, 131, 153, 158, 198, 215, 218, 225, 287, 294, 330]],
  ['Serenissimism', 1, '#7d1d2b', [29, 14, 56, 78, 110, 121, 138, 153, 168, 196, 219, 222, 225, 287, 294, 325, 330]],
  ['National Conservatism', 2, '#002366', [5, 40, 59, 77, 78, 98, 131, 144, 150, 153, 152, 159, 196, 216, 214, 215, 230, 276, 287, 291, 311, 321]],
  ['Paleoconservatism', 2, '#442d52', [27, 30, 10, 29, 2, 5, 40, 56, 58, 80, 89, 98, 131, 150, 153, 152, 157, 196, 230, 245, 269, 276, 287, 291, 301, 321], 'nbv_paleoconservatism'],
  ['Neoconservatism', 2, '#25257a', [5, 40, 75, 76, 74, 98, 130, 140, 150, 153, 152, 161, 230, 242, 241, 287, 291, 311, 320]],
  ['Mesoconservatism', 2, '#3c1e5f', [5, 40, 78, 77, 98, 130, 150, 153, 152, 161, 196, 230, 252, 269, 275, 276, 287, 291, 307, 311]],
  ['Red Toryism', 2, '#5e345e', [2, 25, 40, 59, 78, 90, 72, 105, 131, 143, 150, 153, 152, 158, 230, 245, 276, 287, 291, 319, 311]],
  ['Green Conservatism', 2, '#284f37', [0, 40, 77, 78, 98, 131, 138, 150, 153, 152, 175, 230, 265, 287, 291, 304, 311]],
  ['Clerical Conservatism', 2, '#3e386e', [2, 40, 82, 89, 98, 132, 150, 153, 152, 158, 196, 230, 256, 279, 287, 291, 300, 321, 311]],
  ['Gaullism', 2, '#1c3866', [10, 40, 77, 85, 100, 131, 144, 150, 153, 152, 163, 169, 195, 216, 230, 287, 291, 327, 311]],
  ['Free-Market Conservatism', 2, '#2b4d7a', [7, 40, 58, 56, 57, 77, 98, 130, 150, 153, 152, 159, 196, 193, 214, 216, 215, 230, 258, 263, 287, 291, 311]],
  ['Agrarian Conservatism', 2, '#4d4a27', [27, 77, 78, 90, 98, 138, 150, 153, 152, 174, 230, 287, 291, 311]],
  ['Liberal Toryism', 2, '#206095', [11, 40, 76, 98, 105, 131, 150, 153, 152, 162, 195, 216, 215, 230, 276, 287, 291, 311]],
  ['Social Gaullism', 2, '#274878', [16, 13, 59, 76, 72, 100, 130, 144, 150, 153, 152, 163, 178, 195, 215, 216, 230, 287, 291, 327, 311]],
  ['Neo-Gaullism', 2, '#1f569c', [1, 40, 75, 100, 130, 144, 150, 153, 152, 159, 177, 195, 216, 230, 287, 291, 311]],
  ['Bonapartist Gaullism', 2, '#193561', [10, 40, 59, 77, 95, 131, 150, 153, 152, 163, 178, 198, 217, 230, 241, 287, 291, 327]],
  ['One-Nation Conservatism', 2, '#1a4380', [2, 0, 11, 40, 59, 76, 75, 105, 131, 130, 150, 153, 152, 159, 177, 178, 192, 195, 215, 216, 230, 252, 275, 276, 287, 291, 307, 311]],
  ['Conservative Technoliberalism', 2, '#2d5f7a', [0, 6, 40, 58, 75, 77, 98, 130, 140, 150, 153, 152, 162, 179, 192, 193, 214, 215, 230, 287, 291, 311]],
  ['Right-Social Authoritarianism', 2, '#3a496b', [12, 5, 40, 58, 59, 55, 75, 77, 95, 109, 130, 150, 153, 152, 159, 178, 177, 197, 205, 216, 230, 241, 257, 255, 287, 291, 311]],
  ['Kjærsgaardism', 2, '#8c2e2e', [1, 40, 59, 78, 98, 131, 150, 153, 152, 157, 196, 198, 205, 216, 230, 287, 291, 327]],
  ['Kekkonism', 2, '#235368', [13, 76, 98, 131, 150, 153, 152, 159, 163, 169, 178, 216, 215, 230, 287, 291, 311]],
  ['Putinism', 2, '#1c385c', [8, 10, 32, 40, 58, 66, 77, 78, 95, 116, 99, 125, 140, 150, 153, 152, 160, 159, 166, 178, 177, 197, 205, 216, 215, 230, 241, 287, 291, 311]],
  ['Post-Soviet Autocracy', 2, '#385266', [8, 32, 40, 58, 59, 66, 77, 95, 116, 99, 130, 150, 153, 152, 159, 178, 197, 216, 230, 241, 287, 291, 311]],
  ['Radicalism', 3, '#a15c8d', [3, 0, 40, 70, 86, 98, 101, 114, 130, 144, 151, 164, 230, 240, 243, 274, 283, 311]],
  ['Third Way', 3, '#58789e', [12, 40, 39, 59, 55, 70, 98, 130, 151, 162, 161, 170, 179, 192, 230, 283, 311, 224], 'nbv_third_way'],
  ['Christian Democracy', 3, '#3C5A99', [0, 2, 40, 59, 55, 75, 74, 76, 72, 98, 130, 151, 164, 170, 232, 245, 256, 271, 279, 287, 288, 295, 299, 301, 331, 224, 192]],
  ['Compassionate Conservatism', 3, '#314a8f', [5, 40, 76, 74, 98, 130, 151, 162, 195, 230, 276, 283, 307, 311, 192]],
  ['Rockefeller Republicanism', 3, '#692828', [11, 0, 40, 75, 98, 130, 151, 159, 164, 230, 283, 311, 192]],
  ['Democratic Transhumanism', 3, '#277a94', [6, 40, 71, 73, 98, 129, 151, 162, 186, 181, 230, 273, 283, 311]],
  ['Neo-Solidarism', 3, '#6e5d31', [3, 73, 98, 130, 151, 164, 180, 176, 230, 245, 283, 311]],
  ['Steppe Eurasianism', 3, '#2d6b63', [10, 8, 40, 63, 76, 108, 140, 151, 159, 195, 230, 283, 321]],
  ['Classical Kemalism', 3, '#b82929', [10, 40, 41, 59, 71, 86, 98, 130, 151, 158, 178, 195, 216, 230, 283, 311]],
  ['Catholic Social Teaching', 3, '#5c3d75', [2, 15, 40, 59, 76, 77, 72, 98, 138, 151, 164, 175, 176, 195, 215, 213, 214, 218, 230, 245, 256, 271, 279, 283, 301, 332, 311]],
  ['Bleeding-Heart Authoritarianism', 3, '#6e5485', [4, 7, 40, 58, 71, 73, 95, 129, 130, 151, 162, 177, 194, 216, 230, 241, 257, 255, 253, 283, 311]],
  ['Austro-Corporatism', 3, '#9e2f43', [13, 75, 76, 98, 131, 151, 163, 214, 230, 256, 283, 311]],
  ['Davos System', 3, '#00487c', [1, 12, 40, 39, 55, 59, 71, 70, 108, 129, 151, 162, 179, 180, 195, 214, 230, 241, 283, 311]],
  ['Nordic Model', 4, '#fa6161', [13, 35, 59, 55, 64, 66, 73, 70, 98, 130, 147, 154, 164, 162, 195, 203, 216, 214, 215, 232, 283, 289, 311, 324, 192]],
  ['Social Democracy', 4, '#FF3333', [0, 1, 11, 35, 40, 59, 55, 64, 73, 98, 130, 147, 154, 164, 162, 165, 163, 178, 177, 192, 195, 203, 214, 216, 215, 230, 232, 283, 295, 331, 324, 311]],
  ['Conservative Social Democracy', 4, '#c92b2b', [0, 1, 11, 35, 40, 59, 55, 77, 72, 98, 138, 131, 147, 154, 164, 159, 163, 232, 283, 289, 311, 324]],
  ['Social Distributism', 4, '#cf5338', [25, 59, 55, 54, 73, 70, 72, 98, 138, 147, 154, 165, 232, 245, 256, 271, 283, 289, 301, 319, 311], 'nbv_social_distributism'],
  ['Liberal Socialism', 4, '#d14b4b', [20, 63, 59, 55, 70, 98, 130, 147, 154, 164, 162, 232, 236, 283, 289, 311]],
  ['Social Georgism', 4, '#478f54', [0, 40, 54, 55, 64, 73, 98, 130, 147, 154, 162, 164, 232, 283, 289, 311]],
  ['Agrarian Social Democracy', 4, '#a84b36', [25, 0, 40, 59, 55, 76, 98, 138, 147, 154, 164, 165, 163, 174, 232, 283, 289, 311]],
  ['Progressive Corporatism', 4, '#c74242', [13, 1, 35, 40, 59, 55, 73, 98, 164, 232, 283, 289, 324, 147, 154]],
  ['Left-Gaullism', 4, '#214c78', [10, 3, 40, 59, 73, 100, 130, 147, 154, 163, 232, 283, 289, 311]],
  ['Green Social Democracy', 4, '#2e8555', [0, 11, 40, 59, 55, 64, 73, 71, 98, 130, 129, 147, 154, 164, 165, 163, 162, 176, 191, 192, 195, 214, 215, 216, 232, 283, 289, 311]],
  ['Geo-Social Democracy', 4, '#3b9468', [15, 11, 40, 54, 55, 73, 71, 98, 130, 147, 154, 164, 165, 163, 162, 176, 177, 195, 214, 216, 215, 232, 283, 289, 311]],
  ['Christian Social Democracy', 4, '#a8384b', [3, 0, 40, 59, 55, 76, 72, 98, 138, 130, 147, 154, 164, 165, 163, 162, 176, 177, 195, 203, 214, 215, 232, 256, 279, 283, 289, 311]],
  ['Police Labourism', 4, '#8c2735', [15, 11, 40, 59, 55, 73, 76, 98, 130, 147, 154, 159, 161, 178, 177, 197, 201, 205, 216, 232, 241, 257, 255, 283, 289, 311]],
  ['Left Kemalism', 4, '#d92b2b', [9, 20, 41, 60, 73, 98, 130, 147, 154, 163, 178, 195, 216, 232, 283, 289, 311]],
  ['Left-Social Authoritarianism', 4, '#8f2424', [15, 18, 10, 40, 63, 59, 55, 76, 85, 73, 95, 134, 130, 147, 154, 159, 158, 178, 198, 195, 216, 232, 241, 255, 283, 289, 311]],
  ['Progressive Social Authoritarianism', 4, '#9e2a45', [8, 15, 40, 63, 59, 55, 71, 73, 95, 97, 130, 147, 154, 159, 178, 198, 199, 216, 232, 241, 255, 283, 289, 311]],
  ['Left-Wing Populism', 4, '#db3246', [11, 20, 40, 60, 73, 101, 98, 122, 130, 147, 154, 165, 176, 177, 193, 214, 215, 232, 243, 283, 289, 327]],
  ['Left-Social Democracy', 4, '#c42735', [20, 60, 64, 73, 98, 138, 147, 154, 164, 165, 178, 195, 203, 216, 232, 283, 289, 331, 324]],
  ['Social-Helveticism', 4, '#cf3838', [0, 1, 11, 40, 59, 55, 73, 101, 130, 143, 147, 154, 163, 195, 214, 232, 243, 283, 289, 311]],
  ['Longism', 4, '#a8501f', [11, 2, 40, 60, 76, 98, 130, 147, 154, 157, 178, 177, 195, 214, 232, 283, 289, 327]],
  ['Classical Liberalism', 5, '#71beeb', [7, 40, 58, 56, 54, 53, 70, 106, 98, 130, 146, 158, 193, 214, 216, 215, 231, 236, 258, 286, 290, 291, 298, 303, 311]],
  ['Neoliberalism', 5, '#54ABC7', [5, 7, 40, 58, 70, 71, 98, 130, 146, 162, 179, 184, 231, 286, 290, 321, 311]],
  ['National Liberalism', 5, '#3D5A80', [7, 40, 58, 74, 98, 131, 146, 159, 231, 238, 246, 286, 290, 311]],
  ['Social Liberalism', 5, '#4B92DB', [0, 40, 39, 59, 55, 70, 73, 71, 98, 130, 142, 146, 162, 164, 170, 179, 192, 193, 214, 216, 215, 232, 231, 236, 238, 283, 286, 295, 298, 307, 311]],
  ['Ordoliberalism', 5, '#518699', [4, 40, 39, 74, 75, 98, 130, 146, 162, 164, 231, 236, 238, 286, 290, 298, 311, 192]],
  ['Bleeding-Heart Liberalism', 5, '#5ca0d3', [6, 40, 59, 73, 98, 129, 142, 146, 162, 193, 203, 231, 236, 286, 290, 298, 311]],
  ['Geo-Liberalism', 5, '#4f9e61', [6, 7, 40, 54, 55, 70, 98, 130, 129, 146, 162, 231, 258, 286, 290, 311]],
  ['Green Liberalism', 5, '#38a169', [0, 40, 59, 70, 98, 130, 129, 146, 162, 176, 231, 286, 290, 311]],
  ['Whiggism', 5, '#846594', [7, 40, 74, 105, 130, 146, 159, 231, 252, 258, 275, 276, 286, 290, 303, 307, 311, 192]],
  ['Muscular Liberalism', 5, '#2b6cb0', [12, 5, 40, 70, 98, 131, 140, 146, 161, 195, 231, 286, 290, 311]],
  ['Transatlantic Federalism', 5, '#4688b8', [4, 0, 12, 40, 59, 55, 70, 98, 140, 142, 146, 162, 161, 164, 170, 179, 178, 193, 214, 224, 231, 236, 286, 290, 311]],
  ['New Deal Liberalism', 5, '#3474b4', [11, 40, 59, 70, 76, 98, 130, 146, 164, 161, 178, 192, 195, 214, 231, 286, 290, 311]],
  ['Venizelism', 5, '#2e6da4', [3, 0, 40, 59, 74, 75, 98, 134, 131, 146, 160, 166, 178, 177, 195, 216, 231, 286, 290, 311]],
  ['Liberal Social Authoritarianism', 5, '#385e82', [12, 11, 40, 59, 73, 70, 97, 95, 130, 146, 162, 161, 177, 178, 197, 198, 216, 231, 241, 255, 286, 290, 311]],
  ['Technoliberalism', 5, '#3399b8', [4, 40, 59, 70, 98, 129, 146, 162, 179, 192, 193, 214, 231, 259, 273, 274, 286, 290, 311]],
  ['American Model', 5, '#244c8a', [7, 5, 40, 59, 70, 74, 98, 130, 146, 161, 178, 177, 193, 214, 231, 258, 286, 290, 303, 311]],
  ['Techno-Neoliberalism', 5, '#33738f', [5, 7, 40, 58, 70, 71, 108, 129, 146, 162, 161, 179, 197, 195, 216, 214, 215, 231, 286, 290, 311]],
  ['Tsaingwenism', 5, '#1b8a36', [12, 40, 59, 55, 71, 98, 130, 146, 162, 176, 193, 216, 231, 286, 290, 311]],
  ['Liberal Imperialism', 5, '#2a5f78', [7, 4, 40, 58, 59, 74, 70, 75, 98, 107, 131, 139, 130, 146, 160, 193, 214, 216, 215, 231, 241, 286, 290, 311]],
  ['Liberal Meritocracy', 5, '#2b82a3', [0, 12, 40, 59, 70, 107, 119, 130, 146, 161, 162, 180, 179, 193, 214, 216, 231, 244, 253, 286, 290, 302, 311]],
  ['Christian Socialism', 6, '#8B0000', [23, 18, 73, 76, 98, 138, 158, 232, 289, 288, 311, 319]],
  ['National Bolshevism', 6, '#690000', [9, 61, 83, 84, 97, 131, 139, 140, 160, 171, 232, 246, 289, 288, 313]],
  ['Democratic Socialism', 6, '#E34234', [20, 21, 9, 73, 98, 130, 165, 164, 232, 233, 289, 288, 331, 311, 64, 203]],
  ['Conservative Socialism', 6, '#7e1e1e', [9, 60, 77, 78, 97, 131, 138, 159, 232, 289, 288, 311]],
  ['Paleosocialism', 6, '#77223e', [9, 60, 80, 138, 131, 157, 232, 289, 288, 311]],
  ['Cybernetic Socialism', 6, '#822639', [34, 38, 59, 60, 73, 71, 104, 102, 164, 182, 232, 251, 259, 289, 288, 311], 'nbv_cybernetic_socialism'],
  ['Utopian Communitarianism', 6, '#963629', [23, 61, 53, 73, 71, 103, 138, 158, 165, 194, 193, 212, 232, 243, 245, 262, 289, 288, 299, 302, 322]],
  ['Syndicalist Republicanism', 6, '#a82020', [19, 61, 59, 73, 98, 113, 130, 164, 163, 193, 214, 216, 215, 218, 232, 243, 289, 288, 324]],
  ['Left-Eurasianism', 6, '#782222', [9, 61, 85, 97, 140, 165, 199, 232, 289, 288, 311]],
  ['Socialist Technoliberalism', 6, '#bd334b', [20, 59, 60, 71, 70, 98, 104, 129, 130, 165, 180, 182, 193, 214, 215, 232, 289, 288, 311]],
  ['Mugabeism', 6, '#2f5926', [26, 9, 60, 61, 77, 78, 95, 97, 99, 134, 158, 165, 177, 198, 196, 216, 232, 289, 288, 327]],
  ['Old Left-Populism', 6, '#822424', [9, 26, 60, 77, 78, 98, 131, 158, 165, 178, 177, 196, 216, 215, 232, 243, 289, 288, 327]],
  ['Left-State Liberalism', 6, '#702963', [8, 10, 40, 59, 69, 71, 95, 97, 129, 162, 177, 200, 198, 217, 216, 232, 238, 242, 289, 288, 311]],
  ['American Technocracy', 6, '#1d4e89', [9, 38, 61, 71, 108, 119, 130, 157, 182, 195, 206, 214, 232, 244, 251, 259, 289, 288, 311]],
  ['Fabian Socialism', 6, '#9e2a2b', [9, 10, 40, 59, 71, 98, 108, 130, 164, 179, 177, 192, 195, 212, 232, 259, 273, 289, 288, 320, 332, 311]],
  ['Ujamaa', 6, '#1b7a42', [26, 61, 76, 97, 134, 158, 169, 171, 174, 195, 215, 232, 243, 268, 289, 288, 322]],
  ['Italian Left Communism', 7, '#B22222', [22, 61, 71, 73, 97, 129, 164, 233, 242, 261, 289, 313]],
  ['Juche', 0, '#C00000', [9, 41, 61, 95, 131, 149, 151, 157, 171, 178, 199, 200, 234, 285, 289, 313]],
  ['Mao Zedong Thought', 7, '#EE1C25', [26, 61, 73, 97, 131, 130, 159, 233, 261, 289, 318, 313]],
  ['Marxism Leninism Maoism', 7, '#ED1C24', [26, 61, 73, 97, 134, 164, 161, 165, 233, 261, 289, 318, 313]],
  ['Trotskyism', 7, '#CC0000', [9, 61, 73, 97, 129, 164, 233, 242, 261, 289, 320, 313]],
  ['Marxism-Leninism', 7, '#CD0000', [9, 61, 73, 97, 130, 164, 161, 233, 251, 261, 289, 285, 313]],
  ['Stalinism', 7, '#A52A2A', [9, 61, 97, 95, 131, 159, 178, 200, 216, 217, 233, 251, 261, 289, 313]],
  ['Titoism', 7, '#bb4747', [20, 63, 61, 73, 97, 130, 158, 169, 214, 215, 233, 261, 289, 318]],
  ['Dengism', 6, '#DE2910', [8, 40, 41, 63, 66, 85, 97, 130, 159, 178, 179, 198, 216, 215, 232, 261, 255, 253, 289, 288, 311]],
  ['Luxemburgism', 7, '#ad1818', [9, 61, 73, 102, 129, 164, 233, 242, 261, 289, 314, 312]],
  ['Eurocommunism', 7, '#bd2828', [20, 59, 60, 73, 98, 130, 164, 233, 242, 261, 289, 331, 311]],
  ['Hoxhaism', 7, '#781414', [9, 61, 77, 97, 131, 157, 171, 178, 200, 233, 251, 261, 289, 313]],
  ['Castroism', 7, '#b82323', [9, 61, 73, 95, 97, 131, 161, 178, 233, 261, 289, 318]],
  ['Guevarism', 7, '#c71e1e', [26, 61, 73, 95, 161, 233, 261, 289, 318]],
  ['Cyber-Communism', 6, '#872235', [34, 61, 73, 108, 129, 164, 182, 232, 251, 261, 289, 288, 313]],
  ['De Leonism', 7, '#a32121', [19, 61, 73, 102, 113, 129, 164, 178, 233, 261, 289, 324, 331]],
  ['National Communism', 7, '#b81d24', [9, 61, 73, 97, 131, 159, 180, 178, 195, 198, 216, 233, 289, 313]],
  ['Communalism', 8, '#bb5030', [21, 61, 73, 103, 122, 138, 129, 143, 165, 164, 176, 212, 213, 232, 243, 245, 262, 268, 289, 291, 299, 302, 322, 315], 'nbv_communalism'],
  ['Minarcho-Socialism', 8, '#FF4D4D', [21, 20, 61, 73, 106, 158, 232, 289, 291, 315]],
  ['Council Communism', 7, '#740909', [21, 22, 48, 61, 73, 102, 122, 129, 164, 233, 242, 240, 261, 289, 314, 315]],
  ['Libertarian Socialism', 8, '#ac3232', [21, 31, 37, 61, 73, 102, 103, 122, 129, 165, 164, 193, 212, 213, 232, 233, 240, 228, 289, 290, 322, 314]],
  ['Democratic Confederalism', 8, '#387a38', [21, 31, 61, 73, 103, 122, 141, 165, 176, 188, 193, 212, 223, 232, 240, 289, 291, 315, 322]],
  ['Guild Socialism', 8, '#a83e20', [18, 61, 59, 60, 73, 102, 138, 158, 212, 213, 214, 230, 233, 289, 291, 324, 315], 'nbv_guild_socialism'],
  ['Eco-Socialism', 8, '#2f6b36', [21, 61, 73, 103, 164, 175, 176, 189, 191, 232, 240, 265, 273, 289, 291, 299, 304, 319, 315, 334, 223]],
  ['Fourierism', 8, '#a64966', [23, 73, 103, 96, 138, 165, 194, 232, 289, 291, 322, 189]],
  ['Gandhian Socialism', 8, '#94552b', [20, 82, 72, 103, 138, 164, 167, 171, 174, 188, 189, 202, 212, 232, 262, 289, 291, 306, 317, 322, 334]],
  ['Scythianism', 8, '#8c4e20', [26, 85, 101, 96, 118, 140, 194, 232, 289, 291, 329]],
  ['Proutism', 8, '#c45a25', [21, 20, 61, 71, 73, 101, 129, 162, 165, 175, 189, 193, 213, 212, 232, 289, 291, 322]],
  ['Geolibertarianism', 9, '#709e3c', [7, 40, 54, 65, 70, 106, 158, 162, 193, 230, 258, 290, 291, 301, 303, 311]],
  ['Social Libertarianism', 9, '#eebb2f', [6, 40, 54, 65, 73, 106, 130, 162, 193, 204, 230, 236, 290, 291, 299, 311]],
  ['Helvetic Model', 9, '#77cccc', [4, 0, 7, 40, 70, 74, 101, 122, 130, 143, 163, 193, 213, 214, 230, 243, 290, 291, 311]],
  ['Bleeding-Heart Libertarianism', 9, '#887f00', [7, 40, 53, 65, 71, 73, 106, 129, 162, 193, 204, 230, 236, 258, 290, 291, 299, 303, 311]],
  ['Minarcho-Distributism', 9, '#ad8326', [30, 27, 40, 78, 106, 138, 173, 230, 245, 290, 291, 311]],
  ['Pirate Politics', 9, '#5d43a6', [6, 40, 70, 73, 104, 122, 129, 162, 165, 182, 190, 193, 204, 230, 248, 290, 291, 311]],
  ['Agorist Minarchism', 9, '#73802e', [7, 40, 70, 106, 158, 193, 230, 290, 291, 316]],
  ['Communal Distributism', 9, '#a65d28', [25, 73, 103, 138, 143, 165, 212, 213, 230, 245, 271, 290, 291, 319]],
  ['Yangism', 9, '#4a77b5', [6, 40, 59, 71, 73, 98, 130, 164, 161, 180, 193, 214, 230, 254, 290, 291, 329]],
  ['Libertarian Social Democracy', 9, '#e07a38', [0, 6, 40, 54, 59, 55, 65, 73, 106, 129, 130, 158, 162, 176, 177, 193, 204, 214, 230, 290, 291, 311]],
  ['Progressive Helveticism', 9, '#43afa1', [0, 40, 71, 73, 101, 130, 138, 163, 180, 176, 194, 193, 214, 213, 230, 243, 290, 291, 311]],
  ['Cosmopolitan Distributism', 9, '#4871a7', [25, 61, 59, 73, 103, 129, 165, 175, 176, 194, 193, 212, 224, 230, 245, 290, 291, 319]],
  ['Cyber-Federalism', 9, '#20808a', [3, 0, 4, 40, 58, 55, 74, 70, 104, 138, 130, 159, 163, 180, 179, 190, 194, 193, 214, 224, 230, 290, 291, 311]],
  ['Neolibertarianism', 10, '#B8860B', [7, 40, 58, 57, 70, 106, 130, 161, 197, 193, 214, 230, 258, 263, 286, 290, 303, 321]],
  ['Libertarian Conservatism', 10, '#c5b30f', [7, 40, 58, 57, 77, 75, 74, 78, 106, 98, 131, 158, 193, 214, 230, 263, 286, 290, 321, 311]],
  ['National Libertarianism', 10, '#6b5d2f', [7, 40, 58, 80, 77, 106, 131, 133, 157, 197, 214, 230, 286, 290, 311]],
  ['Paleolibertarianism', 10, '#72406a', [7, 40, 53, 57, 80, 78, 106, 131, 138, 158, 193, 213, 214, 230, 258, 286, 290, 301, 303, 321]],
  ['Yarvinism', 10, '#6d5000', [29, 7, 40, 58, 62, 63, 81, 112, 120, 177, 178, 197, 198, 207, 221, 222, 230, 241, 257, 286, 290, 325]],
  ['Cyber-Libertarianism', 10, '#3b8094', [7, 40, 70, 106, 129, 162, 158, 183, 184, 190, 193, 230, 258, 286, 290, 316]],
  ['Objectivism', 10, '#256285', [7, 40, 53, 57, 70, 86, 106, 137, 158, 178, 193, 230, 258, 263, 286, 290, 303, 321]],
  ['Fusionism', 10, '#7c7224', [7, 40, 78, 106, 98, 130, 161, 159, 178, 193, 214, 230, 252, 258, 275, 286, 290, 321]],
  ['Minarcho-Avaritionism', 10, '#8c7e1e', [7, 40, 53, 57, 69, 106, 137, 183, 194, 230, 258, 263, 286, 290, 303, 316]],
  ['Anarcho-Syndicalism', 11, '#941313', [19, 61, 73, 96, 164, 178, 193, 213, 233, 228, 289, 291, 314, 324]],
  ['Left-Agorism', 11, '#632f2f', [17, 61, 53, 73, 96, 129, 165, 193, 194, 212, 213, 232, 289, 288, 316, 315]],
  ['Lys Noir', 11, '#242424', [26, 28, 79, 111, 133, 139, 157, 173, 175, 196, 215, 213, 232, 289, 288, 315]],
  ['Anarcho-Communism', 11, '#a11111', [22, 37, 61, 73, 71, 96, 129, 138, 164, 165, 176, 178, 193, 194, 213, 212, 233, 232, 289, 288, 323, 322]],
  ['Solarpunk Anarchism', 11, '#428a47', [21, 37, 61, 73, 96, 103, 129, 165, 181, 188, 189, 194, 202, 212, 223, 232, 240, 262, 265, 289, 288, 304, 322, 323]],
  ['Christian Anarchism', 11, '#802222', [23, 27, 53, 82, 96, 138, 167, 202, 212, 232, 262, 279, 289, 288, 306, 317]],
  ['Insurrectionary Anarchism', 11, '#851212', [22, 21, 61, 69, 73, 88, 96, 137, 165, 194, 212, 232, 237, 264, 227, 289, 288, 305, 312]],
  ['Catholic Workerism', 11, '#7a2020', [24, 23, 61, 82, 96, 138, 158, 167, 174, 188, 202, 212, 232, 256, 271, 289, 288, 301, 323, 317]],
  ['Mutualism', 12, '#db4804', [17, 70, 73, 96, 138, 165, 164, 193, 213, 230, 232, 291, 290, 323], 'nbv_mutualism'],
  ['Market Anarchism', 12, '#C74A0A', [20, 17, 70, 96, 129, 165, 158, 193, 213, 212, 230, 258, 290, 291, 298, 303, 316]],
  ['Mutualist Distributism', 12, '#b8531d', [24, 78, 73, 96, 138, 158, 165, 193, 212, 213, 230, 245, 290, 291, 323]],
  ['Panarchism', 12, '#7f73bd', [7, 40, 53, 70, 115, 120, 129, 158, 194, 221, 230, 248, 290, 291, 325]],
  ['Geoanarchism', 12, '#8cb148', [7, 17, 40, 54, 70, 96, 129, 158, 165, 193, 212, 213, 230, 290, 291, 325]],
  ['Green Anarchism', 12, '#1f6b2a', [21, 61, 73, 96, 138, 165, 175, 176, 189, 191, 193, 213, 212, 223, 230, 240, 260, 262, 254, 265, 290, 291, 304, 322, 329]],
  ['Anarcho-Primitivism', 12, '#234d20', [21, 96, 136, 157, 172, 191, 194, 220, 230, 243, 247, 260, 254, 290, 291, 304, 329]],
  ['Post-Anarchism', 12, '#520000', [21, 69, 96, 129, 165, 194, 193, 213, 230, 237, 247, 248, 252, 227, 228, 290, 291, 305, 322]],
  ['Anarcho-Transhumanism', 12, '#3a6073', [21, 17, 22, 73, 96, 186, 181, 190, 194, 213, 230, 273, 290, 291, 315]],
  ['Ego-Communism', 12, '#005a5a', [22, 61, 69, 87, 88, 96, 137, 165, 194, 212, 230, 237, 249, 264, 227, 290, 291, 305, 315]],
  ['National-Anarchism', 12, '#533027', [27, 24, 83, 79, 96, 136, 133, 157, 173, 196, 198, 212, 230, 290, 291, 329]],
  ['Ego-Mutualism', 12, '#c26b1a', [17, 69, 70, 88, 96, 137, 165, 158, 193, 194, 212, 213, 230, 237, 249, 264, 227, 290, 291, 305, 316]],
  ['Anarcho-Capitalism', 13, '#D4CB20', [7, 40, 53, 70, 96, 115, 120, 129, 158, 162, 193, 194, 213, 212, 230, 258, 290, 291, 301, 303, 316]],
  ['Hoppeanism', 13, '#e0bf00', [7, 40, 53, 80, 79, 111, 120, 138, 136, 158, 157, 198, 221, 212, 213, 230, 258, 284, 290, 301, 303, 321, 325]],
  ['Bleeding-Heart Anarcho-Capitalism', 13, '#faca47', [7, 40, 53, 73, 71, 96, 129, 162, 193, 194, 213, 230, 284, 290, 316]],
  ['Traditionalist Anarcho-Distributism', 13, '#a8811e', [27, 53, 82, 78, 90, 96, 138, 158, 173, 196, 193, 212, 213, 230, 245, 270, 284, 290, 329]],
  ['Crypto-Anarchism', 13, '#3f7a8c', [7, 40, 53, 70, 96, 129, 162, 158, 183, 184, 190, 193, 230, 284, 290, 316]],
  ['Avaritionism', 13, '#aeb645', [7, 40, 53, 69, 87, 96, 115, 137, 183, 194, 230, 284, 290, 316]],
  ['Autarchism', 13, '#c2a632', [7, 40, 53, 70, 96, 137, 157, 158, 193, 194, 230, 249, 264, 227, 284, 290, 305, 329]],
  ['Free-Market Anarcho-Distributism', 13, '#c49823', [30, 40, 53, 78, 70, 96, 138, 193, 212, 213, 230, 245, 284, 290, 316]],
  ['Agorism', 13, '#8c821e', [7, 40, 53, 70, 96, 137, 129, 158, 193, 194, 213, 212, 230, 258, 284, 290, 298, 303, 316]],
  ['Left-Accelerationism', 14, '#c93c3c', [21, 61, 73, 104, 106, 164, 182, 190, 230, 261, 296, 328]],
  ['Right-Accelerationism', 14, '#75631e', [7, 40, 53, 69, 96, 183, 221, 230, 237, 296, 328, 316]],
  ['Effective Accelerationism', 14, '#d69e15', [7, 40, 71, 70, 106, 184, 230, 259, 296, 328]],
  ['Unconditional Accelerationism', 14, '#1f1f1f', [7, 40, 69, 87, 96, 137, 185, 230, 237, 250, 251, 296, 328]],
  ['Xenocapitalism', 14, '#6b4f1d', [7, 40, 53, 58, 69, 87, 106, 137, 129, 183, 187, 185, 194, 221, 213, 229, 233, 250, 251, 284, 293, 316, 328]],
  ['Dark Enlightenment', 14, '#2b2b36', [7, 29, 8, 40, 58, 62, 63, 81, 112, 95, 159, 183, 185, 197, 198, 199, 207, 208, 221, 222, 233, 235, 237, 241, 257, 285, 284, 325]],
  ['Defensive Accelerationism', 14, '#2e7d6b', [12, 6, 7, 40, 54, 55, 70, 71, 104, 106, 115, 129, 163, 158, 184, 183, 181, 193, 213, 212, 230, 231, 235, 273, 292, 283, 315]],
  ['Techno-Optimism', 14, '#3f7fbf', [7, 40, 71, 70, 74, 106, 105, 107, 183, 184, 182, 193, 230, 235, 259, 292, 283, 290, 328]],
  ['Xenofeminism', 14, '#b0489a', [22, 21, 61, 69, 73, 71, 104, 102, 129, 164, 182, 187, 193, 194, 212, 213, 233, 231, 248, 289, 288, 328, 322]],
  ['Fully Automated Luxury Communism', 14, '#d4572a', [34, 22, 9, 37, 61, 65, 71, 73, 104, 102, 129, 164, 182, 179, 180, 193, 214, 212, 233, 232, 261, 289, 283, 311, 328]],
  ['Network State', 14, '#7b52c9', [7, 40, 53, 58, 70, 74, 106, 115, 138, 158, 183, 184, 193, 202, 221, 222, 230, 231, 290, 291, 325]],
  ['Singularitarianism', 14, '#2aa7c9', [71, 70, 108, 104, 107, 119, 164, 162, 184, 186, 187, 231, 233, 235, 251, 259, 283, 292, 328]],
  ['Marxist Accelerationism', 14, '#8f1d1d', [9, 22, 34, 61, 71, 73, 102, 97, 129, 164, 182, 178, 233, 251, 261, 289, 328, 313]],
  ['Stoic Accelerationism', 14, '#6e7b8b', [70, 74, 105, 106, 107, 182, 185, 183, 225, 250, 287, 297, 311]],
  ['Paradise Engineering', 14, '#d98fb0', [6, 12, 40, 71, 86, 88, 108, 98, 164, 186, 187, 184, 194, 193, 226, 233, 231, 273, 282, 283, 295, 302, 311, 65]],
  ['Neo-Libertarian Falangism', 15, '#726e3a', [16, 82, 106, 133, 160, 178, 193, 217]],
  ['Ingsoc', 15, '#1a1a24', [9, 61, 69, 97, 160, 178, 200, 217, 233, 285, 289]],
  ['Neo-Bolshevism', 15, '#631515', [9, 61, 97, 160, 178, 200, 217, 233, 285, 289]],
  ['Obliteration of the Self', 15, '#4a3818', [9, 85, 285, 160, 200, 217, 233]],
  ['World State Fordism', 15, '#2b5c70', [8, 40, 108, 107, 162, 186, 198, 195, 217, 233, 285, 289]],
  ['Gileadism', 15, '#631b26', [82, 92, 94, 132, 200, 216, 233, 285, 289]],
  ['One State Benefactorism', 15, '#4a708b', [71, 108, 95, 182, 178, 200, 217]],
  ['Cyberpunk Corpostatism', 15, '#822987', [32, 62, 81, 112, 116, 137, 160, 186, 197, 213, 233, 241, 285, 289]],
  ['Fireman Statism', 15, '#a33612', [8, 40, 69, 95, 157, 178, 200, 216]],
  ['Soylentism', 15, '#4b6336', [8, 40, 84, 95, 157, 178, 200, 216]],
  ['Burgundian System', 15, '#1b122c', [9, 61, 84, 109, 135, 157, 185, 200, 217, 233, 241, 285, 289, 308]],
  ['Russian Imperial Cult', 15, '#3a152d', [8, 40, 60, 82, 93, 133, 157, 178, 198, 217, 233, 285, 289]],
  ['Kautskyism', 7, '#2c7640', [9, 59, 71, 98, 129, 164, 178, 193, 214, 261, 251, 259, 289, 331]],
  ['Gramscianism', 7, '#2c7658', [9, 22, 61, 71, 102, 97, 129, 164, 178, 261, 242, 289, 321, 315]],
  ['Austromarxism', 7, '#763c2c', [9, 18, 59, 71, 70, 98, 102, 141, 164, 178, 214, 261, 236, 289, 331]],
  ['Posadism', 7, '#2c4776', [9, 61, 71, 97, 129, 164, 182, 184, 199, 216, 261, 289, 313]],
  ['Bernsteinian Revisionism', 6, '#76752c', [0, 40, 59, 71, 98, 130, 164, 178, 193, 214, 236, 259, 286, 291, 311, 324]],
  ['Owenism', 6, '#6b762c', [23, 61, 71, 86, 103, 178, 212, 251, 273, 288, 291, 322, 323]],
  ['Saint-Simonianism', 6, '#312c76', [10, 8, 40, 59, 71, 108, 129, 164, 178, 182, 259, 274, 283, 296, 311]],
  ['Babouvism', 6, '#76682c', [22, 61, 86, 97, 130, 243, 289, 313]],
  ['Blanquism', 6, '#76652c', [9, 86, 97, 233, 289, 313]],
  ['Buddhist Socialism', 6, '#764c2c', [3, 61, 71, 103, 98, 129, 167, 188, 175, 194, 266, 295, 288, 297, 299, 306, 311, 322]],
  ['Nkrumaism', 6, '#762c46', [9, 41, 59, 71, 97, 134, 165, 169, 178, 214, 233, 289, 314, 331]],
  ['Sankarism', 6, '#6c762c', [9, 41, 61, 71, 97, 134, 165, 169, 171, 175, 233, 289, 326]],
  ['Nasserism', 6, '#762c3e', [9, 10, 40, 41, 59, 76, 97, 134, 165, 169, 178, 199, 216, 230, 289, 285, 326]],
  ['Chavismo', 6, '#342c76', [9, 20, 59, 71, 101, 97, 99, 125, 134, 165, 195, 230, 289, 295, 327]],
  ['Sandinismo', 6, '#2c764a', [9, 20, 71, 97, 99, 139, 165, 233, 289, 318]],
  ['Chartism', 4, '#2c6676', [71, 98, 101, 130, 147, 154, 193, 258, 291, 303, 333, 314]],
  ['Jacobinism', 4, '#56762c', [86, 101, 130, 144, 147, 154, 161, 198, 217, 243, 274, 287, 289, 313]],
  ['Young Hegelianism', 4, '#76722c', [86, 71, 98, 242, 296, 332, 147, 154]],
  ['Radical Enlightenment', 4, '#452c76', [86, 70, 101, 98, 129, 147, 154, 193, 194, 240, 273, 291, 307, 332]],
  ['Ubuntu Communitarianism', 4, '#76562c', [3, 71, 103, 138, 147, 154, 188, 195, 212, 268, 291, 289, 295, 299, 319]],
  ['Ambedkarism', 4, '#452c76', [71, 73, 105, 98, 130, 147, 154, 193, 266, 230, 291, 295, 306, 332, 317]],
  ['Labor Zionism', 4, '#763b2c', [26, 0, 40, 86, 71, 98, 130, 131, 147, 154, 159, 230, 289, 315, 324]],
  ['Pan-Africanism', 4, '#34762c', [71, 98, 134, 147, 154, 165, 164, 214, 230, 289, 291, 311]],
  ['Siegeism', 0, '#2c2c76', [10, 8, 14, 40, 84, 134, 135, 160, 178, 200, 217, 216]],
  ['Salazarism', 1, '#30762c', [14, 58, 82, 95, 117, 131, 132, 153, 159, 174, 198, 216, 256, 285, 287, 300, 326]],
  ['Francoism', 1, '#2c3476', [14, 8, 40, 82, 79, 95, 131, 132, 153, 157, 178, 198, 199, 217, 256, 285, 294, 300, 326]],
  ['Pinochetism', 2, '#2c765a', [7, 40, 58, 78, 95, 131, 150, 153, 152, 159, 183, 197, 198, 205, 216, 230, 285, 290, 326]],
  ['Pilsudskiism', 2, '#3f2c76', [8, 40, 77, 117, 130, 150, 153, 152, 163, 195, 214, 230, 287, 285, 308, 326]],
  ['Hindutva', 2, '#762c6c', [82, 105, 132, 131, 150, 153, 152, 159, 196, 270, 287, 321, 327]],
  ['Khomeinism', 1, '#2c766d', [82, 92, 132, 153, 165, 196, 199, 216, 256, 294, 300, 313, 327]],
  ['Revisionist Zionism', 2, '#2c5c76', [7, 40, 75, 105, 139, 150, 153, 152, 159, 230, 285, 290, 308, 327, 311]],
  ['Orbanism', 2, '#762c66', [2, 8, 40, 78, 77, 117, 98, 131, 132, 150, 153, 152, 159, 196, 216, 230, 287, 285, 327]],
  ['Erdoganism', 2, '#762c6c', [8, 2, 40, 82, 77, 117, 99, 132, 150, 153, 152, 159, 161, 196, 216, 230, 287, 285, 327]],
  ['Thatcherism', 2, '#76372c', [7, 40, 58, 75, 105, 130, 150, 153, 152, 159, 196, 216, 230, 290, 311]],
  ['Reaganism', 2, '#4a2c76', [7, 40, 58, 57, 75, 105, 99, 130, 150, 153, 152, 161, 183, 196, 214, 230, 290, 311]],
  ['Burkean Conservatism', 2, '#2c763f', [77, 78, 105, 195, 218, 276, 275, 252, 287, 301, 307, 311, 150, 153, 152]],
  ['Right Hegelianism', 2, '#572c76', [77, 117, 105, 139, 150, 153, 152, 195, 216, 242, 238, 285, 311]],
  ['Aristocratic Radicalism', 1, '#6e2c76', [79, 110, 137, 153, 159, 237, 296, 284, 305, 308, 321]],
  ['Platonic Guardianship', 2, '#76552c', [107, 108, 110, 119, 198, 195, 244, 287, 296, 302, 332, 150, 153, 152]],
  ['Neo-Authoritarianism', 2, '#622c76', [8, 40, 77, 95, 108, 131, 150, 153, 152, 159, 178, 199, 205, 216, 255, 257, 285, 311]],
  ['Confucian Meritocracy', 3, '#762c31', [2, 40, 76, 107, 119, 140, 151, 159, 195, 253, 287, 296, 302, 311]],
  ['Mohism', 3, '#472c76', [107, 163, 167, 177, 195, 267, 283, 288, 332, 151]],
  ['Rawlsianism', 5, '#70762c', [6, 0, 40, 59, 70, 105, 130, 129, 142, 146, 164, 193, 214, 236, 286, 291, 298, 311, 192]],
  ['Liberal Internationalism', 5, '#422c76', [12, 40, 70, 105, 129, 142, 146, 162, 164, 170, 193, 214, 224, 236, 286, 291, 298, 311]],
  ['Civic Republicanism', 3, '#2c5d76', [74, 98, 105, 130, 151, 195, 212, 222, 241, 245, 287, 291, 298, 302, 311, 332]],
  ['Progressivism', 5, '#66762c', [11, 0, 40, 59, 71, 98, 108, 130, 146, 195, 230, 283, 311, 192], 'nbv_progressivism'],
  ['Keynesianism', 3, '#2c2f76', [11, 40, 59, 70, 98, 230, 283, 311, 151], 'nbv_keynesianism'],
  ['Austrian Economics', 10, '#2c4976', [7, 40, 46, 58, 57, 74, 106, 129, 158, 183, 193, 231, 290, 286, 303, 321, 316], 'nbv_austrian_economics'],
  ['Monetarism', 3, '#3e762c', [7, 12, 40, 58, 75, 105, 235, 283, 311, 151]],
  ['Neomercantilism', 3, '#2c7642', [8, 10, 40, 56, 77, 105, 131, 151, 168, 178, 230, 292, 311]],
  ['Social Credit', 3, '#76612c', [6, 12, 40, 61, 74, 98, 230, 291, 331, 151]],
  ['Bakuninism', 11, '#762c62', [19, 21, 61, 86, 96, 129, 164, 213, 212, 233, 273, 289, 290, 312, 314]],
  ['Platformism', 11, '#2c7576', [19, 96, 213, 233, 289, 315, 314]],
  ['Individualist Anarchism', 12, '#46762c', [17, 53, 70, 96, 137, 194, 220, 258, 227, 290, 291, 303, 316]],
  ['Stirnerite Egoism', 12, '#3e2c76', [87, 88, 96, 137, 194, 264, 249, 227, 284, 290, 305, 312]],
  ['Daoist Anarchism', 12, '#2c5576', [96, 174, 172, 194, 220, 254, 297, 329]],
  ['Deep Ecology', 8, '#2c6b76', [85, 96, 103, 175, 176, 191, 212, 215, 223, 265, 273, 240, 295, 288, 304, 329, 317]],
  ['Autonomism', 8, '#63762c', [22, 48, 61, 71, 69, 102, 96, 129, 165, 240, 261, 289, 288, 312]],
  ['Situationism', 8, '#2c766a', [69, 102, 96, 194, 242, 227, 228, 290, 305, 312, 48]],
  ['Zapatismo', 8, '#76752c', [21, 61, 71, 103, 102, 122, 141, 165, 174, 175, 212, 213, 230, 291, 289, 299, 304, 315]],
  ['Islamic Socialism', 6, '#762c36', [36, 9, 61, 82, 98, 134, 169, 178, 195, 216, 230, 300, 289, 331]],
  ['Muslim Democracy', 3, '#763a2c', [36, 0, 40, 76, 98, 105, 130, 151, 164, 196, 214, 230, 300, 291, 331]],
  ['Commons Movement', 8, '#2c766e', [37, 21, 61, 71, 96, 122, 129, 190, 194, 213, 273, 233, 291, 288, 322, 323]],
  ['Free Software Movement', 8, '#2c7660', [37, 70, 129, 190, 193, 230, 291, 286, 319, 332]],
  ['Resource-Based Economy', 6, '#764b2c', [38, 34, 61, 71, 108, 129, 164, 182, 179, 193, 259, 273, 251, 283, 289, 333, 322]],
  ['Stakeholder Capitalism', 3, '#2c3f76', [39, 0, 40, 59, 70, 105, 129, 151, 162, 183, 192, 193, 214, 230, 283, 291, 311], 'nbv_stakeholder_capitalism'],
  ['Social Federalism', 4, '#76492c', [0, 12, 40, 64, 59, 71, 98, 129, 147, 154, 164, 193, 224, 214, 230, 291, 298, 311]],
  ['Basic Income Movement', 4, '#6b2c76', [6, 40, 65, 71, 98, 129, 147, 154, 193, 230, 283, 295, 311, 332]],
  ['Resource Nationalism', 3, '#2c764b', [8, 40, 66, 63, 77, 98, 131, 151, 159, 178, 195, 216, 230, 285, 311, 327]],
  ['Libertinism', 9, '#462c76', [7, 40, 88, 106, 137, 194, 226, 233, 282, 290, 329], 'nbv_libertinism'],
  ['Puritanism', 2, '#762c65', [2, 40, 82, 89, 94, 132, 150, 153, 152, 196, 198, 212, 251, 300, 297, 329], 'nbv_puritanism'],
  ['Agrarianism', 2, '#2c766e', [30, 40, 90, 78, 105, 143, 150, 153, 152, 174, 175, 195, 215, 245, 287, 329, 319], 'nbv_agrarianism'],
  ['Narodism', 6, '#762c3e', [26, 61, 90, 71, 103, 139, 174, 212, 230, 289, 288, 332, 313]],
  ['Epistocracy', 3, '#4d2c76', [86, 119, 129, 151, 195, 231, 235, 283, 296, 311], 'nbv_epistocracy'],
  ['Kritarchy', 10, '#762c58', [7, 40, 53, 74, 120, 115, 129, 193, 221, 258, 303, 286, 316], 'nbv_kritarchy'],
  ['Golden Liberty', 2, '#632c76', [28, 77, 121, 116, 139, 150, 153, 152, 195, 213, 245, 308, 330]],
  ['Participatory Democracy', 8, '#76712c', [31, 71, 122, 101, 129, 193, 212, 230, 291, 319, 322], 'nbv_participatory_democracy'],
  ['Constitutional Patriotism', 5, '#3b762c', [70, 105, 142, 146, 164, 193, 214, 236, 286, 298, 311]],
  ['Republican Universalism', 5, '#3a762c', [86, 98, 105, 144, 130, 146, 195, 216, 274, 243, 287, 311]],
  ['Localism', 9, '#732c76', [3, 103, 143, 189, 195, 212, 218, 271, 299, 291, 319, 323]],
  ['Non-Alignment', 4, '#2c5576', [10, 40, 71, 98, 134, 147, 154, 169, 214, 230, 291, 333]],
  ['Wilsonianism', 5, '#762c71', [12, 40, 70, 105, 130, 146, 170, 161, 193, 214, 230, 286, 311]],
  ['Swadeshi', 4, '#762c2c', [25, 61, 76, 72, 103, 130, 147, 154, 171, 189, 174, 195, 212, 262, 306, 297, 334, 317]],
  ['Schumacherism', 4, '#765d2c', [3, 85, 103, 189, 188, 195, 218, 266, 271, 295, 297, 319, 147, 154]],
  ['Degrowth', 8, '#5f2c76', [3, 37, 64, 85, 122, 129, 191, 175, 212, 223, 273, 304, 288, 322, 323, 317]],
  ['Bioregionalism', 8, '#762c5d', [3, 122, 143, 175, 189, 223, 213, 273, 265, 304, 322, 319]],
  ['Penal Reformism', 4, '#2c763e', [71, 98, 203, 193, 232, 295, 299, 311, 332, 147, 154]],
  ['Harm Reductionism', 9, '#762c6d', [12, 40, 70, 105, 204, 193, 230, 235, 283, 295, 319, 323]],
  ['Law-and-Order Conservatism', 2, '#422c76', [7, 40, 58, 78, 105, 130, 150, 153, 152, 205, 198, 216, 257, 276, 286, 294, 311, 327]],
  ['Charter Cities', 9, '#2c763c', [7, 40, 70, 106, 108, 129, 162, 183, 193, 222, 221, 230, 283, 325, 315]],
  ['Seasteading', 10, '#766c2c', [7, 40, 53, 74, 106, 115, 137, 158, 183, 193, 222, 221, 231, 258, 290, 303, 325, 315]],
  ['European Federalism', 5, '#2c4476', [0, 40, 70, 105, 98, 142, 146, 164, 193, 224, 214, 236, 298, 286, 311]],
  ['World Federalism', 5, '#2c5a76', [12, 40, 70, 105, 98, 129, 146, 162, 164, 193, 224, 236, 286, 283, 311, 332]],
  ['Municipal Socialism', 6, '#762c60', [9, 63, 71, 98, 129, 195, 212, 230, 289, 311, 331]],
  ['Cooperativism', 4, '#76442c', [17, 18, 61, 71, 103, 138, 147, 154, 218, 230, 291, 289, 323, 324]],
  ['Existentialist Accelerationism', 14, '#7d3c98', [7, 6, 40, 65, 91, 69, 106, 104, 129, 137, 164, 158, 182, 186, 184, 187, 194, 193, 212, 221, 227, 237, 305, 296, 290, 328, 322]],
  ['Anarcho-Nihilism', 11, '#76602c', [87, 69, 96, 137, 173, 194, 220, 229, 293, 312, 329]],
  ['Deleuzianism', 8, '#765b2c', [69, 96, 115, 129, 187, 194, 220, 240, 237, 305, 322, 312]],
  ['Foucauldianism', 8, '#762c4a', [69, 96, 129, 193, 194, 220, 237, 248, 252, 305, 319, 317]],
  ['Ontological Anarchism', 12, '#2c6776', [85, 69, 96, 137, 194, 220, 272, 248, 305, 290, 322, 329]],
  ['Structural Marxism', 7, '#76462c', [9, 22, 61, 71, 97, 129, 164, 178, 214, 261, 233, 231, 289, 331, 332]],
  ['Post-Operaismo', 8, '#62762c', [22, 65, 69, 71, 122, 96, 129, 165, 187, 190, 194, 213, 240, 233, 289, 288, 322, 319]],
  ['Agonistic Democracy', 4, '#763a2c', [71, 69, 98, 122, 129, 147, 154, 165, 193, 214, 248, 252, 291, 327, 331]],
  ['Posthuman Anarchism', 11, '#4b2c76', [85, 71, 96, 129, 187, 176, 194, 213, 273, 240, 304, 295, 322, 323]],
  ['Post-Foundationalism', 8, '#762c44', [69, 122, 96, 129, 193, 212, 248, 252, 260, 293, 305, 322]],
  ['Libidinal Economy', 8, '#582c76', [37, 21, 88, 69, 96, 129, 194, 220, 237, 233, 305, 282, 312, 322]],
  ['Marxism', 7, '#2c5a76', [22, 9, 61, 71, 86, 102, 97, 129, 164, 178, 182, 214, 261, 233, 251, 289, 331, 333, 313, 314]],
  ['Leninism', 7, '#40762c', [9, 61, 71, 86, 97, 129, 164, 178, 182, 199, 217, 261, 233, 289, 285, 313, 333]],
  ['Marxist Humanism', 7, '#764f2c', [22, 21, 61, 71, 86, 102, 129, 164, 213, 261, 232, 289, 295, 322, 332]],
  ['Critical Theory', 7, '#76422c', [22, 71, 69, 102, 129, 193, 261, 242, 289, 305, 332, 322]],
  ['Analytical Marxism', 7, '#68762c', [20, 9, 59, 71, 86, 98, 129, 164, 233, 231, 235, 289, 298, 311, 332]],
  ['Third Worldism', 7, '#39762c', [9, 22, 61, 71, 97, 129, 165, 164, 178, 214, 261, 233, 289, 318]],
  ['Gaddafism', 0, '#2c5b76', [9, 36, 61, 76, 102, 95, 134, 149, 151, 169, 178, 199, 212, 230, 289, 300, 326, 327]],
  ['Fockewulfism', 0, '#55762c', [33, 61, 91, 113, 139, 149, 151, 159, 178, 199, 216, 239, 285, 314]],
  ['Post-Structuralism', 8, '#76352c', [69, 85, 96, 122, 129, 165, 187, 194, 193, 220, 212, 248, 252, 260, 237, 293, 305, 322, 332]],
  ['Ledger Socialism', 6, '#763e2c', [20, 34, 71, 104, 190, 233, 289, 323]],
  ['Lunar Commonwealth', 6, '#39762c', [9, 71, 97, 129, 164, 182, 214, 232, 283, 331]],
  ['Hearth Localism', 8, '#762c62', [3, 90, 103, 143, 189, 223, 273, 299, 319]],
  ['Orbital Syndicalism', 11, '#2c6276', [19, 96, 129, 182, 213, 233, 289, 314]],
  ['Mycelial Mutualism', 11, '#2c5d76', [17, 96, 175, 212, 273, 304, 323]],
  ['Chronoethical Liberalism', 5, '#2c4176', [12, 70, 105, 236, 286, 298, 311, 146]],
  ['Quiet Meritocracy', 3, '#2c3276', [0, 76, 107, 230, 283, 311, 151]],
  ['Hungarism', 0, '#2c766a', [14, 67, 61, 60, 85, 82, 97, 95, 94, 134, 149, 151, 166, 170, 177, 174, 199, 215, 216, 256, 242, 285, 289, 287, 286, 331, 333, 313]],
  ['Lulism', 4, '#522c76', [0, 59, 71, 99, 130, 147, 154, 165, 178, 195, 214, 230, 283, 331]],
  ['Macronism', 3, '#51762c', [12, 58, 70, 100, 130, 151, 164, 183, 193, 214, 230, 283, 311]],
  ['Trudeauism', 5, '#5d2c76', [0, 71, 98, 130, 129, 146, 164, 178, 193, 214, 230, 291, 311]],
  ['Obamaism', 4, '#762c6a', [0, 59, 71, 99, 130, 147, 154, 164, 178, 193, 214, 230, 283, 311]],
  ['Blairism', 3, '#5a762c', [12, 58, 70, 98, 130, 151, 164, 183, 195, 216, 230, 283, 311]],
  ['Mileism', 10, '#765c2c', [7, 58, 74, 106, 137, 158, 183, 193, 221, 258, 290, 311]],
  ['Bolsonarism', 2, '#4b762c', [7, 58, 78, 99, 130, 150, 153, 152, 159, 178, 196, 216, 256, 287, 327]],
  ['Berlusconism', 2, '#2c7642', [7, 58, 74, 98, 130, 150, 153, 152, 159, 183, 196, 216, 230, 290, 327]],
  ['Kirchnerism', 8, '#2c3276', [8, 59, 71, 99, 134, 165, 178, 193, 214, 233, 289, 331]],
  ['Obradorism', 8, '#762c30', [9, 61, 71, 99, 130, 165, 175, 195, 212, 232, 295, 331]],
  ['Kleptocratic Patronage', 15, '#76392c', [42, 95, 197, 137, 233, 285, 289]],
  ['Plutocratic Liberalism', 15, '#2c7675', [43, 116, 129, 233, 285, 289]],
  ['Platform Feudalism', 15, '#36762c', [44, 104, 129, 233, 285, 289]],
  ['Consumerist Accelerationism', 14, '#2c7576', [45, 69, 194, 98, 230, 296, 311]],
  ['Kakistocratic Rule', 15, '#2c7676', [123, 194, 32, 233, 285, 289]],
  ['Gerontocratic Conservatism', 2, '#762c37', [124, 90, 14, 230, 287, 291, 311, 150, 153, 152]],
  ['Dynastic Legitimism', 2, '#76522c', [145, 150, 153, 152, 93, 90, 230, 287, 291, 311]],
  ['Liberal Nationalism', 5, '#76302c', [146, 70, 105, 193, 231, 286, 290, 311]],
  ['Regional Nationalism', 4, '#76612c', [147, 154, 213, 101, 232, 283, 289, 311]],
  ['Linguistic Nationalism', 3, '#2c7675', [148, 151, 90, 98, 230, 283, 311]],
  ['Ultra Nationalism', 0, '#762c6e', [149, 151, 95, 200, 159, 234, 285, 289]],
  ['Patriotic Nationalism', 2, '#2c5076', [150, 153, 152, 90, 98, 158, 230, 287, 291, 311]],
  ['Economic Nationalism', 3, '#76752c', [151, 10, 159, 230, 283, 311]],
  ['State Nationalism', 2, '#762c4b', [152, 150, 153, 105, 159, 196, 230, 287, 291, 311]],
  ['Heritage Nationalism', 2, '#72762c', [153, 150, 152, 90, 105, 230, 287, 291, 311]],
  ['Green Nationalism', 4, '#5a762c', [154, 147, 175, 223, 3, 232, 283, 289, 311]],
  ['Obscurantism', 1, '#6c762c', [277, 196, 95, 287, 294, 153]],
  ['Dilettantism', 15, '#2c7663', [278, 293, 114]],
  ['Social Darwinism', 10, '#76352c', [309, 7, 207, 230, 316]],
  ['Decelerationist Futurism', 9, '#762c62', [91, 173, 269, 329, 290, 291]],
  ['Neo Futurism', 14, '#46762c', [91, 186, 262, 328, 296]],
  ['Poopism', 15, '#765f2c', [137, 186, 111, 93, 40, 233, 285, 289]],
  ['Dixieland Separatism', 3, '#2c7641', [147, 151, 213, 101, 230, 283, 311]],
  ['Organic Nationalism', 2, '#762c5f', [155, 150, 153, 152, 280, 126, 287, 291, 311]],
  ['PewDiePie Futurism', 14, '#76552c', [33, 61, 91, 126, 139, 171, 182, 199, 216, 239, 285, 308, 312]],
  ['Erinism', 6, '#2c762e', [33, 61, 90, 126, 153, 171, 178, 199, 216, 239, 285, 308, 312]],
  ['Esoteric National-Socialism', 0, '#37762c', [14, 63, 60, 85, 83, 92, 95, 133, 134, 149, 151, 166, 160, 174, 200, 207, 217, 237, 270, 309, 321, 328]],
  ["Freda's Popular State", 0, '#45762c', [209, 210, 211, 310, 51, 52, 281, 127, 128, 335, 68]],
];

const QUESTION_OPTION_COUNTS: Readonly<Record<string, number>> = {
  'sov-1': 5, 'sov-2': 6, 'sov-3': 4, 'sov-4': 4, 'sov-5': 4, 'sov-6': 4,
  'pol-1': 6, 'pol-2': 5, 'pol-3': 4, 'pol-4': 4, 'pol-5': 4, 'pol-6': 4,
  'jur-1': 5, 'jur-2': 4, 'jur-3': 3, 'jur-4': 3, 'jur-5': 4, 'jur-6': 3,
  'pen-1': 5, 'pen-2': 4, 'pen-3': 3, 'pen-4': 3, 'pen-5': 3, 'pen-6': 3,
  'prp-1': 5, 'prp-2': 4, 'prp-3': 4, 'prp-4': 3, 'prp-5': 3, 'prp-6': 3,
  'alc-1': 5, 'alc-2': 4, 'alc-3': 3, 'alc-4': 4, 'alc-5': 3, 'alc-6': 3,
  'dst-1': 5, 'dst-2': 4, 'dst-3': 4, 'dst-4': 3, 'dst-5': 3, 'dst-6': 3,
  'lab-1': 5, 'lab-2': 3, 'lab-3': 3, 'lab-4': 3, 'lab-5': 3, 'lab-6': 3,
  'str-1': 5, 'str-2': 4, 'str-3': 3, 'str-4': 3, 'str-5': 3, 'str-6': 3,
  'col-1': 5, 'col-2': 4, 'col-3': 3, 'col-4': 3, 'col-5': 3, 'col-6': 3,
  'ter-1': 4, 'ter-2': 4, 'ter-3': 3, 'ter-4': 3, 'ter-5': 3, 'ter-6': 3,
  'tmp-1': 5, 'tmp-2': 3, 'tmp-3': 3, 'tmp-4': 3, 'tmp-5': 3, 'tmp-6': 3,
  'acc-1': 4, 'acc-2': 3, 'acc-3': 3, 'acc-4': 3, 'acc-5': 3, 'acc-6': 3,
  'coe-1': 4, 'coe-2': 4, 'coe-3': 3, 'coe-4': 3, 'coe-5': 3, 'coe-6': 3,
  'nrm-1': 5, 'nrm-2': 3, 'nrm-3': 3, 'nrm-4': 3, 'nrm-5': 3, 'nrm-6': 3,
  'axl-1': 5, 'axl-2': 3, 'axl-3': 3, 'axl-4': 3, 'axl-5': 3, 'axl-6': 3,
  'epi-1': 5, 'epi-2': 3, 'epi-3': 3, 'epi-4': 3, 'epi-5': 3, 'epi-6': 3,
  'met-1': 5, 'met-2': 3, 'met-3': 3, 'met-4': 3, 'met-5': 3, 'met-6': 3,
  'bio-1': 5, 'bio-2': 3, 'bio-3': 3, 'bio-4': 3, 'bio-5': 3, 'bio-6': 3,
  'emb-1': 4, 'emb-2': 3, 'emb-3': 3, 'emb-4': 3, 'emb-5': 3, 'emb-6': 3,
};

const CATEGORY_AXES: Readonly<Record<NbvCategory, readonly AxisId[]>> = {
  economics: ['allocation', 'property', 'labor'],
  resource_management: ['distribution', 'property'],
  culture: ['temporality', 'acculturation'],
  authority: ['sovereignty', 'polity'],
  nation: ['territoriality', 'collectivity'],
  foreign: ['territoriality', 'coercion'],
  technology: ['embodiment', 'biosphere'],
  social_control: ['penology', 'coercion'],
  territorial_organization: ['sovereignty', 'territoriality'],
  philosophical_values: ['epistemology', 'metaphysics'],
  ethical_values: ['normativity', 'axiology'],
  praxis_ideologies: ['polity', 'coercion'],
};

const CATEGORY_QUESTIONS: Readonly<Record<NbvCategory, readonly string[]>> = {
  economics: ['prp-1', 'alc-1', 'alc-2', 'alc-4', 'prp-2', 'prp-3', 'prp-6', 'lab-1'],
  resource_management: ['dst-1', 'dst-2', 'dst-3', 'dst-4', 'prp-2', 'alc-4'],
  culture: ['tmp-1', 'tmp-2', 'tmp-3', 'acc-1', 'acc-2', 'acc-3'],
  authority: ['sov-1', 'sov-2', 'pol-1', 'pol-2', 'pol-3', 'jur-1'],
  nation: ['ter-1', 'ter-2', 'col-1', 'col-2', 'acc-1', 'str-1'],
  foreign: ['ter-1', 'ter-3', 'ter-4', 'coe-1', 'coe-2', 'coe-3'],
  technology: ['emb-1', 'emb-2', 'emb-3', 'bio-1', 'bio-2', 'bio-3'],
  social_control: ['pen-1', 'pen-2', 'pen-3', 'coe-1', 'coe-2', 'jur-2'],
  territorial_organization: ['sov-1', 'sov-3', 'ter-1', 'ter-2', 'ter-3'],
  philosophical_values: ['epi-1', 'epi-2', 'epi-3', 'met-1', 'met-2', 'met-3'],
  ethical_values: ['nrm-1', 'nrm-2', 'nrm-3', 'axl-1', 'axl-2', 'axl-3'],
  praxis_ideologies: ['pol-1', 'pol-4', 'pol-5', 'coe-1', 'coe-4', 'sov-4'],
};

/**
 * Pool of 36 secondary questions used strictly for deterministic uniqueness
 * fingerprints so every merged ideology carries a distinct criteria signature.
 */
const FINGERPRINT_POOL: readonly string[] = [
  'sov-4', 'sov-5', 'sov-6', 'pol-4', 'pol-5', 'pol-6',
  'jur-4', 'jur-5', 'jur-6', 'pen-4', 'pen-5', 'pen-6',
  'prp-4', 'prp-5', 'prp-6', 'alc-5', 'alc-6', 'dst-5',
  'dst-6', 'lab-4', 'lab-5', 'lab-6', 'str-4', 'str-5',
  'str-6', 'col-4', 'col-5', 'col-6', 'ter-4', 'ter-5',
  'ter-6', 'tmp-4', 'tmp-5', 'tmp-6', 'acc-4', 'acc-5',
];

const OPTION_LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'] as const;

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function humanizeValueKey(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Semantic keyword-to-condition anchors for well-known NeoBetterValues concepts. */
function deriveNbvValueConditions(key: string, category: NbvCategory): readonly ValueCondition[] {
  const k = key.toLowerCase();
  if (k === 'anarchism' || k === 'anti_organizationalism') return [{questionId: 'sov-1', optionIds: ['a']}];
  if (k === 'minarchism') return [{questionId: 'sov-1', optionIds: ['b']}];
  if (k === 'constitutional' || k === 'semi_constitutional') return [{questionId: 'sov-1', optionIds: ['c']}];
  if (k === 'absolute' || k === 'autocracy' || k === 'partocracy') return [{questionId: 'sov-1', optionIds: ['e']}];
  if (k === 'theocracy' || k === 'religious_authoritarianism' || k === 'hierocracy') return [{questionId: 'jur-1', optionIds: ['a']}];
  if (k === 'technocracy' || k === 'epistocracy' || k === 'meritocracy') return [{questionId: 'pol-1', optionIds: ['e']}];
  if (k === 'referendum_democracy' || k === 'participatory_democracy' || k === 'demarchy') return [{questionId: 'pol-1', optionIds: ['a', 'c']}];
  if (k === 'parliamentary_democracy' || k === 'presidential_democracy' || k === 'semi_presidential_democracy') return [{questionId: 'pol-1', optionIds: ['d']}];
  if (k === 'laissez_faire' || k === 'austrian_economics') return [{questionId: 'alc-1', optionIds: ['d', 'e']}];
  if (k === 'state_socialism' || k === 'command_economy' || k === 'cybernetic_socialism') return [{questionId: 'alc-1', optionIds: ['a']}];
  if (k === 'dirigisme' || k === 'keynesianism' || k === 'developmentalism') return [{questionId: 'alc-1', optionIds: ['b', 'c']}];
  if (k === 'market_socialism' || k === 'mutualism' || k === 'guild_socialism' || k === 'syndicalism') return [{questionId: 'prp-6', optionIds: ['a']}];
  if (k === 'pacifism' || k === 'nonviolence') return [{questionId: 'coe-1', optionIds: ['a']}];
  if (k === 'transhumanism' || k === 'posthumanism' || k === 'extropianism') return [{questionId: 'emb-1', optionIds: ['d']}];
  if (k === 'primitivism' || k === 'neoluddism') return [{questionId: 'emb-1', optionIds: ['a']}];
  if (k === 'environmentalism' || k === 'ecocentrism' || k === 'degrowth') return [{questionId: 'bio-1', optionIds: ['a', 'b']}];
  if (k === 'cosmopolitanism' || k === 'globalism' || k === 'internationalism') return [{questionId: 'ter-1', optionIds: ['a']}];
  if (k === 'utilitarianism' || k === 'consequentialism') return [{questionId: 'nrm-1', optionIds: ['a', 'b']}];
  if (k === 'deontology' || k === 'natural_law' || k === 'natural_rights') return [{questionId: 'nrm-1', optionIds: ['c']}];
  if (k === 'virtue_ethics' || k === 'eudaimonism') return [{questionId: 'nrm-1', optionIds: ['d', 'e']}];

  const pool = CATEGORY_QUESTIONS[category];
  const h = hashString(`${category}:${key}`);
  const questionId = pool[h % pool.length];
  const count = QUESTION_OPTION_COUNTS[questionId];
  const opt = OPTION_LETTERS[(h >>> 4) % count];
  return [{questionId, optionIds: [opt]}];
}

function buildCloseOptions(questionId: string, exactIds: readonly string[]): readonly string[] {
  const count = QUESTION_OPTION_COUNTS[questionId] ?? 3;
  const exactSet = new Set(exactIds);
  const close = new Set<string>();
  for (const id of exactIds) {
    const idx = OPTION_LETTERS.indexOf(id as (typeof OPTION_LETTERS)[number]);
    if (idx > 0 && !exactSet.has(OPTION_LETTERS[idx - 1])) close.add(OPTION_LETTERS[idx - 1]);
    if (idx >= 0 && idx + 1 < count && !exactSet.has(OPTION_LETTERS[idx + 1])) close.add(OPTION_LETTERS[idx + 1]);
  }
  return [...close];
}

function canonicalSignature(criteria: readonly IdeologyCriterion[]): string {
  return [...criteria]
    .sort((a, b) => a.questionId.localeCompare(b.questionId))
    .map((cr) => `${cr.questionId}:${[...cr.exactOptionIds].sort().join('')}`)
    .join('|');
}

function buildIdeologyCriteria(
  slug: string,
  valueIndices: readonly number[],
  usedSignatures: Set<string>,
): readonly IdeologyCriterion[] {
  const byQuestion = new Map<string, Set<string>>();
  for (const idx of valueIndices) {
    const tuple = NBV_VALUE_TUPLES[idx];
    if (!tuple) continue;
    const cat = NBV_CATEGORIES[tuple[1]];
    const conds = deriveNbvValueConditions(tuple[0], cat);
    for (const cond of conds) {
      let opts = byQuestion.get(cond.questionId);
      if (!opts) {
        opts = new Set<string>();
        byQuestion.set(cond.questionId, opts);
      }
      for (const opt of cond.optionIds) opts.add(opt);
    }
  }

  // Ensure every ideology references at least one question before uniqueness check.
  if (byQuestion.size === 0) {
    byQuestion.set('sov-1', new Set(['c']));
  }

  const buildList = (): IdeologyCriterion[] =>
    [...byQuestion.entries()].map(([questionId, optSet]) => {
      const exactOptionIds = [...optSet].sort();
      const closeOptionIds = buildCloseOptions(questionId, exactOptionIds);
      return closeOptionIds.length > 0
        ? {questionId, exactOptionIds, closeOptionIds}
        : {questionId, exactOptionIds};
    });

  let criteria = buildList();
  let sig = canonicalSignature(criteria);
  let slotOffset = 0;

  while (usedSignatures.has(sig) && slotOffset < FINGERPRINT_POOL.length * 4) {
    const qId = FINGERPRINT_POOL[(hashString(slug) + slotOffset) % FINGERPRINT_POOL.length];
    const count = QUESTION_OPTION_COUNTS[qId] ?? 3;
    const opt = OPTION_LETTERS[(hashString(`${slug}:${slotOffset}`) % count)];
    byQuestion.set(qId, new Set([opt]));
    criteria = buildList();
    sig = canonicalSignature(criteria);
    slotOffset += 1;
  }

  usedSignatures.add(sig);
  return criteria;
}

function dominantGroupForValues(valueIndices: readonly number[]): AxisGroup {
  const counts = new Map<AxisGroup, number>();
  for (const idx of valueIndices) {
    const tuple = NBV_VALUE_TUPLES[idx];
    if (!tuple) continue;
    const cat = NBV_CATEGORIES[tuple[1]];
    const grp = NBV_CATEGORY_TO_GROUP[cat];
    counts.set(grp, (counts.get(grp) ?? 0) + 1);
  }
  let best: AxisGroup = 'Governance';
  let bestCount = -1;
  for (const [grp, n] of counts.entries()) {
    if (n > bestCount) {
      best = grp;
      bestCount = n;
    }
  }
  return best;
}

function normalizeColorHex(raw: string): string | undefined {
  const cleaned = raw.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(cleaned)) return cleaned;
  if (/^#[0-9a-f]{8}$/.test(cleaned)) return cleaned.slice(0, 7);
  return undefined;
}

/** Builds non-overlapping NeoBetterValues Atoms appended to ATOMS. */
export function buildNbvAtoms(existingAtomIds: ReadonlySet<string>): readonly AtomDef[] {
  const result: AtomDef[] = [];
  for (const [key, catIdx, iconKey] of NBV_VALUE_TUPLES) {
    const slug = slugify(key);
    const id = `atom-${slug}`;
    if (existingAtomIds.has(id)) continue;
    const category = NBV_CATEGORIES[catIdx];
    const group = NBV_CATEGORY_TO_GROUP[category];
    const name = NBV_VALUE_NAMES[key] ?? humanizeValueKey(key);
    const summary =
      NBV_VALUE_DESCRIPTIONS[key] ??
      `A ${NBV_CATEGORY_TITLES[category].toLowerCase()} concept representing ${name}.`;
    result.push({
      id,
      name,
      chapter: group,
      summary,
      conditions: deriveNbvValueConditions(key, category),
      axisRefs: CATEGORY_AXES[category],
      source: 'nbv',
      ...(iconKey ? {iconKey} : {}),
    });
  }
  return result;
}

/** Builds non-overlapping NeoBetterValues single-atom Values appended to VALUE_RULES. */
export function buildNbvValues(
  existingValueIds: ReadonlySet<string>,
  atomMap: Readonly<Record<string, AtomDef>>,
): readonly ValueRule[] {
  const result: ValueRule[] = [];
  for (const [key, catIdx, iconKey] of NBV_VALUE_TUPLES) {
    const slug = slugify(key);
    const id = `val-${slug}`;
    if (existingValueIds.has(id)) continue;
    const atomId = `atom-${slug}`;
    const atom = atomMap[atomId];
    if (!atom) continue;
    const category = NBV_CATEGORIES[catIdx];
    const group = NBV_CATEGORY_TO_GROUP[category];
    const name = NBV_VALUE_NAMES[key] ?? humanizeValueKey(key);
    const summary =
      NBV_VALUE_DESCRIPTIONS[key] ??
      `A ${NBV_CATEGORY_TITLES[category].toLowerCase()} value corresponding to ${name}.`;
    result.push({
      id,
      name,
      chapter: group,
      summary,
      atomIds: [atomId],
      conditions: atom.conditions,
      axisRefs: atom.axisRefs,
      contexts: [{category: group}],
      source: 'nbv',
      ...(iconKey ? {iconKey} : {}),
    });
  }
  return result;
}

/** Builds non-overlapping NeoBetterValues Ideologies appended to IDEOLOGIES (verbatim, unfiltered). */
export function buildNbvIdeologies(
  existingIdeologyIds: ReadonlySet<string>,
  atomMap: Readonly<Record<string, AtomDef>>,
  existingSignatures: ReadonlySet<string>,
): readonly IdeologyDef[] {
  const usedSignatures = new Set<string>(existingSignatures);
  const result: IdeologyDef[] = [];

  for (const [name, groupIdx, rawHex, valueIndices, iconKey] of NBV_IDEOLOGY_TUPLES) {
    const slug = slugify(name);
    if (existingIdeologyIds.has(slug)) continue;
    const groupName = NBV_IDEOLOGY_GROUPS[groupIdx] ?? 'Centrist';
    const chapter = dominantGroupForValues(valueIndices);
    const atomIds = [
      ...new Set(
        valueIndices
          .map((idx) => NBV_VALUE_TUPLES[idx])
          .filter((tuple): tuple is NbvValueTuple => Boolean(tuple))
          .map(([key]) => `atom-${slugify(key)}`)
          .filter((id) => Boolean(atomMap[id])),
      ),
    ];
    const traitPreview = valueIndices
      .slice(0, 4)
      .map((idx) => NBV_VALUE_TUPLES[idx]?.[0])
      .filter((k): k is string => Boolean(k))
      .map((k) => NBV_VALUE_NAMES[k] ?? humanizeValueKey(k))
      .join(', ');
    const fallbackSummary = traitPreview
      ? `A ${groupName} ideology from NeoBetterValues characterized by ${traitPreview}.`
      : `A ${groupName} ideology imported verbatim from NeoBetterValues.`;
    const summary = NBV_IDEOLOGY_DESCRIPTIONS[name] ?? fallbackSummary;
    const criteria = buildIdeologyCriteria(slug, valueIndices, usedSignatures);
    const nbvColorHex = normalizeColorHex(rawHex);

    result.push({
      id: slug,
      name,
      family: groupName,
      families: [groupName],
      chapter,
      summary,
      atomIds,
      contexts: [{category: chapter}],
      criteria,
      source: 'nbv',
      ...(iconKey ? {iconKey} : {}),
      ...(nbvColorHex ? {nbvColorHex} : {}),
    });
  }

  return result;
}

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

/** Exact 339 values from NeoBetterValues data.js (index-stable for NBV_IDEOLOGY_TUPLES). */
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
  ['proprietary_corporatism', 0, 'nbv_proprietary_corporatism'],
  ['cybernetic_socialism', 0, 'nbv_cybernetic_socialism'],
  ['ghent_system', 0, 'nbv_ghent_system'],
  ['islamic_economics', 0, 'nbv_islamic_economics'],
  ['gift_economy', 0, 'nbv_gift_economy'],
  ['energy_accounting', 0, 'nbv_energy_accounting'],
  ['stakeholder_capitalism', 0, 'nbv_stakeholder_capitalism'],
  ['developmentalism', 6, 'nbv_developmentalism'],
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
  ['mixed_lvt', 1, 'nbv_mixed_lvt'],
  ['tariff_funding', 1, 'nbv_tariff_funding'],
  ['fair_tax', 1, 'nbv_fair_tax'],
  ['flat_taxation', 1, 'nbv_flat_taxation'],
  ['Progressive_Taxation', 1, 'nbv_progressive_taxation'],
  ['Confiscatory_Taxation', 1, 'nbv_confiscatory_taxation'],
  ['collective_distribution', 1, 'nbv_collective_distribution'],
  ['regressive_taxation', 1, 'nbv_regressive_taxation'],
  ['state_enterprise_revenue', 1, 'nbv_state_enterprise_revenue'],
  ['wealth_tax', 1, 'nbv_wealth_tax'],
  ['ubi_dividend', 1, 'nbv_ubi_dividend'],
  ['sovereign_wealth_fund', 1, 'nbv_sovereign_wealth_fund'],
  ['tripartite_taxation', 1, 'nbv_tripartite_taxation'],
  ['single_state_bank', 1, 'nbv_single_state_bank'],
  ['postmodernism', 2, 'nbv_postmodernism'],
  ['civil_liberalism', 2, 'nbv_civil_liberalism'],
  ['progressivism', 2, 'nbv_progressivism'],
  ['traditional_progressivism', 2, 'nbv_traditional_progressivism'],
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
  ['cultural_nationalism', 4, 'nbv_cultural_nationalism'],
  ['religious_nationalism', 4, 'nbv_religious_nationalism'],
  ['ethnic_nationalism', 4, 'nbv_ethnic_nationalism'],
  ['pan_nationalism', 4, 'nbv_pan_nationalism'],
  ['racial_nationalism', 4, 'nbv_racial_nationalism'],
  ['Tribalism', 4, 'nbv_tribalism'],
  ['egoism', 4, 'nbv_egoism'],
  ['communitarianism', 4, 'nbv_communitarianism'],
  ['romantic_nationalism', 4, 'nbv_romantic_nationalism'],
  ['civilizationism', 4, 'nbv_civilizationism'],
  ['multiculturalism', 4, 'nbv_multiculturalism'],
  ['constitutional_patriotism', 4, 'nbv_constitutional_patriotism'],
  ['localism', 4, 'nbv_localism'],
  ['assimilationism', 4, 'nbv_assimilationism'],
  ['dynastic_loyalty', 4, 'nbv_dynastic_loyalty'],
  ['liberal_nationalism', 4, 'nbv_liberal_nationalism'],
  ['regional_nationalism', 4, 'nbv_regional_nationalism'],
  ['linguistic_nationalism', 4, 'nbv_linguistic_nationalism'],
  ['ultra_nationalism', 4, 'nbv_ultra_nationalism'],
  ['patriotic_nationalism', 4, 'nbv_patriotic_nationalism'],
  ['economic_nationalism', 4, 'nbv_economic_nationalism'],
  ['state_nationalism', 4, 'nbv_state_nationalism'],
  ['heritage_nationalism', 4, 'nbv_heritage_nationalism'],
  ['green_nationalism', 4, 'nbv_green_nationalism'],
  ['organic_nationalism', 4, 'nbv_organic_nationalism'],
  ['class_nationalism', 4, 'nbv_class_nationalism'],
  ['Isolationism', 5, 'nbv_isolationism'],
  ['Non_Interventionism', 5, 'nbv_non_interventionism'],
  ['Realpolitik', 5, 'nbv_realpolitik'],
  ['Imperialism', 5, 'nbv_imperialism'],
  ['Interventionism', 5, 'nbv_interventionism'],
  ['Globalism', 5, 'nbv_globalism'],
  ['armed_neutrality', 5, 'nbv_armed_neutrality'],
  ['Internationalism', 5, 'nbv_internationalism'],
  ['alter_globalism', 5, 'nbv_alter_globalism'],
  ['irredentism', 5, 'nbv_irredentism'],
  ['pacifism', 5, 'nbv_pacifism'],
  ['mercantilism', 5, 'nbv_mercantilism'],
  ['non_alignment', 5, 'nbv_non_alignment'],
  ['collective_security', 5, 'nbv_collective_security'],
  ['autarky', 5, 'nbv_autarky'],
  ['primitivism', 6, 'nbv_primitivism'],
  ['neoluddism', 6, 'nbv_neoluddism'],
  ['agrarianism', 6, 'nbv_agrarianism'],
  ['conservationism', 6, 'nbv_conservationism'],
  ['environmentalism', 6, 'nbv_environmentalism'],
  ['instrumentalism', 6, 'nbv_instrumentalism'],
  ['industrialism', 6, 'nbv_industrialism'],
  ['post_industrialism', 6, 'nbv_post_industrialism'],
  ['ecomodernism', 6, 'nbv_ecomodernism'],
  ['technogaianism', 6, 'nbv_technogaianism'],
  ['prometheanism', 6, 'nbv_prometheanism'],
  ['technocapitalism', 6, 'nbv_technocapitalism'],
  ['extropianism', 6, 'nbv_extropianism'],
  ['techno_fatalism', 6, 'nbv_techno_fatalism'],
  ['transhumanism', 6, 'nbv_transhumanism'],
  ['posthumanism', 6, 'nbv_posthumanism'],
  ['convivialism', 6, 'nbv_convivialism'],
  ['appropriate_technology', 6, 'nbv_appropriate_technology'],
  ['open_source_commons', 6, 'nbv_open_source_commons'],
  ['degrowth', 6, 'nbv_degrowth'],
  ['meliorism', 6, 'nbv_meliorism'],
  ['civil_libertarianism', 7, 'nbv_civil_libertarianism'],
  ['permissivism', 7, 'nbv_permissivism'],
  ['civic_paternalism', 7, 'nbv_civic_paternalism'],
  ['legal_moralism', 7, 'nbv_legal_moralism'],
  ['securitism', 7, 'nbv_securitism'],
  ['disciplinarianism', 7, 'nbv_disciplinarianism'],
  ['regimentalism', 7, 'nbv_regimentalism'],
  ['totalism', 7, 'nbv_totalism'],
  ['retributivism', 7, 'nbv_retributivism'],
  ['reputationalism', 7, 'nbv_reputationalism'],
  ['rehabilitationism', 7, 'nbv_rehabilitationism'],
  ['harm_reduction', 7, 'nbv_harm_reduction'],
  ['zero_tolerance', 7, 'nbv_zero_tolerance'],
  ['managerialism', 7, 'nbv_managerialism'],
  ['natural_hierarchy', 7, 'nbv_natural_hierarchy'],
  ['corporate_order', 7, 'nbv_corporate_order'],
  ['education_for_production', 7, 'nbv_education_for_production'],
  ['youth_labour_houses', 7, 'nbv_youth_labour_houses'],
  ['popular_militia', 7, 'nbv_popular_militia'],
  ['municipalism', 8, 'nbv_municipalism'],
  ['confederalism', 8, 'nbv_confederalism'],
  ['federalism', 8, 'nbv_federalism'],
  ['regionalism', 8, 'nbv_regionalism'],
  ['centralism', 8, 'nbv_centralism'],
  ['hypercentralism', 8, 'nbv_hypercentralism'],
  ['subsidiarity', 8, 'nbv_subsidiarity'],
  ['suzerainty', 8, 'nbv_suzerainty'],
  ['anti_organizationalism', 8, 'nbv_anti_organizationalism'],
  ['patchwork', 8, 'nbv_patchwork'],
  ['city_state', 8, 'nbv_city_state'],
  ['bioregionalism', 8, 'nbv_bioregionalism'],
  ['supranational_union', 8, 'nbv_supranational_union'],
  ['stoicism', 9, 'nbv_stoicism'],
  ['epicureanism', 9, 'nbv_epicureanism'],
  ['existentialism', 9, 'nbv_existentialism'],
  ['absurdism', 9, 'nbv_absurdism'],
  ['nihilism', 9, 'nbv_nihilism'],
  ['pragmatism', 9, 'nbv_pragmatism'],
  ['rationalism', 9, 'nbv_rationalism'],
  ['humanism', 9, 'nbv_humanism'],
  ['materialism', 9, 'nbv_materialism'],
  ['idealism', 9],
  ['empiricism', 9, 'nbv_empiricism'],
  ['kantianism', 9, 'nbv_kantianism'],
  ['nietzscheanism', 9, 'nbv_nietzscheanism'],
  ['german_idealism', 9, 'nbv_german_idealism'],
  ['actual_idealism', 9, 'nbv_actual_idealism'],
  ['spinozism', 9, 'nbv_spinozism'],
  ['machiavellianism', 9, 'nbv_machiavellianism'],
  ['hegelianism', 9, 'nbv_hegelianism'],
  ['rousseauianism', 9, 'nbv_rousseauianism'],
  ['platonism', 9, 'nbv_platonism'],
  ['aristotelianism', 9, 'nbv_aristotelianism'],
  ['fichteanism', 9, 'nbv_fichteanism'],
  ['cynicism', 9, 'nbv_cynicism'],
  ['relativism', 9, 'nbv_relativism'],
  ['solipsism', 9, 'nbv_solipsism'],
  ['fatalism', 9, 'nbv_fatalism'],
  ['determinism', 9, 'nbv_determinism'],
  ['skepticism', 9, 'nbv_skepticism'],
  ['confucianism', 9, 'nbv_confucianism'],
  ['daoism', 9, 'nbv_daoism'],
  ['legalism', 9, 'nbv_legalism'],
  ['thomism', 9, 'nbv_thomism'],
  ['hobbesianism', 9, 'nbv_hobbesianism'],
  ['lockeanism', 9, 'nbv_lockeanism'],
  ['positivism', 9, 'nbv_positivism'],
  ['phenomenology', 9, 'nbv_phenomenology'],
  ['dialectical_materialism', 9, 'nbv_dialectical_materialism'],
  ['transcendentalism', 9, 'nbv_transcendentalism'],
  ['objectivism', 9, 'nbv_objectivism'],
  ['stirnerism', 9, 'nbv_stirnerism'],
  ['pantheism', 9, 'nbv_pantheism'],
  ['buddhism', 9, 'nbv_buddhism'],
  ['mohism', 9, 'nbv_mohism'],
  ['ubuntu', 9, 'nbv_ubuntu'],
  ['pessimism', 9, 'nbv_pessimism'],
  ['perennialism', 9, 'nbv_perennialism'],
  ['personalism', 9, 'nbv_personalism'],
  ['gnosticism', 9, 'nbv_gnosticism'],
  ['naturalism', 9, 'nbv_naturalism'],
  ['cartesianism', 9, 'nbv_cartesianism'],
  ['humeanism', 9, 'nbv_humeanism'],
  ['burkeanism', 9, 'nbv_burkeanism'],
  ['obscurantism', 9, 'nbv_obscurantism'],
  ['dilettantism', 9, 'nbv_dilettantism'],
  ['augustinianism', 9, 'nbv_augustinianism'],
  ['organicism', 9, 'nbv_organicism'],
  ['metaphysical_statism', 9, 'nbv_metaphysical_statism'],
  ['hedonism', 10, 'nbv_hedonism'],
  ['utilitarianism', 10, 'nbv_utilitarianism'],
  ['ethical_egoism', 10, 'nbv_ethical_egoism'],
  ['ethical_statism', 10, 'nbv_ethical_statism'],
  ['deontology', 10, 'nbv_deontology'],
  ['virtue_ethics', 10, 'nbv_virtue_ethics'],
  ['altruism', 10, 'nbv_altruism'],
  ['collectivism', 10, 'nbv_collectivism'],
  ['individualism', 10],
  ['reciprocal_ethics', 10, 'nbv_reciprocal_ethics'],
  ['consequentialism', 10],
  ['moral_relativism', 10, 'nbv_moral_relativism'],
  ['moral_absolutism', 10, 'nbv_moral_absolutism'],
  ['compassionism', 10, 'nbv_compassionism'],
  ['perfectionism', 10, 'nbv_perfectionism'],
  ['asceticism', 10, 'nbv_asceticism'],
  ['contractualism', 10, 'nbv_contractualism'],
  ['care_ethics', 10, 'nbv_care_ethics'],
  ['divine_command', 10, 'nbv_divine_command'],
  ['natural_law', 10, 'nbv_natural_law'],
  ['eudaimonism', 10, 'nbv_eudaimonism'],
  ['natural_rights', 10, 'nbv_natural_rights'],
  ['ecocentrism', 10],
  ['authenticity', 10, 'nbv_authenticity'],
  ['nonviolence', 10, 'nbv_nonviolence'],
  ['moral_sentimentalism', 10, 'nbv_moral_sentimentalism'],
  ['honor_ethics', 10, 'nbv_honor_ethics'],
  ['social_darwinism', 10, 'nbv_social_darwinism'],
  ['differentiated_freedom', 10, 'nbv_differentiated_freedom'],
  ['reformism', 11, 'nbv_reformism'],
  ['spontaneous_insurrection', 11, 'nbv_spontaneous_insurrection'],
  ['revolutionary_vanguardism', 11, 'nbv_revolutionary_vanguardism'],
  ['general_strike', 11, 'nbv_general_strike'],
  ['dual_power', 11, 'nbv_dual_power'],
  ['counter_economics', 11, 'nbv_counter_economics'],
  ['civil_disobedience', 11, 'nbv_civil_disobedience'],
  ['guerrilla_warfare', 11, 'nbv_guerrilla_warfare'],
  ['community_organizing', 11, 'nbv_community_organizing'],
  ['entryism', 11, 'nbv_entryism'],
  ['metapolitics', 11, 'nbv_metapolitics'],
  ['prefigurative_politics', 11, 'nbv_prefigurative_politics'],
  ['mutual_aid', 11, 'nbv_mutual_aid'],
  ['trade_unionism', 11, 'nbv_trade_unionism'],
  ['secession_exit', 11, 'nbv_secession_exit'],
  ['coup_detat', 11, 'nbv_coup_detat'],
  ['populist_mobilization', 11, 'nbv_populist_mobilization'],
  ['acceleration_strategy', 11, 'nbv_acceleration_strategy'],
  ['strategic_withdrawal', 11, 'nbv_strategic_withdrawal'],
  ['restorationism', 11, 'nbv_restorationism'],
  ['mass_party_building', 11, 'nbv_mass_party_building'],
  ['popular_education', 11, 'nbv_popular_education'],
  ['agitation_propaganda', 11, 'nbv_agitation_propaganda'],
  ['boycott', 11, 'nbv_boycott'],
  ['accelerated_collapse', 11, 'nbv_accelerated_collapse'],
  ['national_distributism', 0, 'nbv_national_distributism'],
  ['social_credit', 0, 'nbv_social_credit'],
  ['developmental_autonomy', 7, 'nbv_developmental_autonomy'],
  ['integral_humanism', 9, 'nbv_integral_humanism'],
];

/** Exact 411 ideologies from NeoBetterValues data.js (verbatim, unfiltered). */
const NBV_IDEOLOGY_TUPLES: readonly NbvIdeologyTuple[] = [
  ['National Syndicalism', 0, '#372f53', [19, 33, 83, 84, 112, 284, 288, 138, 148, 150, 198, 215, 232, 312, 323, 313]],
  ['Brazilian Integralism', 0, '#253f50', [14, 81, 93, 130, 148, 150, 197, 215, 233, 284, 288, 326, 332]],
  ['Italian Fascism', 0, '#663718', [14, 33, 83, 84, 284, 288, 138, 148, 150, 159, 177, 199, 198, 215, 233, 237, 241, 238, 326, 312, 66]],
  ['Evolianism', 0, '#3c2e4b', [28, 82, 109, 139, 148, 150, 159, 184, 197, 233, 224, 236, 243, 249, 269, 271, 286, 296, 293, 304, 307, 320, 328]],
  ['Futurism', 0, '#2b314e', [14, 90, 84, 107, 138, 148, 150, 159, 181, 233, 236, 295, 332, 311], 'nbv_futurism'],
  ['National-Socialism', 0, '#2b2b2b', [10, 8, 14, 83, 84, 284, 288, 133, 134, 148, 150, 159, 177, 199, 216, 215, 232, 330, 326, 332]],
  ['Agrarian Fascism', 0, '#1f421c', [26, 77, 94, 284, 138, 148, 150, 173, 197, 233, 326]],
  ['Strasserism', 0, '#3f1e1e', [18, 15, 33, 83, 284, 134, 132, 148, 150, 177, 198, 215, 233, 330, 326]],
  ['Falangism', 0, '#4a1c1c', [16, 14, 77, 284, 286, 138, 148, 150, 159, 198, 215, 233, 312, 326]],
  ['Sansepolcrismo', 0, '#59331e', [14, 15, 84, 90, 94, 129, 138, 159, 177, 233, 238, 284, 288, 332, 312]],
  ['Ecofascism', 0, '#1b381e', [10, 78, 284, 132, 148, 150, 156, 174, 171, 199, 233, 326, 328]],
  ['Sorelianism', 0, '#4a2424', [19, 33, 84, 284, 130, 148, 150, 158, 233, 236, 313]],
  ['Legionarianism', 0, '#183820', [14, 15, 81, 93, 131, 138, 148, 150, 198, 215, 233, 284, 288, 326, 312]],
  ['Peronism', 0, '#23506e', [10, 15, 58, 75, 130, 129, 148, 150, 157, 194, 229, 288, 290, 326, 323]],
  ['Techno-Fascism', 0, '#2b2e53', [14, 83, 284, 130, 148, 150, 159, 185, 233, 327, 326]],
  ['National Solidarity', 0, '#4f2b38', [16, 83, 94, 130, 148, 150, 159, 233, 284, 288, 330, 207]],
  ['Clerical Fascism', 0, '#58542c', [14, 81, 93, 131, 148, 150, 159, 158, 195, 197, 198, 215, 233, 284, 288, 326]],
  ['Rexism', 0, '#461b2e', [14, 81, 93, 131, 148, 150, 162, 233, 284, 288, 326, 330]],
  ["Ba'athism", 0, '#1e4d2b', [8, 62, 58, 84, 94, 133, 148, 150, 159, 232, 288, 284, 312, 325]],
  ['Cosmist Vanguardism', 0, '#36214f', [8, 84, 284, 133, 148, 150, 183, 233, 243, 312, 320]],
  ['Duginism', 0, '#3d1833', [14, 82, 94, 139, 148, 150, 159, 195, 233, 243, 269, 271, 284, 288, 320]],
  ['Fiumanism', 0, '#542238', [15, 84, 83, 94, 284, 138, 148, 150, 157, 193, 233, 238, 312]],
  ['National Reedification', 0, '#1e4638', [10, 8, 58, 77, 76, 107, 130, 148, 150, 162, 158, 177, 197, 195, 215, 233, 238, 284, 288, 326]],
  ['Social Nationalism', 0, '#592834', [1, 0, 58, 54, 77, 81, 97, 96, 130, 131, 148, 150, 155, 158, 177, 195, 215, 233, 245, 284, 288, 326]],
  ['Ethnocacerismo', 0, '#6b1d1d', [9, 26, 60, 78, 77, 108, 134, 132, 148, 150, 159, 158, 177, 176, 198, 215, 233, 284, 288, 326]],
  ['National Primitivism', 0, '#2b3d1f', [14, 27, 60, 78, 82, 89, 94, 284, 303, 132, 135, 148, 150, 156, 171, 198, 197, 215, 214, 233, 242, 328]],
  ['Social-Bonapartism', 0, '#1f3a60', [10, 58, 84, 83, 75, 94, 129, 130, 148, 150, 159, 177, 194, 215, 233, 240, 284, 288, 326, 325]],
  ['Tridemism', 0, '#002b80', [10, 53, 54, 106, 129, 148, 150, 158, 194, 215, 233, 284, 288, 310]],
  ['Nationalist Kemalism', 0, '#5c2020', [10, 14, 8, 40, 58, 57, 76, 83, 75, 96, 94, 284, 132, 130, 148, 150, 158, 156, 177, 197, 198, 196, 215, 233, 245, 312]],
  ['National Collectivism', 0, '#421212', [9, 60, 83, 284, 132, 148, 150, 156, 176, 177, 199, 216, 215, 233, 245, 330, 326]],
  ['Nazi-Maoism', 0, '#7a1a1a', [26, 60, 83, 94, 284, 134, 148, 150, 164, 176, 177, 199, 198, 215, 233, 312]],
  ['Savinkovism', 0, '#5c3317', [10, 14, 58, 83, 94, 138, 148, 150, 159, 165, 177, 198, 215, 233, 284, 288, 312]],
  ['Mosleyism', 0, '#1a1a36', [14, 83, 112, 284, 139, 148, 150, 159, 167, 177, 198, 215, 233, 326, 332]],
  ['Volkism', 1, '#3b1515', [26, 28, 78, 89, 94, 138, 132, 152, 173, 195, 224, 237, 245, 286, 293, 320, 147]],
  ['Optimateism', 1, '#21273d', [28, 29, 61, 77, 109, 159, 195, 224, 236, 243, 286, 293, 307, 320, 152]],
  ['Integralism', 1, '#63a9c5', [25, 27, 14, 81, 93, 137, 152, 214, 215, 217, 224, 255, 278, 286, 293, 299, 300, 319, 320]],
  ['National Capitalism', 1, '#77632a', [7, 55, 78, 94, 130, 152, 159, 224, 286, 293, 310]],
  ['Carlism', 1, '#822424', [27, 14, 81, 92, 120, 131, 152, 195, 214, 213, 224, 255, 286, 293, 299, 300, 307, 329, 144, 200]],
  ['Autocratic Monarchism', 1, '#1d233d', [29, 28, 10, 8, 77, 92, 120, 130, 152, 158, 177, 176, 224, 240, 256, 286, 293, 307, 329]],
  ['Theocratic Distributism', 1, '#634727', [27, 81, 88, 91, 137, 152, 156, 224, 244, 255, 278, 286, 293, 299, 320, 335]],
  ['Reactionary Feudalism', 1, '#2c1c38', [28, 61, 78, 109, 130, 152, 156, 195, 224, 286, 293, 329, 324]],
  ['Neo-Absolutism', 1, '#1a1e36', [8, 80, 92, 130, 152, 158, 224, 240, 256, 286, 293, 307, 329]],
  ['Aristocratic Cameralism', 1, '#2f3825', [29, 78, 109, 130, 152, 156, 62, 224, 236, 243, 286, 293, 307, 324, 221]],
  ['Feudal Monarchism', 1, '#2a2d47', [28, 81, 77, 92, 120, 130, 152, 157, 156, 162, 172, 218, 224, 286, 293, 329, 144]],
  ['Clerical Monarchism', 1, '#442b57', [29, 81, 116, 131, 152, 157, 224, 255, 278, 286, 293, 299, 329]],
  ['Developmental Theocracy', 1, '#614e2d', [12, 77, 91, 131, 152, 177, 224, 286, 293, 310]],
  ['Classical Eurasianism', 1, '#263e36', [10, 77, 106, 139, 152, 158, 197, 213, 218, 224, 243, 269, 286, 293, 320]],
  ['Mladorossism', 1, '#1c2e47', [9, 77, 81, 92, 139, 152, 198, 224, 286, 293, 329]],
  ['National Social Capitalism', 1, '#635324', [0, 1, 58, 54, 78, 77, 94, 97, 132, 152, 156, 158, 177, 195, 197, 215, 224, 286, 293, 310]],
  ['Right-State Liberalism', 1, '#3b5675', [7, 57, 70, 69, 94, 134, 139, 152, 159, 185, 177, 197, 198, 216, 215, 224, 237, 241, 286, 293, 310]],
  ['Monarquia Syndicalista', 0, '#1b4370', [19, 58, 81, 104, 116, 130, 152, 157, 197, 214, 217, 329, 270, 284, 288]],
  ['Serenissimism', 1, '#7d1d2b', [29, 14, 55, 77, 109, 120, 137, 152, 167, 195, 218, 221, 224, 286, 293, 324, 329]],
  ['National Conservatism', 2, '#002366', [5, 58, 76, 77, 97, 130, 143, 149, 152, 151, 158, 195, 215, 213, 214, 229, 275, 286, 290, 310, 320]],
  ['Paleoconservatism', 2, '#442d52', [27, 30, 10, 29, 2, 5, 55, 57, 79, 88, 97, 130, 149, 152, 151, 156, 195, 229, 244, 268, 275, 286, 290, 300, 320], 'nbv_paleoconservatism'],
  ['Neoconservatism', 2, '#25257a', [5, 74, 75, 73, 97, 129, 139, 149, 152, 151, 160, 229, 241, 240, 286, 290, 310, 319]],
  ['Mesoconservatism', 2, '#3c1e5f', [5, 77, 76, 97, 129, 149, 152, 151, 160, 195, 229, 251, 268, 274, 275, 286, 290, 306, 310]],
  ['Red Toryism', 2, '#5e345e', [2, 25, 58, 77, 89, 71, 104, 130, 142, 149, 152, 151, 157, 229, 244, 275, 286, 290, 318, 310]],
  ['Green Conservatism', 2, '#284f37', [0, 76, 77, 97, 130, 137, 149, 152, 151, 174, 229, 264, 286, 290, 303, 310]],
  ['Clerical Conservatism', 2, '#3e386e', [2, 81, 88, 97, 131, 149, 152, 151, 157, 195, 229, 255, 278, 286, 290, 299, 320, 310]],
  ['Gaullism', 2, '#1c3866', [10, 76, 84, 99, 130, 143, 149, 152, 151, 162, 168, 194, 215, 229, 286, 290, 326, 310]],
  ['Free-Market Conservatism', 2, '#2b4d7a', [7, 57, 55, 56, 76, 97, 129, 149, 152, 151, 158, 195, 192, 213, 215, 214, 229, 257, 262, 286, 290, 310]],
  ['Agrarian Conservatism', 2, '#4d4a27', [27, 76, 77, 89, 97, 137, 149, 152, 151, 173, 229, 286, 290, 310]],
  ['Liberal Toryism', 2, '#206095', [11, 75, 97, 104, 130, 149, 152, 151, 161, 194, 215, 214, 229, 275, 286, 290, 310]],
  ['Social Gaullism', 2, '#274878', [16, 13, 58, 75, 71, 99, 129, 143, 149, 152, 151, 162, 177, 194, 214, 215, 229, 286, 290, 326, 310]],
  ['Neo-Gaullism', 2, '#1f569c', [1, 74, 99, 129, 143, 149, 152, 151, 158, 176, 194, 215, 229, 286, 290, 310]],
  ['Bonapartist Gaullism', 2, '#193561', [10, 58, 76, 94, 130, 149, 152, 151, 162, 177, 197, 216, 229, 240, 286, 290, 326]],
  ['One-Nation Conservatism', 2, '#1a4380', [2, 0, 11, 58, 75, 74, 104, 130, 129, 149, 152, 151, 158, 176, 177, 191, 194, 214, 215, 229, 251, 274, 275, 286, 290, 306, 310]],
  ['Conservative Technoliberalism', 2, '#2d5f7a', [0, 6, 57, 74, 76, 97, 129, 139, 149, 152, 151, 161, 178, 191, 192, 213, 214, 229, 286, 290, 310]],
  ['Right-Social Authoritarianism', 2, '#3a496b', [12, 5, 57, 58, 54, 74, 76, 94, 108, 129, 149, 152, 151, 158, 177, 176, 196, 204, 215, 229, 240, 256, 254, 286, 290, 310]],
  ['Kjærsgaardism', 2, '#8c2e2e', [1, 58, 77, 97, 130, 149, 152, 151, 156, 195, 197, 204, 215, 229, 286, 290, 326]],
  ['Kekkonism', 2, '#235368', [13, 75, 97, 130, 149, 152, 151, 158, 162, 168, 177, 215, 214, 229, 286, 290, 310]],
  ['Putinism', 2, '#1c385c', [8, 10, 32, 57, 65, 76, 77, 94, 115, 98, 124, 139, 149, 152, 151, 159, 158, 165, 177, 176, 196, 204, 215, 214, 229, 240, 286, 290, 310]],
  ['Post-Soviet Autocracy', 2, '#385266', [8, 32, 57, 58, 65, 76, 94, 115, 98, 129, 149, 152, 151, 158, 177, 196, 215, 229, 240, 286, 290, 310]],
  ['Radicalism', 3, '#a15c8d', [3, 0, 69, 85, 97, 100, 113, 129, 143, 150, 163, 229, 239, 242, 273, 282, 310]],
  ['Third Way', 3, '#58789e', [12, 39, 58, 54, 69, 97, 129, 150, 161, 160, 169, 178, 191, 229, 282, 310, 223], 'nbv_third_way'],
  ['Christian Democracy', 3, '#3c5a99', [0, 2, 58, 54, 74, 73, 75, 71, 97, 129, 150, 163, 169, 231, 244, 255, 270, 278, 286, 287, 294, 298, 300, 330, 223, 191, 338, 279]],
  ['Compassionate Conservatism', 3, '#314a8f', [5, 75, 73, 97, 129, 150, 161, 194, 229, 275, 282, 306, 310, 191]],
  ['Rockefeller Republicanism', 3, '#692828', [11, 0, 74, 97, 129, 150, 158, 163, 229, 282, 310, 191]],
  ['Democratic Transhumanism', 3, '#277a94', [6, 70, 72, 97, 128, 150, 161, 185, 180, 229, 272, 282, 310]],
  ['Neo-Solidarism', 3, '#6e5d31', [3, 72, 97, 129, 150, 163, 179, 175, 229, 244, 282, 310]],
  ['Steppe Eurasianism', 3, '#2d6b63', [10, 8, 62, 75, 107, 139, 150, 158, 194, 229, 282, 320]],
  ['Classical Kemalism', 3, '#b82929', [10, 40, 58, 70, 85, 97, 129, 150, 157, 177, 194, 215, 229, 282, 310]],
  ['Catholic Social Teaching', 3, '#5c3d75', [2, 15, 58, 75, 76, 71, 97, 137, 150, 163, 174, 175, 194, 214, 212, 213, 217, 229, 244, 255, 270, 278, 282, 300, 331, 310, 338, 279]],
  ['Bleeding-Heart Authoritarianism', 3, '#6e5485', [4, 7, 57, 70, 72, 94, 128, 129, 150, 161, 176, 193, 215, 229, 240, 256, 254, 252, 282, 310]],
  ['Austro-Corporatism', 3, '#9e2f43', [13, 74, 75, 97, 130, 150, 162, 213, 229, 255, 282, 310, 207]],
  ['Davos System', 3, '#00487c', [1, 12, 39, 54, 58, 70, 69, 107, 128, 150, 161, 178, 179, 194, 213, 229, 240, 282, 310]],
  ['Nordic Model', 4, '#fa6161', [13, 35, 58, 54, 63, 65, 72, 69, 97, 129, 146, 153, 163, 161, 194, 202, 215, 213, 214, 231, 282, 288, 310, 323, 191]],
  ['Social Democracy', 4, '#ff3333', [0, 1, 11, 35, 58, 54, 63, 72, 97, 129, 146, 153, 163, 161, 164, 162, 177, 176, 191, 194, 202, 213, 215, 214, 229, 231, 282, 294, 330, 323, 310]],
  ['Conservative Social Democracy', 4, '#c92b2b', [0, 1, 11, 35, 58, 54, 76, 71, 97, 137, 130, 146, 153, 163, 158, 162, 231, 282, 288, 310, 323]],
  ['Social Distributism', 4, '#cf5338', [25, 58, 54, 53, 72, 69, 71, 97, 137, 146, 153, 164, 231, 244, 255, 270, 282, 288, 300, 318, 310, 335], 'nbv_social_distributism'],
  ['Liberal Socialism', 4, '#d14b4b', [20, 62, 58, 54, 69, 97, 129, 146, 153, 163, 161, 231, 235, 282, 288, 310]],
  ['Social Georgism', 4, '#478f54', [0, 53, 54, 63, 72, 97, 129, 146, 153, 161, 163, 231, 282, 288, 310]],
  ['Agrarian Social Democracy', 4, '#a84b36', [25, 0, 58, 54, 75, 97, 137, 146, 153, 163, 164, 162, 173, 231, 282, 288, 310]],
  ['Progressive Corporatism', 4, '#c74242', [13, 1, 35, 58, 54, 72, 97, 163, 231, 282, 288, 323, 146, 153]],
  ['Left-Gaullism', 4, '#214c78', [10, 3, 58, 72, 99, 129, 146, 153, 162, 231, 282, 288, 310]],
  ['Green Social Democracy', 4, '#2e8555', [0, 11, 58, 54, 63, 72, 70, 97, 129, 128, 146, 153, 163, 164, 162, 161, 175, 190, 191, 194, 213, 214, 215, 231, 282, 288, 310]],
  ['Geo-Social Democracy', 4, '#3b9468', [15, 11, 53, 54, 72, 70, 97, 129, 146, 153, 163, 164, 162, 161, 175, 176, 194, 213, 215, 214, 231, 282, 288, 310]],
  ['Christian Social Democracy', 4, '#a8384b', [3, 0, 58, 54, 75, 71, 97, 137, 129, 146, 153, 163, 164, 162, 161, 175, 176, 194, 202, 213, 214, 231, 255, 278, 282, 288, 310]],
  ['Police Labourism', 4, '#8c2735', [15, 11, 58, 54, 72, 75, 97, 129, 146, 153, 158, 160, 177, 176, 196, 200, 204, 215, 231, 240, 256, 254, 282, 288, 310]],
  ['Left Kemalism', 4, '#d92b2b', [9, 20, 40, 59, 72, 97, 129, 146, 153, 162, 177, 194, 215, 231, 282, 288, 310]],
  ['Left-Social Authoritarianism', 4, '#8f2424', [15, 18, 10, 62, 58, 54, 75, 84, 72, 94, 133, 129, 146, 153, 158, 157, 177, 197, 194, 215, 231, 240, 254, 282, 288, 310]],
  ['Progressive Social Authoritarianism', 4, '#9e2a45', [8, 15, 62, 58, 54, 70, 72, 94, 96, 129, 146, 153, 158, 177, 197, 198, 215, 231, 240, 254, 282, 288, 310]],
  ['Left-Wing Populism', 4, '#db3246', [11, 20, 59, 72, 100, 97, 121, 129, 146, 153, 164, 175, 176, 192, 213, 214, 231, 242, 282, 288, 326]],
  ['Left-Social Democracy', 4, '#c42735', [20, 59, 63, 72, 97, 137, 146, 153, 163, 164, 177, 194, 202, 215, 231, 282, 288, 330, 323]],
  ['Social-Helveticism', 4, '#cf3838', [0, 1, 11, 58, 54, 72, 100, 129, 142, 146, 153, 162, 194, 213, 231, 242, 282, 288, 310]],
  ['Longism', 4, '#a8501f', [11, 2, 59, 75, 97, 129, 146, 153, 156, 177, 176, 194, 213, 231, 282, 288, 326]],
  ['Classical Liberalism', 5, '#71beeb', [7, 57, 55, 53, 52, 69, 105, 97, 129, 145, 157, 192, 213, 215, 214, 230, 235, 257, 285, 289, 290, 297, 302, 310, 337]],
  ['Neoliberalism', 5, '#54abc7', [5, 7, 57, 69, 70, 97, 129, 145, 161, 178, 183, 230, 285, 289, 320, 310]],
  ['National Liberalism', 5, '#3d5a80', [7, 57, 73, 97, 130, 145, 158, 230, 237, 245, 285, 289, 310]],
  ['Social Liberalism', 5, '#4b92db', [0, 39, 58, 54, 69, 72, 70, 97, 129, 141, 145, 161, 163, 169, 178, 191, 192, 213, 215, 214, 231, 230, 235, 237, 282, 285, 294, 297, 306, 310, 337]],
  ['Ordoliberalism', 5, '#518699', [4, 39, 73, 74, 97, 129, 145, 161, 163, 230, 235, 237, 285, 289, 297, 310, 191]],
  ['Bleeding-Heart Liberalism', 5, '#5ca0d3', [6, 58, 72, 97, 128, 141, 145, 161, 192, 202, 230, 235, 285, 289, 297, 310]],
  ['Geo-Liberalism', 5, '#4f9e61', [6, 7, 53, 54, 69, 97, 129, 128, 145, 161, 230, 257, 285, 289, 310]],
  ['Green Liberalism', 5, '#38a169', [0, 58, 69, 97, 129, 128, 145, 161, 175, 230, 285, 289, 310]],
  ['Whiggism', 5, '#846594', [7, 73, 104, 129, 145, 158, 230, 251, 257, 274, 275, 285, 289, 302, 306, 310, 191]],
  ['Muscular Liberalism', 5, '#2b6cb0', [12, 5, 69, 97, 130, 139, 145, 160, 194, 230, 285, 289, 310]],
  ['Transatlantic Federalism', 5, '#4688b8', [4, 0, 12, 58, 54, 69, 97, 139, 141, 145, 161, 160, 163, 169, 178, 177, 192, 213, 223, 230, 235, 285, 289, 310]],
  ['New Deal Liberalism', 5, '#3474b4', [11, 58, 69, 75, 97, 129, 145, 163, 160, 177, 191, 194, 213, 230, 285, 289, 310]],
  ['Venizelism', 5, '#2e6da4', [3, 0, 58, 73, 74, 97, 133, 130, 145, 159, 165, 177, 176, 194, 215, 230, 285, 289, 310]],
  ['Liberal Social Authoritarianism', 5, '#385e82', [12, 11, 58, 72, 69, 96, 94, 129, 145, 161, 160, 176, 177, 196, 197, 215, 230, 240, 254, 285, 289, 310]],
  ['Technoliberalism', 5, '#3399b8', [4, 58, 69, 97, 128, 145, 161, 178, 191, 192, 213, 230, 258, 272, 273, 285, 289, 310]],
  ['American Model', 5, '#244c8a', [7, 5, 58, 69, 73, 97, 129, 145, 160, 177, 176, 192, 213, 230, 257, 285, 289, 302, 310]],
  ['Techno-Neoliberalism', 5, '#33738f', [5, 7, 57, 69, 70, 107, 128, 145, 161, 160, 178, 196, 194, 215, 213, 214, 230, 285, 289, 310]],
  ['Tsaingwenism', 5, '#1b8a36', [12, 58, 54, 70, 97, 129, 145, 161, 175, 192, 215, 230, 285, 289, 310]],
  ['Liberal Imperialism', 5, '#2a5f78', [7, 4, 57, 58, 73, 69, 74, 97, 106, 130, 138, 129, 145, 159, 192, 213, 215, 214, 230, 240, 285, 289, 310]],
  ['Liberal Meritocracy', 5, '#2b82a3', [0, 12, 58, 69, 106, 118, 129, 145, 160, 161, 179, 178, 192, 213, 215, 230, 243, 252, 285, 289, 301, 310]],
  ['Christian Socialism', 6, '#8b0000', [23, 18, 72, 75, 97, 137, 157, 231, 288, 287, 310, 318]],
  ['National Bolshevism', 6, '#690000', [9, 60, 82, 83, 96, 130, 138, 139, 159, 170, 231, 245, 288, 287, 312, 155]],
  ['Democratic Socialism', 6, '#e34234', [20, 21, 9, 72, 97, 129, 164, 163, 231, 232, 288, 287, 330, 310, 63, 202, 46, 205]],
  ['Conservative Socialism', 6, '#7e1e1e', [9, 59, 76, 77, 96, 130, 137, 158, 231, 288, 287, 310]],
  ['Paleosocialism', 6, '#77223e', [9, 59, 79, 137, 130, 156, 231, 288, 287, 310]],
  ['Cybernetic Socialism', 6, '#822639', [34, 38, 58, 59, 72, 70, 103, 101, 163, 181, 231, 250, 258, 288, 287, 310], 'nbv_cybernetic_socialism'],
  ['Utopian Communitarianism', 6, '#963629', [23, 60, 52, 72, 70, 102, 137, 157, 164, 193, 192, 211, 231, 242, 244, 261, 288, 287, 298, 301, 321]],
  ['Syndicalist Republicanism', 6, '#a82020', [19, 60, 58, 72, 97, 112, 129, 163, 162, 192, 213, 215, 214, 217, 231, 242, 288, 287, 323]],
  ['Left-Eurasianism', 6, '#782222', [9, 60, 84, 96, 139, 164, 198, 231, 288, 287, 310]],
  ['Socialist Technoliberalism', 6, '#bd334b', [20, 58, 59, 70, 69, 97, 103, 128, 129, 164, 179, 181, 192, 213, 214, 231, 288, 287, 310]],
  ['Mugabeism', 6, '#2f5926', [26, 9, 59, 60, 76, 77, 94, 96, 98, 133, 157, 164, 176, 197, 195, 215, 231, 288, 287, 326]],
  ['Old Left-Populism', 6, '#822424', [9, 26, 59, 76, 77, 97, 130, 157, 164, 177, 176, 195, 215, 214, 231, 242, 288, 287, 326]],
  ['Left-State Liberalism', 6, '#702963', [8, 10, 58, 68, 70, 94, 96, 128, 161, 176, 199, 197, 216, 215, 231, 237, 241, 288, 287, 310]],
  ['American Technocracy', 6, '#1d4e89', [9, 38, 60, 70, 107, 118, 129, 156, 181, 194, 205, 213, 231, 243, 250, 258, 288, 287, 310]],
  ['Fabian Socialism', 6, '#9e2a2b', [9, 10, 58, 70, 97, 107, 129, 163, 178, 176, 191, 194, 211, 231, 258, 272, 288, 287, 319, 331, 310]],
  ['Ujamaa', 6, '#1b7a42', [26, 60, 75, 96, 133, 157, 168, 170, 173, 194, 214, 231, 242, 267, 288, 287, 321]],
  ['Italian Left Communism', 7, '#b22222', [22, 60, 70, 72, 96, 128, 163, 232, 241, 260, 288, 312]],
  ['Juche', 0, '#c00000', [9, 40, 60, 94, 130, 148, 150, 156, 170, 177, 198, 199, 233, 284, 288, 312]],
  ['Mao Zedong Thought', 7, '#ee1c25', [26, 60, 72, 96, 130, 129, 158, 232, 260, 288, 317, 312]],
  ['Marxism Leninism Maoism', 7, '#ed1c24', [26, 60, 72, 96, 133, 163, 160, 164, 232, 260, 288, 317, 312]],
  ['Trotskyism', 7, '#cc0000', [9, 60, 72, 96, 128, 163, 232, 241, 260, 288, 319, 312]],
  ['Marxism-Leninism', 7, '#cd0000', [9, 60, 72, 96, 129, 163, 160, 232, 250, 260, 288, 284, 312]],
  ['Stalinism', 7, '#a52a2a', [9, 60, 96, 94, 130, 158, 177, 199, 215, 216, 232, 250, 260, 288, 312, 49]],
  ['Titoism', 7, '#bb4747', [20, 62, 60, 72, 96, 129, 157, 168, 213, 214, 232, 260, 288, 317]],
  ['Dengism', 6, '#de2910', [8, 40, 62, 65, 84, 96, 129, 158, 177, 178, 197, 215, 214, 231, 260, 254, 252, 288, 287, 310]],
  ['Luxemburgism', 7, '#ad1818', [9, 60, 72, 101, 128, 163, 232, 241, 260, 288, 313, 311]],
  ['Eurocommunism', 7, '#bd2828', [20, 58, 59, 72, 97, 129, 163, 232, 241, 260, 288, 330, 310]],
  ['Hoxhaism', 7, '#781414', [9, 60, 76, 96, 130, 156, 170, 177, 199, 232, 250, 260, 288, 312]],
  ['Castroism', 7, '#b82323', [9, 60, 72, 94, 96, 130, 160, 177, 232, 260, 288, 317]],
  ['Guevarism', 7, '#c71e1e', [26, 60, 72, 94, 160, 232, 260, 288, 317]],
  ['Cyber-Communism', 6, '#872235', [34, 60, 72, 107, 128, 163, 181, 231, 250, 260, 288, 287, 312]],
  ['De Leonism', 7, '#a32121', [19, 60, 72, 101, 112, 128, 163, 177, 232, 260, 288, 323, 330]],
  ['National Communism', 7, '#b81d24', [9, 60, 72, 96, 130, 158, 179, 177, 194, 197, 215, 232, 288, 312]],
  ['Communalism', 8, '#bb5030', [21, 60, 72, 102, 121, 137, 128, 142, 164, 163, 175, 211, 212, 231, 242, 244, 261, 267, 288, 290, 298, 301, 321, 314], 'nbv_communalism'],
  ['Minarcho-Socialism', 8, '#ff4d4d', [21, 20, 60, 72, 105, 157, 231, 288, 290, 314]],
  ['Council Communism', 7, '#740909', [21, 22, 47, 60, 72, 101, 121, 128, 163, 232, 241, 239, 260, 288, 313, 314, 48]],
  ['Libertarian Socialism', 8, '#ac3232', [21, 31, 37, 60, 72, 101, 102, 121, 128, 164, 163, 192, 211, 212, 231, 232, 239, 227, 288, 289, 321, 313, 337]],
  ['Democratic Confederalism', 8, '#387a38', [21, 31, 60, 72, 102, 121, 140, 164, 175, 187, 192, 211, 222, 231, 239, 288, 290, 314, 321]],
  ['Guild Socialism', 8, '#a83e20', [18, 60, 58, 59, 72, 101, 137, 157, 211, 212, 213, 229, 232, 288, 290, 323, 314], 'nbv_guild_socialism'],
  ['Eco-Socialism', 8, '#2f6b36', [21, 60, 72, 102, 163, 174, 175, 188, 190, 231, 239, 264, 272, 288, 290, 298, 303, 318, 314, 333, 222]],
  ['Fourierism', 8, '#a64966', [23, 72, 102, 95, 137, 164, 193, 231, 288, 290, 321, 188]],
  ['Gandhian Socialism', 8, '#94552b', [20, 81, 71, 102, 137, 163, 166, 170, 173, 187, 188, 201, 211, 231, 261, 288, 290, 305, 316, 321, 333]],
  ['Scythianism', 8, '#8c4e20', [26, 84, 100, 95, 117, 139, 193, 231, 288, 290, 328]],
  ['Proutism', 8, '#c45a25', [21, 20, 60, 70, 72, 100, 128, 161, 164, 174, 188, 192, 212, 211, 231, 288, 290, 321]],
  ['Geolibertarianism', 9, '#709e3c', [7, 53, 64, 69, 105, 157, 161, 192, 229, 257, 289, 290, 300, 302, 310]],
  ['Social Libertarianism', 9, '#eebb2f', [6, 53, 64, 72, 105, 129, 161, 192, 203, 229, 235, 289, 290, 298, 310]],
  ['Helvetic Model', 9, '#77cccc', [4, 0, 7, 69, 73, 100, 121, 129, 142, 162, 192, 212, 213, 229, 242, 289, 290, 310]],
  ['Bleeding-Heart Libertarianism', 9, '#887f00', [7, 52, 64, 70, 72, 105, 128, 161, 192, 203, 229, 235, 257, 289, 290, 298, 302, 310]],
  ['Minarcho-Distributism', 9, '#ad8326', [30, 27, 77, 105, 137, 172, 229, 244, 289, 290, 310, 335]],
  ['Pirate Politics', 9, '#5d43a6', [6, 69, 72, 103, 121, 128, 161, 164, 181, 189, 192, 203, 229, 247, 289, 290, 310]],
  ['Agorist Minarchism', 9, '#73802e', [7, 69, 105, 157, 192, 229, 289, 290, 315]],
  ['Communal Distributism', 9, '#a65d28', [25, 72, 102, 137, 142, 164, 211, 212, 229, 244, 270, 289, 290, 318, 335]],
  ['Yangism', 9, '#4a77b5', [6, 58, 70, 72, 97, 129, 163, 160, 179, 192, 213, 229, 253, 289, 290, 328]],
  ['Libertarian Social Democracy', 9, '#e07a38', [0, 6, 53, 58, 54, 64, 72, 105, 128, 129, 157, 161, 175, 176, 192, 203, 213, 229, 289, 290, 310]],
  ['Progressive Helveticism', 9, '#43afa1', [0, 70, 72, 100, 129, 137, 162, 179, 175, 193, 192, 213, 212, 229, 242, 289, 290, 310]],
  ['Cosmopolitan Distributism', 9, '#4871a7', [25, 60, 58, 72, 102, 128, 164, 174, 175, 193, 192, 211, 223, 229, 244, 289, 290, 318, 335]],
  ['Cyber-Federalism', 9, '#20808a', [3, 0, 4, 57, 54, 73, 69, 103, 137, 129, 158, 162, 179, 178, 189, 193, 192, 213, 223, 229, 289, 290, 310]],
  ['Neolibertarianism', 10, '#b8860b', [7, 57, 56, 69, 105, 129, 160, 196, 192, 213, 229, 257, 262, 285, 289, 302, 320]],
  ['Libertarian Conservatism', 10, '#c5b30f', [7, 57, 56, 76, 74, 73, 77, 105, 97, 130, 157, 192, 213, 229, 262, 285, 289, 320, 310]],
  ['National Libertarianism', 10, '#6b5d2f', [7, 57, 79, 76, 105, 130, 132, 156, 196, 213, 229, 285, 289, 310]],
  ['Paleolibertarianism', 10, '#72406a', [7, 52, 56, 79, 77, 105, 130, 137, 157, 192, 212, 213, 229, 257, 285, 289, 300, 302, 320]],
  ['Yarvinism', 10, '#6d5000', [29, 7, 57, 61, 62, 80, 111, 119, 176, 177, 196, 197, 206, 220, 221, 229, 240, 256, 285, 289, 324]],
  ['Cyber-Libertarianism', 10, '#3b8094', [7, 69, 105, 128, 161, 157, 182, 183, 189, 192, 229, 257, 285, 289, 315]],
  ['Objectivism', 10, '#256285', [7, 52, 56, 69, 85, 105, 136, 157, 177, 192, 229, 257, 262, 285, 289, 302, 320]],
  ['Fusionism', 10, '#7c7224', [7, 77, 105, 97, 129, 160, 158, 177, 192, 213, 229, 251, 257, 274, 285, 289, 320]],
  ['Minarcho-Avaritionism', 10, '#8c7e1e', [7, 52, 56, 68, 105, 136, 182, 193, 229, 257, 262, 285, 289, 302, 315]],
  ['Anarcho-Syndicalism', 11, '#941313', [19, 60, 72, 95, 163, 177, 192, 212, 232, 227, 288, 290, 313, 323]],
  ['Left-Agorism', 11, '#632f2f', [17, 60, 52, 72, 95, 128, 164, 192, 193, 211, 212, 231, 288, 287, 315, 314]],
  ['Lys Noir', 11, '#242424', [26, 28, 78, 110, 132, 138, 156, 172, 174, 195, 214, 212, 231, 288, 287, 314]],
  ['Anarcho-Communism', 11, '#a11111', [22, 37, 60, 72, 70, 95, 128, 137, 163, 164, 175, 177, 192, 193, 212, 211, 232, 231, 288, 287, 322, 321, 117]],
  ['Solarpunk Anarchism', 11, '#428a47', [21, 37, 60, 72, 95, 102, 128, 164, 180, 187, 188, 193, 201, 211, 222, 231, 239, 261, 264, 288, 287, 303, 321, 322]],
  ['Christian Anarchism', 11, '#802222', [23, 27, 52, 81, 95, 137, 166, 201, 211, 231, 261, 278, 288, 287, 305, 316]],
  ['Insurrectionary Anarchism', 11, '#851212', [22, 21, 60, 68, 72, 87, 95, 136, 164, 193, 211, 231, 236, 263, 226, 288, 287, 304, 311]],
  ['Catholic Workerism', 11, '#7a2020', [24, 23, 60, 81, 95, 137, 157, 166, 173, 187, 201, 211, 231, 255, 270, 288, 287, 300, 322, 316]],
  ['Mutualism', 12, '#db4804', [17, 69, 72, 95, 137, 164, 163, 192, 212, 229, 231, 290, 289, 322], 'nbv_mutualism'],
  ['Market Anarchism', 12, '#c74a0a', [20, 17, 69, 95, 128, 164, 157, 192, 212, 211, 229, 257, 289, 290, 297, 302, 315]],
  ['Mutualist Distributism', 12, '#b8531d', [24, 77, 72, 95, 137, 157, 164, 192, 211, 212, 229, 244, 289, 290, 322, 335]],
  ['Panarchism', 12, '#7f73bd', [7, 52, 69, 114, 119, 128, 157, 193, 220, 229, 247, 289, 290, 324]],
  ['Geoanarchism', 12, '#8cb148', [7, 17, 53, 69, 95, 128, 157, 164, 192, 211, 212, 229, 289, 290, 324]],
  ['Green Anarchism', 12, '#1f6b2a', [21, 60, 72, 95, 137, 164, 174, 175, 188, 190, 192, 212, 211, 222, 229, 239, 259, 261, 253, 264, 289, 290, 303, 321, 328]],
  ['Anarcho-Primitivism', 12, '#234d20', [21, 95, 135, 156, 171, 190, 193, 219, 229, 242, 246, 259, 253, 289, 290, 303, 328]],
  ['Post-Anarchism', 12, '#520000', [21, 68, 95, 128, 164, 193, 192, 212, 229, 236, 246, 247, 251, 226, 227, 289, 290, 304, 321]],
  ['Anarcho-Transhumanism', 12, '#3a6073', [21, 17, 22, 72, 95, 185, 180, 189, 193, 212, 229, 272, 289, 290, 314]],
  ['Ego-Communism', 12, '#005a5a', [22, 60, 68, 86, 87, 95, 136, 164, 193, 211, 229, 236, 248, 263, 226, 289, 290, 304, 314]],
  ['National-Anarchism', 12, '#533027', [27, 24, 82, 78, 95, 135, 132, 156, 172, 195, 197, 211, 229, 289, 290, 328]],
  ['Ego-Mutualism', 12, '#c26b1a', [17, 68, 69, 87, 95, 136, 164, 157, 192, 193, 211, 212, 229, 236, 248, 263, 226, 289, 290, 304, 315]],
  ['Anarcho-Capitalism', 13, '#d4cb20', [7, 52, 69, 95, 114, 119, 128, 157, 161, 192, 193, 212, 211, 229, 257, 289, 290, 300, 302, 315]],
  ['Hoppeanism', 13, '#e0bf00', [7, 52, 79, 78, 110, 119, 137, 135, 157, 156, 197, 220, 211, 212, 229, 257, 283, 289, 300, 302, 320, 324]],
  ['Bleeding-Heart Anarcho-Capitalism', 13, '#faca47', [7, 52, 72, 70, 95, 128, 161, 192, 193, 212, 229, 283, 289, 315]],
  ['Traditionalist Anarcho-Distributism', 13, '#a8811e', [27, 52, 81, 77, 89, 95, 137, 157, 172, 195, 192, 211, 212, 229, 244, 269, 283, 289, 328, 335]],
  ['Crypto-Anarchism', 13, '#3f7a8c', [7, 52, 69, 95, 128, 161, 157, 182, 183, 189, 192, 229, 283, 289, 315]],
  ['Avaritionism', 13, '#aeb645', [7, 52, 68, 86, 95, 114, 136, 182, 193, 229, 283, 289, 315]],
  ['Autarchism', 13, '#c2a632', [7, 52, 69, 95, 136, 156, 157, 192, 193, 229, 248, 263, 226, 283, 289, 304, 328]],
  ['Free-Market Anarcho-Distributism', 13, '#c49823', [30, 52, 77, 69, 95, 137, 192, 211, 212, 229, 244, 283, 289, 315, 335]],
  ['Agorism', 13, '#8c821e', [7, 52, 69, 95, 136, 128, 157, 192, 193, 212, 211, 229, 257, 283, 289, 297, 302, 315]],
  ['Left-Accelerationism', 14, '#c93c3c', [21, 60, 72, 103, 105, 163, 181, 189, 229, 260, 295, 327]],
  ['Right-Accelerationism', 14, '#75631e', [7, 52, 68, 95, 182, 220, 229, 236, 295, 327, 315]],
  ['Effective Accelerationism', 14, '#d69e15', [7, 70, 69, 105, 183, 229, 258, 295, 327]],
  ['Unconditional Accelerationism', 14, '#1f1f1f', [7, 68, 86, 95, 136, 184, 229, 236, 249, 250, 295, 327]],
  ['Xenocapitalism', 14, '#6b4f1d', [7, 52, 57, 68, 86, 105, 136, 128, 182, 186, 184, 193, 220, 212, 228, 232, 249, 250, 283, 292, 315, 327]],
  ['Dark Enlightenment', 14, '#2b2b36', [7, 29, 8, 57, 61, 62, 80, 111, 94, 158, 182, 184, 196, 197, 198, 206, 207, 220, 221, 232, 234, 236, 240, 256, 284, 283, 324]],
  ['Defensive Accelerationism', 14, '#2e7d6b', [12, 6, 7, 53, 54, 69, 70, 103, 105, 114, 128, 162, 157, 183, 182, 180, 192, 212, 211, 229, 230, 234, 272, 291, 282, 314]],
  ['Techno-Optimism', 14, '#3f7fbf', [7, 70, 69, 73, 105, 104, 106, 182, 183, 181, 192, 229, 234, 258, 291, 282, 289, 327]],
  ['Xenofeminism', 14, '#b0489a', [22, 21, 60, 68, 72, 70, 103, 101, 128, 163, 181, 186, 192, 193, 211, 212, 232, 230, 247, 288, 287, 327, 321]],
  ['Fully Automated Luxury Communism', 14, '#d4572a', [34, 22, 9, 37, 60, 64, 70, 72, 103, 101, 128, 163, 181, 178, 179, 192, 213, 211, 232, 231, 260, 288, 282, 310, 327]],
  ['Network State', 14, '#7b52c9', [7, 52, 57, 69, 73, 105, 114, 137, 157, 182, 183, 192, 201, 220, 221, 229, 230, 289, 290, 324]],
  ['Singularitarianism', 14, '#2aa7c9', [70, 69, 107, 103, 106, 118, 163, 161, 183, 185, 186, 230, 232, 234, 250, 258, 282, 291, 327]],
  ['Marxist Accelerationism', 14, '#8f1d1d', [9, 22, 34, 60, 70, 72, 101, 96, 128, 163, 181, 177, 232, 250, 260, 288, 327, 312]],
  ['Stoic Accelerationism', 14, '#6e7b8b', [69, 73, 104, 105, 106, 181, 184, 182, 224, 249, 286, 296, 310]],
  ['Paradise Engineering', 14, '#d98fb0', [6, 12, 70, 85, 87, 107, 97, 163, 185, 186, 183, 193, 192, 225, 232, 230, 272, 281, 282, 294, 301, 310, 64]],
  ['Neo-Libertarian Falangism', 15, '#726e3a', [16, 81, 105, 132, 159, 177, 192, 216]],
  ['Ingsoc', 15, '#1a1a24', [9, 60, 68, 96, 159, 177, 199, 216, 232, 284, 288]],
  ['Neo-Bolshevism', 15, '#631515', [9, 60, 96, 159, 177, 199, 216, 232, 284, 288]],
  ['Obliteration of the Self', 15, '#4a3818', [9, 84, 284, 159, 199, 216, 232]],
  ['World State Fordism', 15, '#2b5c70', [8, 107, 106, 161, 185, 197, 194, 216, 232, 284, 288]],
  ['Gileadism', 15, '#631b26', [81, 91, 93, 131, 199, 215, 232, 284, 288]],
  ['One State Benefactorism', 15, '#4a708b', [70, 107, 94, 181, 177, 199, 216]],
  ['Cyberpunk Corpostatism', 15, '#822987', [32, 61, 80, 111, 115, 136, 159, 185, 196, 212, 232, 240, 284, 288]],
  ['Fireman Statism', 15, '#a33612', [8, 68, 94, 156, 177, 199, 215]],
  ['Soylentism', 15, '#4b6336', [8, 83, 94, 156, 177, 199, 215]],
  ['Burgundian System', 15, '#1b122c', [9, 60, 83, 108, 134, 156, 184, 199, 216, 232, 240, 284, 288, 307]],
  ['Russian Imperial Cult', 15, '#3a152d', [8, 59, 81, 92, 132, 156, 177, 197, 216, 232, 284, 288]],
  ['Kautskyism', 7, '#2c7640', [9, 58, 70, 97, 128, 163, 177, 192, 213, 260, 250, 258, 288, 330]],
  ['Gramscianism', 7, '#2c7658', [9, 22, 60, 70, 101, 96, 128, 163, 177, 260, 241, 288, 320, 314]],
  ['Austromarxism', 7, '#763c2c', [9, 18, 58, 70, 69, 97, 101, 140, 163, 177, 213, 260, 235, 288, 330]],
  ['Posadism', 7, '#2c4776', [9, 60, 70, 96, 128, 163, 181, 183, 198, 215, 260, 288, 312]],
  ['Bernsteinian Revisionism', 6, '#76752c', [0, 58, 70, 97, 129, 163, 177, 192, 213, 235, 258, 285, 290, 310, 323]],
  ['Owenism', 6, '#6b762c', [23, 60, 70, 85, 102, 177, 211, 250, 272, 287, 290, 321, 322]],
  ['Saint-Simonianism', 6, '#312c76', [10, 8, 58, 70, 107, 128, 163, 177, 181, 258, 273, 282, 295, 310]],
  ['Babouvism', 6, '#76682c', [22, 60, 85, 96, 129, 242, 288, 312]],
  ['Blanquism', 6, '#76652c', [9, 85, 96, 232, 288, 312]],
  ['Buddhist Socialism', 6, '#764c2c', [3, 60, 70, 102, 97, 128, 166, 187, 174, 193, 265, 294, 287, 296, 298, 305, 310, 321]],
  ['Nkrumaism', 6, '#762c46', [9, 40, 58, 70, 96, 133, 164, 168, 177, 213, 232, 288, 313, 330]],
  ['Sankarism', 6, '#6c762c', [9, 40, 60, 70, 96, 133, 164, 168, 170, 174, 232, 288, 325]],
  ['Nasserism', 6, '#762c3e', [9, 10, 40, 58, 75, 96, 133, 164, 168, 177, 198, 215, 229, 288, 284, 325]],
  ['Chavismo', 6, '#342c76', [9, 20, 58, 70, 100, 96, 98, 124, 133, 164, 194, 229, 288, 294, 326]],
  ['Sandinismo', 6, '#2c764a', [9, 20, 70, 96, 98, 138, 164, 232, 288, 317]],
  ['Chartism', 4, '#2c6676', [70, 97, 100, 129, 146, 153, 192, 257, 290, 302, 332, 313]],
  ['Jacobinism', 4, '#56762c', [85, 100, 129, 143, 146, 153, 160, 197, 216, 242, 273, 286, 288, 312]],
  ['Young Hegelianism', 4, '#76722c', [85, 70, 97, 241, 295, 331, 146, 153]],
  ['Radical Enlightenment', 4, '#452c76', [85, 69, 100, 97, 128, 146, 153, 192, 193, 239, 272, 290, 306, 331]],
  ['Ubuntu Communitarianism', 4, '#76562c', [3, 70, 102, 137, 146, 153, 187, 194, 211, 267, 290, 288, 294, 298, 318]],
  ['Ambedkarism', 4, '#452c76', [70, 72, 104, 97, 129, 146, 153, 192, 265, 229, 290, 294, 305, 331, 316]],
  ['Labor Zionism', 4, '#763b2c', [26, 0, 85, 70, 97, 129, 130, 146, 153, 158, 229, 288, 314, 323]],
  ['Pan-Africanism', 4, '#34762c', [70, 97, 133, 146, 153, 164, 163, 213, 229, 288, 290, 310]],
  ['Siegeism', 0, '#2c2c76', [10, 8, 14, 83, 133, 134, 159, 177, 199, 216, 215]],
  ['Salazarism', 1, '#30762c', [14, 57, 81, 94, 116, 130, 131, 152, 158, 173, 197, 215, 255, 284, 286, 299, 325]],
  ['Francoism', 1, '#2c3476', [14, 8, 81, 78, 94, 130, 131, 152, 156, 177, 197, 198, 216, 255, 284, 293, 299, 325]],
  ['Pinochetism', 2, '#2c765a', [7, 57, 77, 94, 130, 149, 152, 151, 158, 182, 196, 197, 204, 215, 229, 284, 289, 325]],
  ['Pilsudskiism', 2, '#3f2c76', [8, 76, 116, 129, 149, 152, 151, 162, 194, 213, 229, 286, 284, 307, 325]],
  ['Hindutva', 2, '#762c6c', [81, 104, 131, 130, 149, 152, 151, 158, 195, 269, 286, 320, 326]],
  ['Khomeinism', 1, '#2c766d', [81, 91, 131, 152, 164, 195, 198, 215, 255, 293, 299, 312, 326]],
  ['Revisionist Zionism', 2, '#2c5c76', [7, 74, 104, 138, 149, 152, 151, 158, 229, 284, 289, 307, 326, 310]],
  ['Orbanism', 2, '#762c66', [2, 8, 77, 76, 116, 97, 130, 131, 149, 152, 151, 158, 195, 215, 229, 286, 284, 326]],
  ['Erdoganism', 2, '#762c6c', [8, 2, 81, 76, 116, 98, 131, 149, 152, 151, 158, 160, 195, 215, 229, 286, 284, 326]],
  ['Thatcherism', 2, '#76372c', [7, 57, 74, 104, 129, 149, 152, 151, 158, 195, 215, 229, 289, 310]],
  ['Reaganism', 2, '#4a2c76', [7, 57, 56, 74, 104, 98, 129, 149, 152, 151, 160, 182, 195, 213, 229, 289, 310]],
  ['Burkean Conservatism', 2, '#2c763f', [76, 77, 104, 194, 217, 275, 274, 251, 286, 300, 306, 310, 149, 152, 151]],
  ['Right Hegelianism', 2, '#572c76', [76, 116, 104, 138, 149, 152, 151, 194, 215, 241, 237, 284, 310]],
  ['Aristocratic Radicalism', 1, '#6e2c76', [78, 109, 136, 152, 158, 236, 295, 283, 304, 307, 320]],
  ['Platonic Guardianship', 2, '#76552c', [106, 107, 109, 118, 197, 194, 243, 286, 295, 301, 331, 149, 152, 151]],
  ['Neo-Authoritarianism', 2, '#622c76', [8, 76, 94, 107, 130, 149, 152, 151, 158, 177, 198, 204, 215, 254, 256, 284, 310]],
  ['Confucian Meritocracy', 3, '#762c31', [2, 75, 106, 118, 139, 150, 158, 194, 252, 286, 295, 301, 310]],
  ['Mohism', 3, '#472c76', [106, 162, 166, 176, 194, 266, 282, 287, 331, 150]],
  ['Rawlsianism', 5, '#70762c', [6, 0, 58, 69, 104, 129, 128, 141, 145, 163, 192, 213, 235, 285, 290, 297, 310, 191]],
  ['Liberal Internationalism', 5, '#422c76', [12, 69, 104, 128, 141, 145, 161, 163, 169, 192, 213, 223, 235, 285, 290, 297, 310]],
  ['Civic Republicanism', 3, '#2c5d76', [73, 97, 104, 129, 150, 194, 211, 221, 240, 244, 286, 290, 297, 301, 310, 331]],
  ['Progressivism', 5, '#66762c', [11, 0, 58, 70, 97, 107, 129, 145, 194, 229, 282, 310, 191], 'nbv_progressivism'],
  ['Keynesianism', 3, '#2c2f76', [11, 58, 69, 97, 229, 282, 310, 150, 46], 'nbv_keynesianism'],
  ['Austrian Economics', 10, '#2c4976', [7, 45, 57, 56, 73, 105, 128, 157, 182, 192, 230, 289, 285, 302, 320, 315], 'nbv_austrian_economics'],
  ['Monetarism', 3, '#3e762c', [7, 12, 57, 74, 104, 234, 282, 310, 150]],
  ['Neomercantilism', 3, '#2c7642', [8, 10, 55, 76, 104, 130, 150, 167, 177, 229, 291, 310]],
  ['Social Credit', 3, '#76612c', [6, 12, 60, 73, 97, 229, 290, 330, 150, 336]],
  ['Bakuninism', 11, '#762c62', [19, 21, 60, 85, 95, 128, 163, 212, 211, 232, 272, 288, 289, 311, 313]],
  ['Platformism', 11, '#2c7576', [19, 95, 212, 232, 288, 314, 313]],
  ['Individualist Anarchism', 12, '#46762c', [17, 52, 69, 95, 136, 193, 219, 257, 226, 289, 290, 302, 315]],
  ['Stirnerite Egoism', 12, '#3e2c76', [86, 87, 95, 136, 193, 263, 248, 226, 283, 289, 304, 311]],
  ['Daoist Anarchism', 12, '#2c5576', [95, 173, 171, 193, 219, 253, 296, 328]],
  ['Deep Ecology', 8, '#2c6b76', [84, 95, 102, 174, 175, 190, 211, 214, 222, 264, 272, 239, 294, 287, 303, 328, 316]],
  ['Autonomism', 8, '#63762c', [22, 47, 60, 70, 68, 101, 95, 128, 164, 239, 260, 288, 287, 311, 48]],
  ['Situationism', 8, '#2c766a', [68, 101, 95, 193, 241, 226, 227, 289, 304, 311, 47]],
  ['Zapatismo', 8, '#76752c', [21, 60, 70, 102, 101, 121, 140, 164, 173, 174, 211, 212, 229, 290, 288, 298, 303, 314]],
  ['Islamic Socialism', 6, '#762c36', [36, 9, 60, 81, 97, 133, 168, 177, 194, 215, 229, 299, 288, 330]],
  ['Muslim Democracy', 3, '#763a2c', [36, 0, 75, 97, 104, 129, 150, 163, 195, 213, 229, 299, 290, 330]],
  ['Commons Movement', 8, '#2c766e', [37, 21, 60, 70, 95, 121, 128, 189, 193, 212, 272, 232, 290, 287, 321, 322]],
  ['Free Software Movement', 8, '#2c7660', [37, 69, 128, 189, 192, 229, 290, 285, 318, 331]],
  ['Resource-Based Economy', 6, '#764b2c', [38, 34, 60, 70, 107, 128, 163, 181, 178, 192, 258, 272, 250, 282, 288, 332, 321]],
  ['Stakeholder Capitalism', 3, '#2c3f76', [39, 0, 58, 69, 104, 128, 150, 161, 182, 191, 192, 213, 229, 282, 290, 310], 'nbv_stakeholder_capitalism'],
  ['Social Federalism', 4, '#76492c', [0, 12, 63, 58, 70, 97, 128, 146, 153, 163, 192, 223, 213, 229, 290, 297, 310]],
  ['Basic Income Movement', 4, '#6b2c76', [6, 64, 70, 97, 128, 146, 153, 192, 229, 282, 294, 310, 331]],
  ['Resource Nationalism', 3, '#2c764b', [8, 65, 62, 76, 97, 130, 150, 158, 177, 194, 215, 229, 284, 310, 326]],
  ['Libertinism', 9, '#462c76', [7, 87, 105, 136, 193, 225, 232, 281, 289, 328], 'nbv_libertinism'],
  ['Puritanism', 2, '#762c65', [2, 81, 88, 93, 131, 149, 152, 151, 195, 197, 211, 250, 299, 296, 328], 'nbv_puritanism'],
  ['Agrarianism', 2, '#2c766e', [30, 89, 77, 104, 142, 149, 152, 151, 173, 174, 194, 214, 244, 286, 328, 318], 'nbv_agrarianism'],
  ['Narodism', 6, '#762c3e', [26, 60, 89, 70, 102, 138, 173, 211, 229, 288, 287, 331, 312]],
  ['Epistocracy', 3, '#4d2c76', [85, 118, 128, 150, 194, 230, 234, 282, 295, 310], 'nbv_epistocracy'],
  ['Kritarchy', 10, '#762c58', [7, 52, 73, 119, 114, 128, 192, 220, 257, 302, 285, 315], 'nbv_kritarchy'],
  ['Golden Liberty', 2, '#632c76', [28, 76, 120, 115, 138, 149, 152, 151, 194, 212, 244, 307, 329]],
  ['Participatory Democracy', 8, '#76712c', [31, 70, 121, 100, 128, 192, 211, 229, 290, 318, 321], 'nbv_participatory_democracy'],
  ['Constitutional Patriotism', 5, '#3b762c', [69, 104, 141, 145, 163, 192, 213, 235, 285, 297, 310]],
  ['Republican Universalism', 5, '#3a762c', [85, 97, 104, 143, 129, 145, 194, 215, 273, 242, 286, 310]],
  ['Localism', 9, '#732c76', [3, 102, 142, 188, 194, 211, 217, 270, 298, 290, 318, 322]],
  ['Non-Alignment', 4, '#2c5576', [10, 70, 97, 133, 146, 153, 168, 213, 229, 290, 332]],
  ['Wilsonianism', 5, '#762c71', [12, 69, 104, 129, 145, 169, 160, 192, 213, 229, 285, 310]],
  ['Swadeshi', 4, '#762c2c', [25, 60, 75, 71, 102, 129, 146, 153, 170, 188, 173, 194, 211, 261, 305, 296, 333, 316]],
  ['Schumacherism', 4, '#765d2c', [3, 84, 102, 188, 187, 194, 217, 265, 270, 294, 296, 318, 146, 153]],
  ['Degrowth', 8, '#5f2c76', [3, 37, 63, 84, 121, 128, 190, 174, 211, 222, 272, 303, 287, 321, 322, 316]],
  ['Bioregionalism', 8, '#762c5d', [3, 121, 142, 174, 188, 222, 212, 272, 264, 303, 321, 318]],
  ['Penal Reformism', 4, '#2c763e', [70, 97, 202, 192, 231, 294, 298, 310, 331, 146, 153]],
  ['Harm Reductionism', 9, '#762c6d', [12, 69, 104, 203, 192, 229, 234, 282, 294, 318, 322]],
  ['Law-and-Order Conservatism', 2, '#422c76', [7, 57, 77, 104, 129, 149, 152, 151, 204, 197, 215, 256, 275, 285, 293, 310, 326]],
  ['Charter Cities', 9, '#2c763c', [7, 69, 105, 107, 128, 161, 182, 192, 221, 220, 229, 282, 324, 314]],
  ['Seasteading', 10, '#766c2c', [7, 52, 73, 105, 114, 136, 157, 182, 192, 221, 220, 230, 257, 289, 302, 324, 314]],
  ['European Federalism', 5, '#2c4476', [0, 69, 104, 97, 141, 145, 163, 192, 223, 213, 235, 297, 285, 310]],
  ['World Federalism', 5, '#2c5a76', [12, 69, 104, 97, 128, 145, 161, 163, 192, 223, 235, 285, 282, 310, 331]],
  ['Municipal Socialism', 6, '#762c60', [9, 62, 70, 97, 128, 194, 211, 229, 288, 310, 330]],
  ['Cooperativism', 4, '#76442c', [17, 18, 60, 70, 102, 137, 146, 153, 217, 229, 290, 288, 322, 323]],
  ['Existentialist Accelerationism', 14, '#7d3c98', [7, 6, 64, 90, 68, 105, 103, 128, 136, 163, 157, 181, 185, 183, 186, 193, 192, 211, 220, 226, 236, 304, 295, 289, 327, 321]],
  ['Anarcho-Nihilism', 11, '#76602c', [86, 68, 95, 136, 172, 193, 219, 228, 292, 311, 328]],
  ['Deleuzianism', 8, '#765b2c', [68, 95, 114, 128, 186, 193, 219, 239, 236, 304, 321, 311]],
  ['Foucauldianism', 8, '#762c4a', [68, 95, 128, 192, 193, 219, 236, 247, 251, 304, 318, 316]],
  ['Ontological Anarchism', 12, '#2c6776', [84, 68, 95, 136, 193, 219, 271, 247, 304, 289, 321, 328]],
  ['Structural Marxism', 7, '#76462c', [9, 22, 60, 70, 96, 128, 163, 177, 213, 260, 232, 230, 288, 330, 331]],
  ['Post-Operaismo', 8, '#62762c', [22, 64, 68, 70, 121, 95, 128, 164, 186, 189, 193, 212, 239, 232, 288, 287, 321, 318]],
  ['Agonistic Democracy', 4, '#763a2c', [70, 68, 97, 121, 128, 146, 153, 164, 192, 213, 247, 251, 290, 326, 330]],
  ['Posthuman Anarchism', 11, '#4b2c76', [84, 70, 95, 128, 186, 175, 193, 212, 272, 239, 303, 294, 321, 322]],
  ['Post-Foundationalism', 8, '#762c44', [68, 121, 95, 128, 192, 211, 247, 251, 259, 292, 304, 321]],
  ['Libidinal Economy', 8, '#582c76', [37, 21, 87, 68, 95, 128, 193, 219, 236, 232, 304, 281, 311, 321]],
  ['Marxism', 7, '#2c5a76', [22, 9, 60, 70, 85, 101, 96, 128, 163, 177, 181, 213, 260, 232, 250, 288, 330, 332, 312, 313]],
  ['Leninism', 7, '#40762c', [9, 60, 70, 85, 96, 128, 163, 177, 181, 198, 216, 260, 232, 288, 284, 312, 332, 49]],
  ['Marxist Humanism', 7, '#764f2c', [22, 21, 60, 70, 85, 101, 128, 163, 212, 260, 231, 288, 294, 321, 331]],
  ['Critical Theory', 7, '#76422c', [22, 70, 68, 101, 128, 192, 260, 241, 288, 304, 331, 321]],
  ['Analytical Marxism', 7, '#68762c', [20, 9, 58, 70, 85, 97, 128, 163, 232, 230, 234, 288, 297, 310, 331]],
  ['Third Worldism', 7, '#39762c', [9, 22, 60, 70, 96, 128, 164, 163, 177, 213, 260, 232, 288, 317]],
  ['Gaddafism', 0, '#2c5b76', [9, 36, 60, 75, 101, 94, 133, 148, 150, 168, 177, 198, 211, 229, 288, 299, 325, 326]],
  ['Fockewulfism', 0, '#55762c', [33, 60, 90, 112, 138, 148, 150, 158, 177, 198, 215, 238, 284, 313]],
  ['Post-Structuralism', 8, '#76352c', [68, 84, 95, 121, 128, 164, 186, 193, 192, 219, 211, 247, 251, 259, 236, 292, 304, 321, 331]],
  ['Ledger Socialism', 6, '#763e2c', [20, 34, 70, 103, 189, 232, 288, 322]],
  ['Lunar Commonwealth', 6, '#39762c', [9, 70, 96, 128, 163, 181, 213, 231, 282, 330]],
  ['Hearth Localism', 8, '#762c62', [3, 89, 102, 142, 188, 222, 272, 298, 318]],
  ['Orbital Syndicalism', 11, '#2c6276', [19, 95, 128, 181, 212, 232, 288, 313]],
  ['Mycelial Mutualism', 11, '#2c5d76', [17, 95, 174, 211, 272, 303, 322]],
  ['Chronoethical Liberalism', 5, '#2c4176', [12, 69, 104, 235, 285, 297, 310, 145]],
  ['Quiet Meritocracy', 3, '#2c3276', [0, 75, 106, 229, 282, 310, 150]],
  ['Hungarism', 0, '#2c766a', [14, 66, 60, 59, 84, 81, 96, 94, 93, 133, 148, 150, 165, 169, 176, 173, 198, 214, 215, 255, 241, 284, 288, 286, 285, 330, 332, 312]],
  ['Lulism', 4, '#522c76', [0, 58, 70, 98, 129, 146, 153, 164, 177, 194, 213, 229, 282, 330]],
  ['Macronism', 3, '#51762c', [12, 57, 69, 99, 129, 150, 163, 182, 192, 213, 229, 282, 310]],
  ['Trudeauism', 5, '#5d2c76', [0, 70, 97, 129, 128, 145, 163, 177, 192, 213, 229, 290, 310]],
  ['Obamaism', 4, '#762c6a', [0, 58, 70, 98, 129, 146, 153, 163, 177, 192, 213, 229, 282, 310]],
  ['Blairism', 3, '#5a762c', [12, 57, 69, 97, 129, 150, 163, 182, 194, 215, 229, 282, 310]],
  ['Mileism', 10, '#765c2c', [7, 57, 73, 105, 136, 157, 182, 192, 220, 257, 289, 310]],
  ['Bolsonarism', 2, '#4b762c', [7, 57, 77, 98, 129, 149, 152, 151, 158, 177, 195, 215, 255, 286, 326]],
  ['Berlusconism', 2, '#2c7642', [7, 57, 73, 97, 129, 149, 152, 151, 158, 182, 195, 215, 229, 289, 326]],
  ['Kirchnerism', 8, '#2c3276', [8, 58, 70, 98, 133, 164, 177, 192, 213, 232, 288, 330]],
  ['Obradorism', 8, '#762c30', [9, 60, 70, 98, 129, 164, 174, 194, 211, 231, 294, 330]],
  ['Kleptocratic Patronage', 15, '#76392c', [41, 94, 196, 136, 232, 284, 288, 122]],
  ['Plutocratic Liberalism', 15, '#2c7675', [42, 115, 128, 232, 284, 288, 44]],
  ['Platform Feudalism', 15, '#36762c', [43, 103, 128, 232, 284, 288, 42]],
  ['Consumerist Accelerationism', 14, '#2c7576', [44, 68, 193, 97, 229, 295, 310, 43]],
  ['Kakistocratic Rule', 15, '#2c7676', [122, 193, 32, 232, 284, 288, 41]],
  ['Gerontocratic Conservatism', 2, '#762c37', [123, 89, 14, 229, 286, 290, 310, 149, 152, 151]],
  ['Dynastic Legitimism', 2, '#76522c', [144, 149, 152, 151, 92, 89, 229, 286, 290, 310, 123]],
  ['Liberal Nationalism', 5, '#76302c', [145, 69, 104, 192, 230, 285, 289, 310, 147]],
  ['Regional Nationalism', 4, '#76612c', [146, 153, 212, 100, 231, 282, 288, 310]],
  ['Linguistic Nationalism', 3, '#2c7675', [147, 150, 89, 97, 229, 282, 310]],
  ['Ultra Nationalism', 0, '#762c6e', [148, 150, 94, 199, 158, 233, 284, 288]],
  ['Patriotic Nationalism', 2, '#2c5076', [149, 152, 151, 89, 97, 157, 229, 286, 290, 310]],
  ['Economic Nationalism', 3, '#76752c', [150, 10, 158, 229, 282, 310]],
  ['State Nationalism', 2, '#762c4b', [151, 149, 152, 104, 158, 195, 229, 286, 290, 310]],
  ['Heritage Nationalism', 2, '#72762c', [152, 149, 151, 89, 104, 229, 286, 290, 310]],
  ['Green Nationalism', 4, '#5a762c', [153, 146, 174, 222, 3, 231, 282, 288, 310]],
  ['Obscurantism', 1, '#6c762c', [276, 195, 94, 286, 293, 152]],
  ['Dilettantism', 15, '#2c7663', [277, 292, 113]],
  ['Social Darwinism', 10, '#76352c', [308, 7, 206, 229, 315]],
  ['Decelerationist Futurism', 9, '#762c62', [90, 172, 268, 328, 289, 290]],
  ['Neo Futurism', 14, '#46762c', [90, 185, 261, 327, 295]],
  ['Poopism', 15, '#765f2c', [136, 185, 110, 92, 232, 284, 288]],
  ['Dixieland Separatism', 3, '#2c7641', [146, 150, 212, 100, 229, 282, 310]],
  ['Organic Nationalism', 2, '#762c5f', [154, 149, 152, 151, 279, 125, 286, 290, 310]],
  ['PewDiePie Futurism', 14, '#76552c', [33, 60, 90, 125, 138, 170, 181, 198, 215, 238, 284, 307, 311]],
  ['Erinism', 6, '#2c762e', [33, 60, 89, 125, 152, 170, 177, 198, 215, 238, 284, 307, 311]],
  ['Esoteric National-Socialism', 0, '#37762c', [14, 62, 59, 84, 82, 91, 94, 132, 133, 148, 150, 165, 159, 173, 199, 206, 216, 236, 269, 308, 320, 327]],
  ["Freda's Popular State", 0, '#45762c', [208, 209, 210, 309, 50, 51, 280, 126, 127, 334, 67]],
  ['Jungism', 0, '#766a2c', [14, 62, 89, 96, 132, 233, 284, 288]],
  ['Neo-Developmentalism', 14, '#2c763b', [34, 62, 66, 107, 134, 150, 158, 40, 183, 181, 200, 337, 213, 226, 304, 327]],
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

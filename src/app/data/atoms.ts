import {AtomDef} from './models';
import {buildNbvAtoms} from './nbv-data';

/**
 * Canonical Starter Atoms plus merged NeoBetterValues Atoms grounded in answer conditions.
 * Each Atom carries its doctrinal identity, summary, and typed logical relations.
 */
const CORE_ATOMS: readonly AtomDef[] = [
  // ── 01. Sovereignty ─────────────────────────────────────────────────────
  {
    id: 'atom-voluntarism',
    name: 'Voluntarism',
    chapter: 'Governance',
    summary:
      'A political doctrine holding that legitimate public authority rests strictly on explicit, revocable consent by autonomous individuals and federated communities rather than territorial monopoly.',
    conditions: [{questionId: 'sov-1', optionIds: ['a', 'b']}],
    axisRefs: ['sovereignty'],
    incompatibleWith: ['atom-constitutionalism', 'atom-unitarism', 'atom-integral-statism'],
  },
  {
    id: 'atom-constitutionalism',
    name: 'Constitutionalism',
    chapter: 'Governance',
    summary:
      'A juridical principle asserting that political authority remains valid only when divided across institutions and bound continuously by higher procedural limits.',
    conditions: [{questionId: 'sov-1', optionIds: ['c']}],
    axisRefs: ['sovereignty'],
    incompatibleWith: ['atom-voluntarism', 'atom-unitarism'],
    synthesizes: ['atom-voluntarism', 'atom-unitarism'],
  },
  {
    id: 'atom-unitarism',
    name: 'Unitarism',
    chapter: 'Governance',
    summary:
      'A state doctrine maintaining that durable civic peace requires one supreme and undivided source of sovereign law above subordinate regions and associations.',
    conditions: [{questionId: 'sov-1', optionIds: ['d', 'e']}],
    axisRefs: ['sovereignty'],
    incompatibleWith: ['atom-voluntarism', 'atom-constitutionalism', 'atom-anarchism'],
  },
  {
    id: 'atom-anarchism',
    name: 'Anarchism',
    chapter: 'Governance',
    summary:
      'A stateless philosophy rejecting compulsory territorial monopolies altogether in favor of voluntary associations, polycentric arbitration, and non-coercive coordination.',
    conditions: [{questionId: 'sov-2', optionIds: ['a', 'f']}],
    axisRefs: ['sovereignty'],
    incompatibleWith: ['atom-unitarism', 'atom-integral-statism'],
  },
  {
    id: 'atom-integral-statism',
    name: 'Integral Statism',
    chapter: 'Governance',
    summary:
      'A centralist thesis affirming that public courts and a unified sovereign state must legally outrank all private societies, guilds, and regional bodies.',
    conditions: [{questionId: 'sov-2', optionIds: ['d', 'e']}],
    axisRefs: ['sovereignty'],
    incompatibleWith: ['atom-voluntarism', 'atom-anarchism'],
  },
  {
    id: 'atom-secessionism',
    name: 'Secessionism',
    chapter: 'Governance',
    summary:
      'A principle recognizing the right of regions, towns, or neglected populations to withdraw peacefully from an existing union and form independent jurisdictions.',
    conditions: [{questionId: 'sov-3', optionIds: ['a', 'b']}],
    axisRefs: ['sovereignty'],
  },

  // ── 02. Polity ──────────────────────────────────────────────────────────
  {
    id: 'atom-direct-democratism',
    name: 'Direct Democratism',
    chapter: 'Governance',
    summary:
      'A participatory doctrine entrusting policy decisions directly to citizen assemblies, sortition panels, or strictly recallable delegates rather than autonomous politicians.',
    conditions: [{questionId: 'pol-1', optionIds: ['a', 'b', 'c']}],
    axisRefs: ['polity'],
    incompatibleWith: ['atom-representative-democratism', 'atom-technocratism'],
  },
  {
    id: 'atom-representative-democratism',
    name: 'Representative Democratism',
    chapter: 'Governance',
    summary:
      'A representative thesis holding that elected stewards should exercise independent public judgment between elections to temper faction and short-term pressure.',
    conditions: [{questionId: 'pol-1', optionIds: ['d']}],
    axisRefs: ['polity'],
    incompatibleWith: ['atom-direct-democratism', 'atom-technocratism'],
    synthesizes: ['atom-direct-democratism', 'atom-technocratism'],
  },
  {
    id: 'atom-technocratism',
    name: 'Technocratism',
    chapter: 'Governance',
    summary:
      'A governance stance elevating vetted technical specialists or unified executive leadership above short-term electoral cycles in pursuit of systemic competence.',
    conditions: [{questionId: 'pol-1', optionIds: ['e', 'f']}],
    axisRefs: ['polity'],
    incompatibleWith: ['atom-direct-democratism', 'atom-representative-democratism'],
  },
  {
    id: 'atom-consensus-democratism',
    name: 'Consensus Democratism',
    chapter: 'Governance',
    summary:
      'A deliberative requirement stating that collective rules attain genuine legitimacy only when open dialogue achieves inclusive agreement without silencing dissenting minorities.',
    conditions: [{questionId: 'pol-2', optionIds: ['a']}],
    axisRefs: ['polity'],
  },

  // ── 03. Jurisprudence ───────────────────────────────────────────────────
  {
    id: 'atom-jusnaturalism',
    name: 'Jusnaturalism',
    chapter: 'Governance',
    summary:
      'A philosophy of law affirming that moral justice and lived human custom precede enacted legislation, rendering a gravely unjust statute devoid of true legal force.',
    conditions: [{questionId: 'jur-1', optionIds: ['a', 'b']}],
    axisRefs: ['jurisprudence'],
    incompatibleWith: ['atom-legal-pluralism', 'atom-legal-positivism'],
  },
  {
    id: 'atom-legal-pluralism',
    name: 'Legal Pluralism',
    chapter: 'Governance',
    summary:
      'An interpretive jurisprudence reconciling formally enacted texts with underlying moral principles of fairness and constitutional integrity.',
    conditions: [{questionId: 'jur-1', optionIds: ['c']}],
    axisRefs: ['jurisprudence'],
    incompatibleWith: ['atom-jusnaturalism', 'atom-legal-positivism'],
    synthesizes: ['atom-jusnaturalism', 'atom-legal-positivism'],
  },
  {
    id: 'atom-legal-positivism',
    name: 'Legal Positivism',
    chapter: 'Governance',
    summary:
      'An analytical thesis distinguishing legal validity strictly by institutional enactment and sovereign recognition rather than moral approval.',
    conditions: [{questionId: 'jur-1', optionIds: ['d', 'e']}],
    axisRefs: ['jurisprudence'],
    incompatibleWith: ['atom-jusnaturalism', 'atom-legal-pluralism'],
  },

  // ── 04. Penology ────────────────────────────────────────────────────────
  {
    id: 'atom-restorative-penologism',
    name: 'Restorative Penologism',
    chapter: 'Governance',
    summary:
      'A penal philosophy prioritizing victim repair, mediated accountability, and social reintegration over the deliberate infliction of retaliatory harm.',
    conditions: [{questionId: 'pen-1', optionIds: ['a', 'b']}],
    axisRefs: ['penology'],
    incompatibleWith: ['atom-deterrence-penologism', 'atom-retributive-penologism'],
  },
  {
    id: 'atom-deterrence-penologism',
    name: 'Deterrence Penologism',
    chapter: 'Governance',
    summary:
      'A containment approach directing legal sanctions calmly toward public safety, incapacitation, and deterring future injury.',
    conditions: [{questionId: 'pen-1', optionIds: ['c']}],
    axisRefs: ['penology'],
    incompatibleWith: ['atom-restorative-penologism', 'atom-retributive-penologism'],
    synthesizes: ['atom-restorative-penologism', 'atom-retributive-penologism'],
  },
  {
    id: 'atom-retributive-penologism',
    name: 'Retributive Penologism',
    chapter: 'Governance',
    summary:
      'A justice doctrine asserting that willful wrongdoing categorically merits proportionate public censure and desert to uphold the moral dignity of victims.',
    conditions: [{questionId: 'pen-1', optionIds: ['d', 'e']}],
    axisRefs: ['penology'],
    incompatibleWith: ['atom-restorative-penologism', 'atom-deterrence-penologism'],
  },

  // ── 05. Property ────────────────────────────────────────────────────────
  {
    id: 'atom-communalism',
    name: 'Communalism',
    chapter: 'Economy',
    summary:
      'A property theory reserving productive tools, land, and shared social infrastructure for democratic collective stewardship while protecting personal possessions.',
    conditions: [{questionId: 'prp-1', optionIds: ['a', 'b']}],
    axisRefs: ['property'],
    incompatibleWith: ['atom-social-proprietism', 'atom-propertarianism'],
  },
  {
    id: 'atom-social-proprietism',
    name: 'Social Proprietism',
    chapter: 'Economy',
    summary:
      'A social-obligation theory holding private ownership legitimate only so long as holders respect shared ecological, labor, and public duties.',
    conditions: [{questionId: 'prp-1', optionIds: ['c']}],
    axisRefs: ['property'],
    incompatibleWith: ['atom-communalism', 'atom-propertarianism'],
    synthesizes: ['atom-communalism', 'atom-propertarianism'],
  },
  {
    id: 'atom-propertarianism',
    name: 'Propertarianism',
    chapter: 'Economy',
    summary:
      'An ownership principle grounding exclusive rights to hold, invest, and freely exchange assets in individual acquisition and non-aggression.',
    conditions: [{questionId: 'prp-1', optionIds: ['d', 'e']}],
    axisRefs: ['property'],
    incompatibleWith: ['atom-communalism', 'atom-social-proprietism'],
  },
  {
    id: 'atom-georgism',
    name: 'Georgism',
    chapter: 'Economy',
    summary:
      'A land-value doctrine treating unimproved earth, mineral sites, and locational rents as an inalienable common inheritance rather than private windfalls.',
    conditions: [{questionId: 'prp-2', optionIds: ['a', 'b']}],
    axisRefs: ['property'],
  },
  {
    id: 'atom-open-access-commonism',
    name: 'Open-Access Commonism',
    chapter: 'Economy',
    summary:
      'An information ethic opposing artificial patent and copyright monopolies so scientific discoveries and cultural heritage remain open human commons.',
    conditions: [{questionId: 'prp-3', optionIds: ['a', 'b']}],
    axisRefs: ['property'],
  },

  // ── 06. Allocation ──────────────────────────────────────────────────────
  {
    id: 'atom-planned-allocativism',
    name: 'Planned Allocativism',
    chapter: 'Economy',
    summary:
      'An allocation thesis coordinating essential production directly by social need and public price bands rather than volatile profit bidding.',
    conditions: [{questionId: 'alc-1', optionIds: ['a', 'b']}],
    axisRefs: ['allocation'],
    incompatibleWith: ['atom-dirigism', 'atom-free-market-catallactism'],
  },
  {
    id: 'atom-dirigism',
    name: 'Dirigism',
    chapter: 'Economy',
    summary:
      'A mixed coordination principle using flexible market prices for daily consumer signals while steering strategic long-term capital through public investment.',
    conditions: [{questionId: 'alc-1', optionIds: ['c']}],
    axisRefs: ['allocation'],
    incompatibleWith: ['atom-planned-allocativism', 'atom-free-market-catallactism'],
    synthesizes: ['atom-planned-allocativism', 'atom-free-market-catallactism'],
  },
  {
    id: 'atom-free-market-catallactism',
    name: 'Free-Market Catallactism',
    chapter: 'Economy',
    summary:
      'An epistemic market doctrine holding that unhampered competitive prices distill dispersed scarcity information impossible for central authorities to calculate.',
    conditions: [{questionId: 'alc-1', optionIds: ['d', 'e']}],
    axisRefs: ['allocation'],
    incompatibleWith: ['atom-planned-allocativism', 'atom-dirigism'],
  },

  // ── 07. Distribution ────────────────────────────────────────────────────
  {
    id: 'atom-distributive-egalitarianism',
    name: 'Distributive Egalitarianism',
    chapter: 'Economy',
    summary:
      'An economic justice stance permitting material disparities only when they demonstrably elevate the worst off, or aiming directly at equal material standing.',
    conditions: [{questionId: 'dst-1', optionIds: ['a', 'b']}],
    axisRefs: ['distribution'],
    incompatibleWith: ['atom-sufficientarianism', 'atom-entitlement-proprietism'],
  },
  {
    id: 'atom-sufficientarianism',
    name: 'Sufficientarianism',
    chapter: 'Economy',
    summary:
      'A threshold principle tolerating earned material variation once every person enjoys a secure baseline and top concentration remains bounded.',
    conditions: [{questionId: 'dst-1', optionIds: ['c']}],
    axisRefs: ['distribution'],
    incompatibleWith: ['atom-distributive-egalitarianism', 'atom-entitlement-proprietism'],
    synthesizes: ['atom-distributive-egalitarianism', 'atom-entitlement-proprietism'],
  },
  {
    id: 'atom-entitlement-proprietism',
    name: 'Entitlement Proprietism',
    chapter: 'Economy',
    summary:
      'A procedural justice thesis defending unequal wealth holdings whenever generated through voluntary trade, skill, risk, and just acquisition.',
    conditions: [{questionId: 'dst-1', optionIds: ['d', 'e']}],
    axisRefs: ['distribution'],
    incompatibleWith: ['atom-distributive-egalitarianism', 'atom-sufficientarianism'],
  },
  {
    id: 'atom-universal-welfarism',
    name: 'Universal Welfarism',
    chapter: 'Economy',
    summary:
      'A social-guarantee stance removing core healthcare, education, housing, and basic livelihood from private market insecurity through universal provision.',
    conditions: [{questionId: 'dst-3', optionIds: ['a', 'b']}],
    axisRefs: ['distribution'],
    incompatibleWith: ['atom-voluntary-fiscalism'],
  },
  {
    id: 'atom-voluntary-fiscalism',
    name: 'Voluntary Fiscalism',
    chapter: 'Economy',
    summary:
      'An anti-coercion tax stance confining material relief to voluntary charity, mutual aid societies, and personal thrift without compulsory levies.',
    conditions: [{questionId: 'dst-3', optionIds: ['d']}],
    axisRefs: ['distribution'],
    incompatibleWith: ['atom-universal-welfarism'],
  },

  // ── 08. Labor ───────────────────────────────────────────────────────────
  {
    id: 'atom-post-work-liberationism',
    name: 'Post-Work Liberationism',
    chapter: 'Economy',
    summary:
      'A post-scarcity thesis seeking to shrink compulsory toil and automate drudgery so human existence expands into play, inquiry, and unalienated creation.',
    conditions: [{questionId: 'lab-1', optionIds: ['a', 'b']}],
    axisRefs: ['labor'],
    incompatibleWith: ['atom-balanced-laborism', 'atom-productivism'],
  },
  {
    id: 'atom-balanced-laborism',
    name: 'Balanced Laborism',
    chapter: 'Economy',
    summary:
      'A humane labor ethic honoring useful craft while keeping paid exertion in steady equilibrium with rest, kinship, and civic participation.',
    conditions: [{questionId: 'lab-1', optionIds: ['c']}],
    axisRefs: ['labor'],
    incompatibleWith: ['atom-post-work-liberationism', 'atom-productivism'],
    synthesizes: ['atom-post-work-liberationism', 'atom-productivism'],
  },
  {
    id: 'atom-productivism',
    name: 'Productivism',
    chapter: 'Economy',
    summary:
      'A character-and-output ethic treating disciplined work and rising material productivity as central vehicles of human dignity and social vitality.',
    conditions: [{questionId: 'lab-1', optionIds: ['d', 'e']}],
    axisRefs: ['labor'],
    incompatibleWith: ['atom-post-work-liberationism', 'atom-balanced-laborism'],
  },

  // ── 09. Stratification ──────────────────────────────────────────────────
  {
    id: 'atom-horizontalism',
    name: 'Horizontalism',
    chapter: 'Society',
    summary:
      'An egalitarian social stance dismantling permanent status ranks so coordination roles rotate among peers without institutionalized prestige.',
    conditions: [{questionId: 'str-1', optionIds: ['a', 'b']}],
    axisRefs: ['stratification'],
    incompatibleWith: ['atom-meritocratism', 'atom-hierarchism'],
  },
  {
    id: 'atom-meritocratism',
    name: 'Meritocratism',
    chapter: 'Society',
    summary:
      'An opportunity doctrine accepting differentiated competence tiers only when every ladder remains openly accessible to demonstrated talent.',
    conditions: [{questionId: 'str-1', optionIds: ['c']}],
    axisRefs: ['stratification'],
    incompatibleWith: ['atom-horizontalism', 'atom-hierarchism'],
    synthesizes: ['atom-horizontalism', 'atom-hierarchism'],
  },
  {
    id: 'atom-hierarchism',
    name: 'Hierarchism',
    chapter: 'Society',
    summary:
      'An organic order thesis upholding durable social stations and inherited duties as indispensable anchors of mutual obligation and clarity.',
    conditions: [{questionId: 'str-1', optionIds: ['d', 'e']}],
    axisRefs: ['stratification'],
    incompatibleWith: ['atom-horizontalism', 'atom-meritocratism'],
  },

  // ── 10. Collectivity ────────────────────────────────────────────────────
  {
    id: 'atom-individualism',
    name: 'Individualism',
    chapter: 'Society',
    summary:
      'An ontological stance affirming autonomous individual persons as the primary bearers of moral standing and voluntary social pacts.',
    conditions: [{questionId: 'col-1', optionIds: ['a', 'b']}],
    axisRefs: ['collectivity'],
    incompatibleWith: ['atom-relationalism', 'atom-organic-holism'],
  },
  {
    id: 'atom-relationalism',
    name: 'Relationalism',
    chapter: 'Society',
    summary:
      'A personalist sociology holding that individual agency and shared communal bonds co-constitute one another through continuous dialogue.',
    conditions: [{questionId: 'col-1', optionIds: ['c']}],
    axisRefs: ['collectivity'],
    incompatibleWith: ['atom-individualism', 'atom-organic-holism'],
    synthesizes: ['atom-individualism', 'atom-organic-holism'],
  },
  {
    id: 'atom-organic-holism',
    name: 'Organic Holism',
    chapter: 'Society',
    summary:
      'A communal ontology viewing kinship, inherited language, and collective continuity as real wholes that precede and shape personal identity.',
    conditions: [{questionId: 'col-1', optionIds: ['d', 'e']}],
    axisRefs: ['collectivity'],
    incompatibleWith: ['atom-individualism', 'atom-relationalism'],
  },

  // ── 11. Territoriality ──────────────────────────────────────────────────
  {
    id: 'atom-territorial-localism',
    name: 'Territorial Localism',
    chapter: 'Society',
    summary:
      'A bounded-polity stance protecting clear civic borders, domestic resilience, and mutual democratic trust against global dislocation.',
    conditions: [{questionId: 'ter-1', optionIds: ['a', 'b']}],
    axisRefs: ['territoriality'],
    incompatibleWith: ['atom-civic-internationalism', 'atom-cosmopolitanism', 'atom-global-federalism'],
  },
  {
    id: 'atom-civic-internationalism',
    name: 'Civic Internationalism',
    chapter: 'Society',
    summary:
      'A cooperative border ethic preserving orderly local jurisdictions while welcoming cross-border trade, mobility, and multilateral treaties.',
    conditions: [{questionId: 'ter-1', optionIds: ['c']}],
    axisRefs: ['territoriality'],
    incompatibleWith: ['atom-territorial-localism', 'atom-cosmopolitanism'],
    synthesizes: ['atom-territorial-localism', 'atom-cosmopolitanism'],
  },
  {
    id: 'atom-cosmopolitanism',
    name: 'Cosmopolitanism',
    chapter: 'Society',
    summary:
      'A planetary ethic treating national borders as arbitrary barriers and affirming shared standing across a unified human community.',
    conditions: [{questionId: 'ter-1', optionIds: ['d']}],
    axisRefs: ['territoriality'],
    incompatibleWith: ['atom-territorial-localism', 'atom-civic-internationalism'],
  },
  {
    id: 'atom-open-border-mobilityism',
    name: 'Open-Border Mobilityism',
    chapter: 'Society',
    summary:
      'A mobility principle affirming broad human freedom to cross borders peacefully in pursuit of work, safety, and association.',
    conditions: [{questionId: 'ter-5', optionIds: ['c']}],
    axisRefs: ['territoriality'],
  },
  {
    id: 'atom-global-federalism',
    name: 'Global Federalism',
    chapter: 'Society',
    summary:
      'A supranational institutional thesis establishing binding planetary arbitration and rules to govern global commons and shared survival risks.',
    conditions: [{questionId: 'ter-6', optionIds: ['c']}],
    axisRefs: ['territoriality'],
    incompatibleWith: ['atom-territorial-localism'],
  },

  // ── 12. Temporality ─────────────────────────────────────────────────────
  {
    id: 'atom-traditionalism',
    name: 'Traditionalism',
    chapter: 'Society',
    summary:
      'An inheritance posture treating tested historical custom as a vital equilibrium that preserves continuity across generations.',
    conditions: [{questionId: 'tmp-1', optionIds: ['a', 'b']}],
    axisRefs: ['temporality'],
    incompatibleWith: ['atom-reformism', 'atom-futurism'],
  },
  {
    id: 'atom-reformism',
    name: 'Reformism',
    chapter: 'Society',
    summary:
      'An evolutionary ethic drawing lessons from inherited experience while revising institutions purposefully to meet novel conditions.',
    conditions: [{questionId: 'tmp-1', optionIds: ['c']}],
    axisRefs: ['temporality'],
    incompatibleWith: ['atom-traditionalism', 'atom-futurism'],
    synthesizes: ['atom-traditionalism', 'atom-futurism'],
  },
  {
    id: 'atom-futurism',
    name: 'Futurism',
    chapter: 'Society',
    summary:
      'A forward-rupture orientation treating inherited precedent as inertia to transcend in building unprecedented human horizons.',
    conditions: [{questionId: 'tmp-1', optionIds: ['d', 'e']}],
    axisRefs: ['temporality'],
    incompatibleWith: ['atom-traditionalism', 'atom-reformism'],
  },

  // ── 13. Acculturation ───────────────────────────────────────────────────
  {
    id: 'atom-cultural-particularism',
    name: 'Cultural Particularism',
    chapter: 'Ethics',
    summary:
      'A diversity-defense stance shielding rooted local lifeways and languages from homogenizing universal scripts.',
    conditions: [{questionId: 'acc-1', optionIds: ['a', 'b']}],
    axisRefs: ['acculturation'],
    incompatibleWith: ['atom-civic-pluralism', 'atom-ethical-universalism'],
  },
  {
    id: 'atom-civic-pluralism',
    name: 'Civic Pluralism',
    chapter: 'Ethics',
    summary:
      'A coexistence model protecting varied cultural traditions inside a minimal baseline of shared public rights.',
    conditions: [{questionId: 'acc-1', optionIds: ['c']}],
    axisRefs: ['acculturation'],
    incompatibleWith: ['atom-cultural-particularism', 'atom-ethical-universalism'],
    synthesizes: ['atom-cultural-particularism', 'atom-ethical-universalism'],
  },
  {
    id: 'atom-ethical-universalism',
    name: 'Ethical Universalism',
    chapter: 'Ethics',
    summary:
      'A cosmopolitan normativity affirming one rational standard of human dignity binding across every culture beyond surface variation.',
    conditions: [{questionId: 'acc-1', optionIds: ['d']}],
    axisRefs: ['acculturation'],
    incompatibleWith: ['atom-cultural-particularism', 'atom-civic-pluralism'],
  },

  // ── 14. Coercion ────────────────────────────────────────────────────────
  {
    id: 'atom-pacifism',
    name: 'Pacifism',
    chapter: 'Ethics',
    summary:
      'A nonviolent moral stance renouncing organized warfare outright or restricting armed defense solely to immediate existential survival.',
    conditions: [{questionId: 'coe-1', optionIds: ['a', 'b']}],
    axisRefs: ['coercion'],
    incompatibleWith: ['atom-deterrence-realism', 'atom-martialism'],
  },
  {
    id: 'atom-deterrence-realism',
    name: 'Deterrence Realism',
    chapter: 'Ethics',
    summary:
      'A strategic equilibrium stance maintaining credible defensive strength to prevent aggression while avoiding expansionist militarism.',
    conditions: [{questionId: 'coe-1', optionIds: ['c']}],
    axisRefs: ['coercion'],
    incompatibleWith: ['atom-pacifism', 'atom-martialism'],
    synthesizes: ['atom-pacifism', 'atom-martialism'],
  },
  {
    id: 'atom-martialism',
    name: 'Martialism',
    chapter: 'Ethics',
    summary:
      'A martial-vitality stance treating disciplined readiness and decisive force projection as foundations of political vigor and peace.',
    conditions: [{questionId: 'coe-1', optionIds: ['d']}],
    axisRefs: ['coercion'],
    incompatibleWith: ['atom-pacifism', 'atom-deterrence-realism', 'atom-antimilitarism'],
  },
  {
    id: 'atom-antimilitarism',
    name: 'Antimilitarism',
    chapter: 'Ethics',
    summary:
      'An anti-militarist commitment aiming to dismantle standing armies and escape escalatory security dilemmas through civilian defense.',
    conditions: [{questionId: 'coe-3', optionIds: ['a']}],
    axisRefs: ['coercion'],
    incompatibleWith: ['atom-martialism'],
  },

  // ── 15. Normativity ─────────────────────────────────────────────────────
  {
    id: 'atom-moral-constructivism',
    name: 'Moral Constructivism',
    chapter: 'Ethics',
    summary:
      'A metaethical position viewing moral norms as human-built cooperative agreements or evaluative attitudes rather than cosmic furniture.',
    conditions: [{questionId: 'nrm-1', optionIds: ['a', 'b']}],
    axisRefs: ['normativity'],
    incompatibleWith: ['atom-moral-proceduralism', 'atom-moral-realism'],
  },
  {
    id: 'atom-moral-proceduralism',
    name: 'Moral Proceduralism',
    chapter: 'Ethics',
    summary:
      'A reflective metaethics grounding objective moral validity in impartial tests of rational justification across equal agents.',
    conditions: [{questionId: 'nrm-1', optionIds: ['c']}],
    axisRefs: ['normativity'],
    incompatibleWith: ['atom-moral-constructivism', 'atom-moral-realism'],
    synthesizes: ['atom-moral-constructivism', 'atom-moral-realism'],
  },
  {
    id: 'atom-moral-realism',
    name: 'Moral Realism',
    chapter: 'Ethics',
    summary:
      'A realist thesis affirming mind-independent moral truths discoverable by disciplined reason beyond transient convention.',
    conditions: [{questionId: 'nrm-1', optionIds: ['d', 'e']}],
    axisRefs: ['normativity'],
    incompatibleWith: ['atom-moral-constructivism', 'atom-moral-proceduralism'],
  },

  // ── 16. Axiology ────────────────────────────────────────────────────────
  {
    id: 'atom-consequentialism',
    name: 'Consequentialism',
    chapter: 'Ethics',
    summary:
      'A teleological ethics evaluating actions and institutions strictly by their net expected effect on conscious flourishing and suffering.',
    conditions: [{questionId: 'axl-1', optionIds: ['a', 'b']}],
    axisRefs: ['axiology'],
    incompatibleWith: ['atom-threshold-deontologism', 'atom-deontologism'],
  },
  {
    id: 'atom-threshold-deontologism',
    name: 'Threshold Deontologism',
    chapter: 'Ethics',
    summary:
      'A hybrid axiology weighing systemic consequences carefully while preserving strict side-constraints against severe personal violations.',
    conditions: [{questionId: 'axl-1', optionIds: ['c']}],
    axisRefs: ['axiology'],
    incompatibleWith: ['atom-consequentialism', 'atom-deontologism'],
    synthesizes: ['atom-consequentialism', 'atom-deontologism'],
  },
  {
    id: 'atom-deontologism',
    name: 'Deontologism',
    chapter: 'Ethics',
    summary:
      'A duty-centered ethics forbidding the instrumental sacrifice of rational persons regardless of aggregate calculations.',
    conditions: [{questionId: 'axl-1', optionIds: ['d', 'e']}],
    axisRefs: ['axiology'],
    incompatibleWith: ['atom-consequentialism', 'atom-threshold-deontologism'],
  },

  // ── 17. Epistemology ────────────────────────────────────────────────────
  {
    id: 'atom-fallibilism',
    name: 'Fallibilism',
    chapter: 'Philosophy',
    summary:
      'An epistemic stance holding every empirical and normative claim permanently provisional and open to error-correction and refutation.',
    conditions: [{questionId: 'epi-1', optionIds: ['a']}],
    axisRefs: ['epistemology'],
    incompatibleWith: ['atom-epistemic-coherentism', 'atom-foundationalism'],
  },
  {
    id: 'atom-epistemic-coherentism',
    name: 'Epistemic Coherentism',
    chapter: 'Philosophy',
    summary:
      'A reliabilist epistemology treating justified knowledge as a mutually reinforcing web refined steadily through repeatable inquiry.',
    conditions: [{questionId: 'epi-1', optionIds: ['b', 'c']}],
    axisRefs: ['epistemology'],
    incompatibleWith: ['atom-fallibilism', 'atom-foundationalism'],
    synthesizes: ['atom-fallibilism', 'atom-foundationalism'],
  },
  {
    id: 'atom-foundationalism',
    name: 'Foundationalism',
    chapter: 'Philosophy',
    summary:
      'A rationalist theory of knowledge anchoring valid inference in self-evident basic axioms and indubitable first principles.',
    conditions: [{questionId: 'epi-1', optionIds: ['d', 'e']}],
    axisRefs: ['epistemology'],
    incompatibleWith: ['atom-fallibilism', 'atom-epistemic-coherentism'],
  },

  // ── 18. Metaphysics ─────────────────────────────────────────────────────
  {
    id: 'atom-physicalism',
    name: 'Physicalism',
    chapter: 'Philosophy',
    summary:
      'A naturalist ontology explaining mind, agency, and value as patterns emerging wholly within physical matter and neural organization.',
    conditions: [{questionId: 'met-1', optionIds: ['a', 'b']}],
    axisRefs: ['metaphysics'],
    incompatibleWith: ['atom-dualism', 'atom-idealism'],
  },
  {
    id: 'atom-dualism',
    name: 'Dualism',
    chapter: 'Philosophy',
    summary:
      'A balanced ontology treating subjective experience and physical structure as co-fundamental facets neither reducible to the other.',
    conditions: [{questionId: 'met-1', optionIds: ['c']}],
    axisRefs: ['metaphysics'],
    incompatibleWith: ['atom-physicalism', 'atom-idealism'],
    synthesizes: ['atom-physicalism', 'atom-idealism'],
  },
  {
    id: 'atom-idealism',
    name: 'Idealism',
    chapter: 'Philosophy',
    summary:
      'A consciousness-first ontology taking experiential mind or intelligible form as primary and physical nature as its outer appearance.',
    conditions: [{questionId: 'met-1', optionIds: ['d', 'e']}],
    axisRefs: ['metaphysics'],
    incompatibleWith: ['atom-physicalism', 'atom-dualism'],
  },

  // ── 19. Biosphere ───────────────────────────────────────────────────────
  {
    id: 'atom-ecocentrism',
    name: 'Ecocentrism',
    chapter: 'Philosophy',
    summary:
      'An ecological ethic attributing intrinsic standing to living ecosystems and binding human activity within finite planetary boundaries.',
    conditions: [{questionId: 'bio-1', optionIds: ['a', 'b']}],
    axisRefs: ['biosphere'],
    incompatibleWith: ['atom-ecological-stewardshipism', 'atom-anthropocentrism'],
  },
  {
    id: 'atom-ecological-stewardshipism',
    name: 'Ecological Stewardshipism',
    chapter: 'Philosophy',
    summary:
      'A co-endurance doctrine coordinating human technological development with active preservation of wild biodiversity and watershed health.',
    conditions: [{questionId: 'bio-1', optionIds: ['c']}],
    axisRefs: ['biosphere'],
    incompatibleWith: ['atom-ecocentrism', 'atom-anthropocentrism'],
    synthesizes: ['atom-ecocentrism', 'atom-anthropocentrism'],
  },
  {
    id: 'atom-anthropocentrism',
    name: 'Anthropocentrism',
    chapter: 'Philosophy',
    summary:
      'A human-centered cosmology treating non-human nature primarily as raw endowment awaiting deliberate cultivation for conscious flourishing.',
    conditions: [{questionId: 'bio-1', optionIds: ['d', 'e']}],
    axisRefs: ['biosphere'],
    incompatibleWith: ['atom-ecocentrism', 'atom-ecological-stewardshipism'],
  },
  {
    id: 'atom-degrowthism',
    name: 'Degrowthism',
    chapter: 'Philosophy',
    summary:
      'A steady-state material doctrine advocating intentional throughput reduction and sufficiency in harmony with carrying capacity.',
    conditions: [{questionId: 'bio-5', optionIds: ['a', 'b']}],
    axisRefs: ['biosphere'],
  },

  // ── 20. Embodiment ──────────────────────────────────────────────────────
  {
    id: 'atom-bioconservatism',
    name: 'Bioconservatism',
    chapter: 'Philosophy',
    summary:
      'An anthropological restraint stance safeguarding evolved human embodiment and restricting medical intervention strictly to healing disease.',
    conditions: [{questionId: 'emb-1', optionIds: ['a', 'b']}],
    axisRefs: ['embodiment'],
    incompatibleWith: ['atom-morphological-autonomism', 'atom-transhumanism'],
  },
  {
    id: 'atom-morphological-autonomism',
    name: 'Morphological Autonomism',
    chapter: 'Philosophy',
    summary:
      'A bodily-autonomy stance empowering consenting adults to expand sensory, cognitive, or physiological capacities responsibly by choice.',
    conditions: [{questionId: 'emb-1', optionIds: ['c']}],
    axisRefs: ['embodiment'],
    incompatibleWith: ['atom-bioconservatism', 'atom-transhumanism'],
    synthesizes: ['atom-bioconservatism', 'atom-transhumanism'],
  },
  {
    id: 'atom-transhumanism',
    name: 'Transhumanism',
    chapter: 'Philosophy',
    summary:
      'A post-biological project viewing evolved human hardware as an early stage meant to be radically augmented and surpassed by engineering.',
    conditions: [{questionId: 'emb-1', optionIds: ['d']}],
    axisRefs: ['embodiment'],
    incompatibleWith: ['atom-bioconservatism', 'atom-morphological-autonomism'],
  },
];

export const ATOMS: readonly AtomDef[] = [
  ...CORE_ATOMS,
  ...buildNbvAtoms(new Set(CORE_ATOMS.map((atom) => atom.id))),
];

export const ATOM_MAP: Readonly<Record<string, AtomDef>> = ATOMS.reduce(
  (acc, atom) => {
    acc[atom.id] = atom;
    return acc;
  },
  {} as Record<string, AtomDef>,
);

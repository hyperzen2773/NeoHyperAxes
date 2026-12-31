import {ATOM_MAP} from './atoms';
import {AxisGroup, AxisId, CategoryProjection, ValueCondition, ValueRule} from './models';
import {buildNbvValues} from './nbv-data';

interface ValueSpec {
  readonly id: string;
  readonly name: string;
  readonly chapter: AxisGroup;
  readonly summary: string;
  readonly atomIds: readonly string[];
  readonly contexts?: readonly CategoryProjection[];
}

function buildValueRule(spec: ValueSpec): ValueRule {
  const condByQuestion = new Map<string, string[]>();
  const axisSet = new Set<AxisId>();

  for (const atomId of spec.atomIds) {
    const atom = ATOM_MAP[atomId];
    if (!atom) {
      throw new Error(`Unknown atomId "${atomId}" referenced by Value "${spec.id}".`);
    }
    for (const ref of atom.axisRefs) {
      axisSet.add(ref);
    }
    for (const cond of atom.conditions) {
      const existing = condByQuestion.get(cond.questionId);
      if (existing) {
        const intersected = existing.filter((opt) => cond.optionIds.includes(opt));
        condByQuestion.set(cond.questionId, intersected);
      } else {
        condByQuestion.set(cond.questionId, [...cond.optionIds]);
      }
    }
  }

  const conditions: ValueCondition[] = [...condByQuestion.entries()].map(([questionId, optionIds]) => ({
    questionId,
    optionIds,
  }));

  const contexts: readonly CategoryProjection[] =
    spec.contexts && spec.contexts.length > 0
      ? spec.contexts
      : [{category: spec.chapter}];

  return {
    id: spec.id,
    name: spec.name,
    chapter: spec.chapter,
    summary: spec.summary,
    atomIds: spec.atomIds,
    conditions,
    axisRefs: [...axisSet],
    contexts,
  };
}

const VALUE_SPECS: readonly ValueSpec[] = [
  // ── Starter Single-Atom Core Stances (40) ───────────────────────────────
  {
    id: 'val-voluntarism',
    name: 'Voluntarism',
    chapter: 'Governance',
    atomIds: ['atom-voluntarism'],
    summary:
      'A political conviction treating rightful authority as resting strictly on explicit, revocable consent rather than territorial coercion.',
  },
  {
    id: 'val-unitarism',
    name: 'Unitarism',
    chapter: 'Governance',
    atomIds: ['atom-unitarism'],
    summary:
      'A constitutional stance holding that lasting civil peace demands one supreme, indivisible source of national legal command.',
  },
  {
    id: 'val-direct-democratism',
    name: 'Direct Democratism',
    chapter: 'Governance',
    atomIds: ['atom-direct-democratism'],
    summary:
      'A civic stance entrusting collective policy directly to citizens, sortition panels, or strictly recallable delegates.',
  },
  {
    id: 'val-technocratism',
    name: 'Technocratism',
    chapter: 'Governance',
    atomIds: ['atom-technocratism'],
    summary:
      'A governance orientation placing trust in vetted domain specialists or decisive executive authority over partisan cycles.',
  },
  {
    id: 'val-jusnaturalism',
    name: 'Jusnaturalism',
    chapter: 'Governance',
    atomIds: ['atom-jusnaturalism'],
    summary:
      'A legal doctrine subordinating enacted decrees to prior moral order and lived custom so gravely unjust rules forfeit authority.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Ethics',
        name: 'Moral Jusnaturalism',
        summary:
          'An ethical commitment grounding human obligations in objective natural justice that invalidates unjust positive commands.',
      },
    ],
  },
  {
    id: 'val-legal-positivism',
    name: 'Legal Positivism',
    chapter: 'Governance',
    atomIds: ['atom-legal-positivism'],
    summary:
      'A jurisprudential stance defining valid law by institutional enactment and social recognition apart from personal moral approval.',
  },
  {
    id: 'val-restorative-penologism',
    name: 'Restorative Penologism',
    chapter: 'Governance',
    atomIds: ['atom-restorative-penologism'],
    summary:
      'A penal commitment elevating victim-centered repair, dialogue, and reintegration above punitive incarceration.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Ethics',
        name: 'Reconciliatory Ethicism',
        summary:
          'An interpersonal ethic prioritizing healing fractured ties and repairing concrete harm over inflicting retaliatory suffering.',
      },
    ],
  },
  {
    id: 'val-retributive-penologism',
    name: 'Retributive Penologism',
    chapter: 'Governance',
    atomIds: ['atom-retributive-penologism'],
    summary:
      'A justice thesis maintaining that willful harm demands proportionate public censure and desert to honor victim dignity.',
  },
  {
    id: 'val-communalism',
    name: 'Communalism',
    chapter: 'Economy',
    atomIds: ['atom-communalism'],
    summary:
      'An economic principle reserving productive land, factories, and civic infrastructure for shared stewardship rather than private monopoly.',
  },
  {
    id: 'val-propertarianism',
    name: 'Propertarianism',
    chapter: 'Economy',
    atomIds: ['atom-propertarianism'],
    summary:
      'A property commitment grounding exclusive title to hold, invest, and freely exchange assets in individual right.',
  },
  {
    id: 'val-planned-allocativism',
    name: 'Planned Allocativism',
    chapter: 'Economy',
    atomIds: ['atom-planned-allocativism'],
    summary:
      'An allocative stance coordinating vital production directly by human need and price safeguards rather than speculative bidding.',
  },
  {
    id: 'val-free-market-catallactism',
    name: 'Free-Market Catallactism',
    chapter: 'Economy',
    atomIds: ['atom-free-market-catallactism'],
    summary:
      'An economic stance trusting open price signals as irreplaceable transmitters of dispersed scarcity knowledge.',
  },
  {
    id: 'val-distributive-egalitarianism',
    name: 'Distributive Egalitarianism',
    chapter: 'Economy',
    atomIds: ['atom-distributive-egalitarianism'],
    summary:
      'A justice standard requiring material inequalities to elevate the least advantaged or narrow into equal standing.',
  },
  {
    id: 'val-entitlement-proprietism',
    name: 'Entitlement Proprietism',
    chapter: 'Economy',
    atomIds: ['atom-entitlement-proprietism'],
    summary:
      'A distributive conviction defending unequal wealth whenever acquired through honest effort and voluntary exchange.',
  },
  {
    id: 'val-post-work-liberationism',
    name: 'Post-Work Liberationism',
    chapter: 'Economy',
    atomIds: ['atom-post-work-liberationism'],
    summary:
      'A liberation ethic aimed at shrinking compulsory wage labor so human life expands toward art, care, and inquiry.',
  },
  {
    id: 'val-productivism',
    name: 'Productivism',
    chapter: 'Economy',
    atomIds: ['atom-productivism'],
    summary:
      'A vocational ethic viewing disciplined effort and productive creation as central arenas of adult character and contribution.',
  },
  {
    id: 'val-horizontalism',
    name: 'Horizontalism',
    chapter: 'Society',
    atomIds: ['atom-horizontalism'],
    summary:
      'An egalitarian social posture rejecting permanent prestige ladders in favor of equal standing and rotating coordination.',
  },
  {
    id: 'val-hierarchism',
    name: 'Hierarchism',
    chapter: 'Society',
    atomIds: ['atom-hierarchism'],
    summary:
      'A traditional order stance affirming durable social stations and defined duties as stabilizing pillars of community.',
  },
  {
    id: 'val-individualism',
    name: 'Individualism',
    chapter: 'Society',
    atomIds: ['atom-individualism'],
    summary:
      'An individualistic conviction affirming each autonomous person as the primary unit of moral agency and voluntary association.',
  },
  {
    id: 'val-organic-holism',
    name: 'Organic Holism',
    chapter: 'Society',
    atomIds: ['atom-organic-holism'],
    summary:
      'A relational orientation rooting human identity and obligation deeply inside inherited kinship, language, and shared belonging.',
  },
  {
    id: 'val-territorial-localism',
    name: 'Territorial Localism',
    chapter: 'Society',
    atomIds: ['atom-territorial-localism'],
    summary:
      'A civic-boundary stance holding clear borders essential for mutual aid, democratic trust, and local self-determination.',
  },
  {
    id: 'val-cosmopolitanism',
    name: 'Cosmopolitanism',
    chapter: 'Society',
    atomIds: ['atom-cosmopolitanism'],
    summary:
      'A planetary stance questioning rigid national boundaries in favor of shared human standing and free movement.',
  },
  {
    id: 'val-traditionalism',
    name: 'Traditionalism',
    chapter: 'Society',
    atomIds: ['atom-traditionalism'],
    summary:
      'A generational posture respecting tested customs as hard-won wisdom that anchors social continuity.',
  },
  {
    id: 'val-futurism',
    name: 'Futurism',
    chapter: 'Society',
    atomIds: ['atom-futurism'],
    summary:
      'A forward-looking orientation treating obsolete precedent as inertia to surpass in shaping new human possibilities.',
  },
  {
    id: 'val-cultural-particularism',
    name: 'Cultural Particularism',
    chapter: 'Ethics',
    atomIds: ['atom-cultural-particularism'],
    summary:
      'A cultural-autonomy ethic protecting distinctive local lifeways and customs against uniform global standardization.',
  },
  {
    id: 'val-ethical-universalism',
    name: 'Ethical Universalism',
    chapter: 'Ethics',
    atomIds: ['atom-ethical-universalism'],
    summary:
      'A universalist commitment holding that core rational standards of human dignity apply identically across every culture.',
  },
  {
    id: 'val-pacifism',
    name: 'Pacifism',
    chapter: 'Ethics',
    atomIds: ['atom-pacifism'],
    summary:
      'An anti-war commitment renouncing organized aggression or limiting force strictly to immediate existential defense.',
  },
  {
    id: 'val-martialism',
    name: 'Martialism',
    chapter: 'Ethics',
    atomIds: ['atom-martialism'],
    summary:
      'A security stance treating active military vitality and decisive force readiness as vital guarantees of order.',
  },
  {
    id: 'val-moral-constructivism',
    name: 'Moral Constructivism',
    chapter: 'Ethics',
    atomIds: ['atom-moral-constructivism'],
    summary:
      'A metaethical position viewing moral norms as human-built agreements or evaluative attitudes rather than cosmic facts.',
  },
  {
    id: 'val-moral-realism',
    name: 'Moral Realism',
    chapter: 'Ethics',
    atomIds: ['atom-moral-realism'],
    summary:
      'A realist ethics affirming genuine mind-independent moral truths accessible through disciplined human reason.',
  },
  {
    id: 'val-consequentialism',
    name: 'Consequentialism',
    chapter: 'Ethics',
    atomIds: ['atom-consequentialism'],
    summary:
      'An outcome-centered ethics judging choices strictly by their net effect on lived flourishing and suffering.',
  },
  {
    id: 'val-deontologism',
    name: 'Deontologism',
    chapter: 'Ethics',
    atomIds: ['atom-deontologism'],
    summary:
      'A duty-first ethics forbidding the instrumental misuse of rational persons regardless of aggregate calculations.',
  },
  {
    id: 'val-fallibilism',
    name: 'Fallibilism',
    chapter: 'Philosophy',
    atomIds: ['atom-fallibilism'],
    summary:
      'An epistemic discipline holding every belief claim permanently open to testing, revision, and rational refutation.',
  },
  {
    id: 'val-foundationalism',
    name: 'Foundationalism',
    chapter: 'Philosophy',
    atomIds: ['atom-foundationalism'],
    summary:
      'A rationalist theory anchoring reliable knowledge on self-evident first principles and deductive clarity.',
  },
  {
    id: 'val-physicalism',
    name: 'Physicalism',
    chapter: 'Philosophy',
    atomIds: ['atom-physicalism'],
    summary:
      'A material ontology explaining consciousness and agency as emergent processes wholly rooted in physical reality.',
  },
  {
    id: 'val-idealism',
    name: 'Idealism',
    chapter: 'Philosophy',
    atomIds: ['atom-idealism'],
    summary:
      'A metaphysical stance taking conscious mind or intelligible form as ontologically fundamental over inert matter.',
  },
  {
    id: 'val-ecocentrism',
    name: 'Ecocentrism',
    chapter: 'Philosophy',
    atomIds: ['atom-ecocentrism'],
    summary:
      'An ecological conviction granting living ecosystems intrinsic moral standing independent of human exploitation.',
  },
  {
    id: 'val-anthropocentrism',
    name: 'Anthropocentrism',
    chapter: 'Philosophy',
    atomIds: ['atom-anthropocentrism'],
    summary:
      'A human-centered ontology treating natural endowments as materials for deliberate cultivation toward conscious flourishing.',
  },
  {
    id: 'val-bioconservatism',
    name: 'Bioconservatism',
    chapter: 'Philosophy',
    atomIds: ['atom-bioconservatism'],
    summary:
      'An anthropological commitment protecting evolved human biology and confining medicine strictly to healing.',
  },
  {
    id: 'val-transhumanism',
    name: 'Transhumanism',
    chapter: 'Philosophy',
    atomIds: ['atom-transhumanism'],
    summary:
      'A post-biological orientation viewing evolved human limits as starting thresholds to expand deliberately through science.',
  },

  // ── Intra-Axis & Focused Mechanism Particles (15) ───────────────────────
  {
    id: 'val-polycentric-anarchism',
    name: 'Polycentric Anarchism',
    chapter: 'Governance',
    atomIds: ['atom-voluntarism', 'atom-anarchism'],
    summary:
      'A stateless legal model combining revocable consent with overlapping non-monopoly courts and mutual arbitration societies.',
  },
  {
    id: 'val-integral-absolutism',
    name: 'Integral Absolutism',
    chapter: 'Governance',
    atomIds: ['atom-unitarism', 'atom-integral-statism'],
    summary:
      'A unified state doctrine vesting supreme indivisible command and superior public jurisdiction in one sovereign center.',
  },
  {
    id: 'val-deliberative-consensusism',
    name: 'Deliberative Consensusism',
    chapter: 'Governance',
    atomIds: ['atom-direct-democratism', 'atom-consensus-democratism'],
    summary:
      'A self-governing standard pairing direct citizen assemblies with inclusive consensus dialogue that refuses to silence minorities.',
  },
  {
    id: 'val-confederal-secessionism',
    name: 'Confederal Secessionism',
    chapter: 'Governance',
    atomIds: ['atom-voluntarism', 'atom-secessionism'],
    summary:
      'A territorial-exit doctrine uniting revocable federation with a concrete right for mistreated or dissenting regions to leave peacefully.',
  },
  {
    id: 'val-constitutional-positivism',
    name: 'Constitutional Positivism',
    chapter: 'Governance',
    atomIds: ['atom-constitutionalism', 'atom-legal-positivism'],
    summary:
      'A legal-order principle uniting divided constitutional checks with clear statutory criteria of enacted validity.',
  },
  {
    id: 'val-georgism',
    name: 'Georgism',
    chapter: 'Economy',
    atomIds: ['atom-georgism'],
    summary:
      'A site-rent doctrine treating unimproved earth as a shared public inheritance rather than speculative private gain.',
  },
  {
    id: 'val-open-access-commonism',
    name: 'Open-Access Commonism',
    chapter: 'Economy',
    atomIds: ['atom-open-access-commonism'],
    summary:
      'An open-culture commitment dismantling patent and copyright monopolies so discovery remains shared human inheritance.',
  },
  {
    id: 'val-civic-georgism',
    name: 'Civic Georgism',
    chapter: 'Economy',
    atomIds: ['atom-social-proprietism', 'atom-georgism'],
    summary:
      'A land-duty synthesis tying lawful asset stewardship directly to returning unimproved earth rents to the public commons.',
  },
  {
    id: 'val-democratic-welfarism',
    name: 'Democratic Welfarism',
    chapter: 'Economy',
    atomIds: ['atom-distributive-egalitarianism', 'atom-universal-welfarism'],
    summary:
      'An egalitarian economic framework removing healthcare, education, and basic security from market exclusion through universal provision.',
  },
  {
    id: 'val-voluntary-philanthropism',
    name: 'Voluntary Philanthropism',
    chapter: 'Economy',
    atomIds: ['atom-entitlement-proprietism', 'atom-voluntary-fiscalism'],
    summary:
      'A strict private-transfer doctrine rejecting compulsory welfare redistribution in favor of voluntary aid and self-earned holdings.',
  },
  {
    id: 'val-world-federalism',
    name: 'World Federalism',
    chapter: 'Society',
    atomIds: ['atom-cosmopolitanism', 'atom-global-federalism'],
    summary:
      'A global institutional framework coupling borderless human solidarity with binding planetary courts and commons governance.',
  },
  {
    id: 'val-borderless-mobilityism',
    name: 'Borderless Mobilityism',
    chapter: 'Society',
    atomIds: ['atom-cosmopolitanism', 'atom-open-border-mobilityism'],
    summary:
      'A border-abolition ethic connecting equal planetary standing directly with unrestricted peaceful movement across regions.',
  },
  {
    id: 'val-pacifist-disarmamentism',
    name: 'Pacifist Disarmamentism',
    chapter: 'Ethics',
    atomIds: ['atom-pacifism', 'atom-antimilitarism'],
    summary:
      'An uncompromising peace stance dismantling standing armies and escalatory alliances in favor of civilian solidarity.',
  },
  {
    id: 'val-steady-state-ecologism',
    name: 'Steady-State Ecologism',
    chapter: 'Philosophy',
    atomIds: ['atom-ecocentrism', 'atom-degrowthism'],
    summary:
      'An ecological sufficiency philosophy subordinating aggregate material throughput directly to carrying capacity and living habitats.',
  },
  {
    id: 'val-ecological-autonomism',
    name: 'Ecological Autonomism',
    chapter: 'Philosophy',
    atomIds: ['atom-ecological-stewardshipism', 'atom-morphological-autonomism'],
    summary:
      'An evolutionary humanism pairing thoughtful ecological balance with consenting personal biological and cognitive enhancement.',
  },

  // ── Emergent Cross-Axis Particle Values (65) ────────────────────────────
  {
    id: 'val-anarcho-pacifism',
    name: 'Anarcho-Pacifism',
    chapter: 'Governance',
    atomIds: ['atom-voluntarism', 'atom-pacifism'],
    summary:
      'A nonviolent stateless synthesis rejecting both monopolized state command and organized warfare as intertwined engines of coercion.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Ethics',
        name: 'Stateless Nonviolentism',
        summary:
          'An anti-coercion ethic forbidding both sovereign war-making and state compulsion in favor of peaceful voluntary cooperation.',
      },
    ],
  },
  {
    id: 'val-geo-libertarianism',
    name: 'Geo-Libertarianism',
    chapter: 'Economy',
    atomIds: ['atom-georgism', 'atom-propertarianism'],
    summary:
      'A property synthesis uniting full private title over earned labor and capital with shared public capture of natural location rent.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Philosophy',
        name: 'Earth-Commons Proprietism',
        summary:
          'A natural-justice synthesis distinguishing human-made artifacts held privately from unimproved earth owed equally to everyone.',
      },
    ],
  },
  {
    id: 'val-ecosocialism',
    name: 'Ecosocialism',
    chapter: 'Economy',
    atomIds: ['atom-communalism', 'atom-ecocentrism'],
    summary:
      'A green-commons synthesis replacing private extraction with democratic social ownership bound strictly within ecological limits.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Philosophy',
        name: 'Metabolic Communalism',
        summary:
          'An ecological cosmology harmonizing shared human productive life with the intrinsic resilience and worth of living ecosystems.',
      },
    ],
  },
  {
    id: 'val-libertarian-communalism',
    name: 'Libertarian Communalism',
    chapter: 'Governance',
    atomIds: ['atom-voluntarism', 'atom-communalism'],
    summary:
      'A decentralized socialism pairing free revocable confederation with collective neighborhood ownership of productive tools.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Economy',
        name: 'Stateless Communalism',
        summary:
          'An anti-monopoly economic order coordinating shared commons horizontally without central state ownership or wage bosses.',
      },
    ],
  },
  {
    id: 'val-anarcho-capitalism',
    name: 'Anarcho-Capitalism',
    chapter: 'Economy',
    atomIds: ['atom-voluntarism', 'atom-propertarianism'],
    summary:
      'A market-anarchist doctrine fusing revocable non-state association with inviolable individual ownership and voluntary exchange.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Governance',
        name: 'Polycentric Proprietism',
        summary:
          'A non-monopolistic governance doctrine anchoring competing dispute resolution strictly in private property title and consent.',
      },
    ],
  },
  {
    id: 'val-civic-communitarianism',
    name: 'Civic Communitarianism',
    chapter: 'Society',
    atomIds: ['atom-constitutionalism', 'atom-organic-holism'],
    summary:
      'A civic synthesis uniting constitutionally bounded power with shared community bonds, inherited duties, and common membership.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Governance',
        name: 'Communal Constitutionalism',
        summary:
          'A republican governance norm embedding divided institutional checks within living social solidarity and civic duty.',
      },
    ],
  },
  {
    id: 'val-market-socialism',
    name: 'Market Socialism',
    chapter: 'Economy',
    atomIds: ['atom-communalism', 'atom-free-market-catallactism'],
    summary:
      'A hybrid economic design pairing collective or worker ownership of productive assets with decentralized price signals.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Governance',
        name: 'Market Cooperativism',
        summary:
          'An institutional arrangement dispersing enterprise control to workers while sparing civil society from central command pricing.',
      },
    ],
  },
  {
    id: 'val-technocratic-planism',
    name: 'Technocratic Planism',
    chapter: 'Governance',
    atomIds: ['atom-technocratism', 'atom-planned-allocativism'],
    summary:
      'An administrative synthesis coupling expert scientific governance with unified physical planning of essential infrastructure.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Economy',
        name: 'Cybernetic Planism',
        summary:
          'A non-market coordination model replacing short-term speculative pricing with systematic long-horizon engineering allocation.',
      },
    ],
  },
  {
    id: 'val-kantian-cosmopolitanism',
    name: 'Kantian Cosmopolitanism',
    chapter: 'Ethics',
    atomIds: ['atom-deontologism', 'atom-cosmopolitanism'],
    summary:
      'A moral-political synthesis treating every person across borders as an inviolable end under universal hospitable law.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Society',
        name: 'Deontological Globalism',
        summary:
          'A borderless civic order grounding universal human hospitality directly in categorical respect for every rational agent.',
      },
    ],
  },
  {
    id: 'val-patriotic-traditionalism',
    name: 'Patriotic Traditionalism',
    chapter: 'Society',
    atomIds: ['atom-territorial-localism', 'atom-traditionalism'],
    summary:
      'A rooted-order doctrine binding clear national boundaries together with enduring ancestral custom and generational stewardship.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Ethics',
        name: 'Custodial Particularism',
        summary:
          'A protective cultural stance shielding inherited civic customs inside resilient self-governing borders.',
      },
    ],
  },
  {
    id: 'val-bioregional-localism',
    name: 'Bioregional Localism',
    chapter: 'Philosophy',
    atomIds: ['atom-ecocentrism', 'atom-territorial-localism'],
    summary:
      'An ecological territorialism fitting self-reliant human communities directly inside the carrying capacities of local watersheds.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Society',
        name: 'Watershed Autarkism',
        summary:
          'A boundary doctrine aligning civic self-sufficiency tightly with soil health, local cycles, and living non-human neighbors.',
      },
    ],
  },
  {
    id: 'val-hedonic-transhumanism',
    name: 'Hedonic Transhumanism',
    chapter: 'Philosophy',
    atomIds: ['atom-transhumanism', 'atom-consequentialism'],
    summary:
      'A consequentialist futurism directing biological and cognitive engineering deliberately toward abolishing suffering and expanding welfare.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Ethics',
        name: 'Post-Biological Utilitarianism',
        summary:
          'An engineering ethic treating the redesign of evolved pain and mortality as urgent duties to maximize conscious well-being.',
      },
    ],
  },
  {
    id: 'val-automated-post-workism',
    name: 'Automated Post-Workism',
    chapter: 'Economy',
    atomIds: ['atom-post-work-liberationism', 'atom-technocratism'],
    summary:
      'A post-scarcity model relying on coordinated technical administration and automation to liberate citizens from mandatory labor.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Governance',
        name: 'Cybernetic Leisurism',
        summary:
          'An automated governance framework delegating routine coordination to experts so public life centers on free civic flourishing.',
      },
    ],
  },
  {
    id: 'val-fallibilist-physicalism',
    name: 'Fallibilist Physicalism',
    chapter: 'Philosophy',
    atomIds: ['atom-fallibilism', 'atom-physicalism'],
    summary:
      'A scientific worldview pairing provisional empirical revisionism with a unified naturalist account of mind and matter.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Ethics',
        name: 'Scientific Humanism',
        summary:
          'A non-dogmatic inquiry posture grounding practical human ethics in revisable evidence within the natural world.',
      },
    ],
  },
  {
    id: 'val-platonic-jusnaturalism',
    name: 'Platonic Jusnaturalism',
    chapter: 'Philosophy',
    atomIds: ['atom-idealism', 'atom-jusnaturalism'],
    summary:
      'A metaphysical jurisprudence anchoring higher moral law directly in an intelligible cosmic order primary over raw matter.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Governance',
        name: 'Logos Constitutionalism',
        summary:
          'A legal-first principle invalidating arbitrary statutes whenever they contradict eternal intelligible order.',
      },
    ],
  },
  {
    id: 'val-penal-abolitionism',
    name: 'Penal Abolitionism',
    chapter: 'Governance',
    atomIds: ['atom-restorative-penologism', 'atom-pacifism'],
    summary:
      'A comprehensive harm-refusal synthesis rejecting both state punishment inside borders and organized military force abroad.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Ethics',
        name: 'Transformative Pacifism',
        summary:
          'A holistic nonviolence stance substituting restorative community repair for both prisons and war.',
      },
    ],
  },
  {
    id: 'val-social-democratism',
    name: 'Social Democratism',
    chapter: 'Economy',
    atomIds: ['atom-dirigism', 'atom-distributive-egalitarianism'],
    summary:
      'A welfare-market synthesis retaining flexible price signals while steering investment and lifting the worst off decisively.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Governance',
        name: 'Welfare Constitutionalism',
        summary:
          'A democratic-steering commitment balancing responsive market commerce with public investment and universal social security.',
      },
    ],
  },
  {
    id: 'val-liberal-constitutionalism',
    name: 'Liberal Constitutionalism',
    chapter: 'Governance',
    atomIds: ['atom-constitutionalism', 'atom-individualism'],
    summary:
      'A classic liberty doctrine shielding autonomous individual agency through divided powers and strict constitutional restraint.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Society',
        name: 'Charter Individualism',
        summary:
          'A personal-liberty framework defending individual paths against factional interference via entrenched public law.',
      },
    ],
  },
  {
    id: 'val-classical-liberalism',
    name: 'Classical Liberalism',
    chapter: 'Economy',
    atomIds: ['atom-constitutionalism', 'atom-propertarianism', 'atom-free-market-catallactism'],
    summary:
      'A market-constitutional synthesis pairing limited checked government with secure private title and free price discovery.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Governance',
        name: 'Limited Market Constitutionalism',
        summary:
          'A rule-of-law architecture confining sovereign legislation to safeguarding contracts, property, and competitive commerce.',
      },
    ],
  },
  {
    id: 'val-council-communalism',
    name: 'Council Communalism',
    chapter: 'Governance',
    atomIds: ['atom-direct-democratism', 'atom-communalism'],
    summary:
      'An assembly-economy synthesis vesting collective ownership directly in citizen and workplace councils without representative distance.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Economy',
        name: 'Council Socialism',
        summary:
          'A producer-democratic order managing socialized capital through recallable delegate councils rather than state ministries.',
      },
    ],
  },
  {
    id: 'val-individualist-anarchism',
    name: 'Individualist Anarchism',
    chapter: 'Society',
    atomIds: ['atom-voluntarism', 'atom-individualism'],
    summary:
      'An anti-collectivist autonomy pairing stateless consent with radical rejection of unchosen group obligations.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Governance',
        name: 'Egoist Voluntarism',
        summary:
          'A radical-exit stance recognizing voluntary pacts of autonomous individuals as the sole legitimate public form.',
      },
    ],
  },
  {
    id: 'val-participatory-egalitarianism',
    name: 'Participatory Egalitarianism',
    chapter: 'Society',
    atomIds: ['atom-direct-democratism', 'atom-horizontalism'],
    summary:
      'A democratic flatness fusing direct citizen decision-making with complete abolition of enduring status ranks.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Governance',
        name: 'Horizontal Democratism',
        summary:
          'An anti-oligarchic polity pairing sortition and direct ballots with strict rotation free of elite prestige.',
      },
    ],
  },
  {
    id: 'val-aristocratic-traditionalism',
    name: 'Aristocratic Traditionalism',
    chapter: 'Society',
    atomIds: ['atom-hierarchism', 'atom-traditionalism'],
    summary:
      'A conservative order thesis uniting defined social ranks with unbroken fidelity to inherited ancestral institutions.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Ethics',
        name: 'Patrimonial Honorism',
        summary:
          'A hierarchical ethos grounding enduring duty and noble restraint in ancestral lineage.',
      },
    ],
  },
  {
    id: 'val-cosmopolitan-egalitarianism',
    name: 'Cosmopolitan Egalitarianism',
    chapter: 'Society',
    atomIds: ['atom-cosmopolitanism', 'atom-distributive-egalitarianism'],
    summary:
      'A global-justice doctrine rejecting birthplace privilege by demanding borderless solidarity and material equality.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Economy',
        name: 'Planetary Egalitarianism',
        summary:
          'A transnational distribution rule directing shared abundance across borders to lift the global worst off.',
      },
    ],
  },
  {
    id: 'val-martial-absolutism',
    name: 'Martial Absolutism',
    chapter: 'Governance',
    atomIds: ['atom-unitarism', 'atom-martialism'],
    summary:
      'A realist command synthesis pairing indivisible central sovereignty with permanent military strength and readiness.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Ethics',
        name: 'Sovereign Martialism',
        summary:
          'A raison-detat posture tying civic survival and security tightly to decisive unified force.',
      },
    ],
  },
  {
    id: 'val-promethean-transhumanism',
    name: 'Promethean Transhumanism',
    chapter: 'Philosophy',
    atomIds: ['atom-anthropocentrism', 'atom-transhumanism'],
    summary:
      'An expansionist techno-humanism uniting deliberate mastery of raw nature with radical biological and cognitive augmentation.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Society',
        name: 'Accelerationist Futurism',
        summary:
          'A high-energy civilizational thrust prioritizing boundless frontier development over static ecological preservation.',
      },
    ],
  },
  {
    id: 'val-restorative-ecologism',
    name: 'Restorative Ecologism',
    chapter: 'Philosophy',
    atomIds: ['atom-ecocentrism', 'atom-restorative-penologism'],
    summary:
      'A relational healing synthesis joining intrinsic care for living habitats with non-punitive community reconciliation.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Governance',
        name: 'Ecological Restorationism',
        summary:
          'A reparative justice paradigm extending restorative non-harm across both human neighborhoods and damaged ecosystems.',
      },
    ],
  },
  {
    id: 'val-technocratic-meritocratism',
    name: 'Technocratic Meritocratism',
    chapter: 'Governance',
    atomIds: ['atom-technocratism', 'atom-meritocratism'],
    summary:
      'An administrative excellence doctrine opening skilled leadership ladders widely while insulating vetted experts from short-term populism.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Society',
        name: 'Epistocratic Meritocratism',
        summary:
          'A competence-based status architecture rewarding verified public service and domain mastery.',
      },
    ],
  },
  {
    id: 'val-hayekian-catallactism',
    name: 'Hayekian Catallactism',
    chapter: 'Economy',
    atomIds: ['atom-free-market-catallactism', 'atom-fallibilism'],
    summary:
      'An epistemic defense of markets grounding price competition directly in human fallibility and dispersed local knowledge.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Philosophy',
        name: 'Epistemic Catallactism',
        summary:
          'A skeptical epistemology treating decentralized exchange as society’s indispensable error-correcting discovery engine.',
      },
    ],
  },
  {
    id: 'val-extropian-futurism',
    name: 'Extropian Futurism',
    chapter: 'Philosophy',
    atomIds: ['atom-transhumanism', 'atom-propertarianism'],
    summary:
      'A dynamic-liberty synthesis harnessing private capital, market experimentation, and enhancement science to transcend biological limits.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Economy',
        name: 'Transhuman Catallactism',
        summary:
          'An innovation-market doctrine treating private property and venture competition as prime engines of longevity and post-scarcity.',
      },
    ],
  },
  {
    id: 'val-deontological-proprietism',
    name: 'Deontological Proprietism',
    chapter: 'Ethics',
    atomIds: ['atom-deontologism', 'atom-propertarianism'],
    summary:
      'A side-constraint morality treating individual property and non-interference as inviolable boundaries forbidding social confiscation.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Economy',
        name: 'Inviolable Proprietism',
        summary:
          'A rights-centered ownership stance rejecting patterned redistribution even when aggregate utility promises look attractive.',
      },
    ],
  },
  {
    id: 'val-kantian-retributivism',
    name: 'Kantian Retributivism',
    chapter: 'Ethics',
    atomIds: ['atom-deontologism', 'atom-retributive-penologism'],
    summary:
      'A rational-agency justice rule demanding proportionate punishment to honor moral responsibility rather than treating offenders as warnings.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Governance',
        name: 'Desert Constitutionalism',
        summary:
          'A penal principle tying state sanctions strictly to culpable guilt rather than speculative utilitarian deterrence.',
      },
    ],
  },
  {
    id: 'val-utilitarian-welfarism',
    name: 'Utilitarian Welfarism',
    chapter: 'Ethics',
    atomIds: ['atom-consequentialism', 'atom-universal-welfarism'],
    summary:
      'A welfare-maximizing ethic deploying universal public baselines deliberately to yield the greatest measurable reduction of hardship.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Economy',
        name: 'Outcome Welfarism',
        summary:
          'An outcome-driven distribution model investing in universal health and security for maximum human well-being.',
      },
    ],
  },
  {
    id: 'val-bioconservative-traditionalism',
    name: 'Bioconservative Traditionalism',
    chapter: 'Philosophy',
    atomIds: ['atom-bioconservatism', 'atom-traditionalism'],
    summary:
      'A creaturely continuity thesis preserving evolved human nature and ancestral custom simultaneously against radical redesign.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Society',
        name: 'Natural-Lineage Conservatism',
        summary:
          'A protective cultural stance treating inherited biology and unbroken social traditions as sacred common boundaries.',
      },
    ],
  },
  {
    id: 'val-pluralist-internationalism',
    name: 'Pluralist Internationalism',
    chapter: 'Society',
    atomIds: ['atom-civic-internationalism', 'atom-civic-pluralism'],
    summary:
      'A cooperative world order preserving diverse local traditions within orderly porous borders and shared civic safeguards.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Ethics',
        name: 'Interregional Pluralism',
        summary:
          'A cross-cultural tolerance stance supporting voluntary cross-border exchange alongside basic shared protections.',
      },
    ],
  },
  {
    id: 'val-humanist-egalitarianism',
    name: 'Humanist Egalitarianism',
    chapter: 'Ethics',
    atomIds: ['atom-ethical-universalism', 'atom-distributive-egalitarianism'],
    summary:
      'A dignitarian synthesis linking universal rational human rights directly with active leveling of material hardship.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Economy',
        name: 'Universal Dignitarianism',
        summary:
          'An economic equality commitment ensuring universal human rights stand on real material baselines everywhere.',
      },
    ],
  },
  {
    id: 'val-open-science-commonism',
    name: 'Open Science Commonism',
    chapter: 'Philosophy',
    atomIds: ['atom-open-access-commonism', 'atom-cosmopolitanism'],
    summary:
      'A planetary knowledge commons uniting zero-patent open discovery with borderless human solidarity.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Economy',
        name: 'Global Commonism',
        summary:
          'An anti-monopoly global knowledge framework releasing research and culture worldwide without territorial fences.',
      },
    ],
  },
  {
    id: 'val-fallibilist-constitutionalism',
    name: 'Fallibilist Constitutionalism',
    chapter: 'Philosophy',
    atomIds: ['atom-fallibilism', 'atom-constitutionalism'],
    summary:
      'An open-society thesis pairing error-correcting epistemology with divided institutions permitting bloodless reform.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Governance',
        name: 'Open-Society Constitutionalism',
        summary:
          'A constitutional safeguard built on institutional humility, checks on certainty, and peaceful removal of failing rulers.',
      },
    ],
  },
  {
    id: 'val-stoic-deontologism',
    name: 'Stoic Deontologism',
    chapter: 'Ethics',
    atomIds: ['atom-deontologism', 'atom-ethical-universalism'],
    summary:
      'A rational cosmopolitan ethics recognizing every human being equally as a duty-bearer under uniform moral law.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Philosophy',
        name: 'Universal Dutyism',
        summary:
          'A universal-reason commitment subordinating local tribe and utility alike to impartial human duty.',
      },
    ],
  },
  {
    id: 'val-constructivist-pluralism',
    name: 'Constructivist Pluralism',
    chapter: 'Ethics',
    atomIds: ['atom-moral-constructivism', 'atom-cultural-particularism'],
    summary:
      'A culturalist metaethics grounding local norms in lived community conventions while rejecting external moral imperialism.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Society',
        name: 'Conventional Particularism',
        summary:
          'A localist sociology defending distinct community self-rule rooted in shared inherited practices.',
      },
    ],
  },
  {
    id: 'val-relational-communalism',
    name: 'Relational Communalism',
    chapter: 'Society',
    atomIds: ['atom-relationalism', 'atom-social-proprietism'],
    summary:
      'A personalist social economy uniting dialogical human bonds with property accountability to the common good.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Economy',
        name: 'Personalist Distributism',
        summary:
          'An ownership ethic balancing family enterprise with concrete duties toward neighboring households and workers.',
      },
    ],
  },
  {
    id: 'val-principled-pacifism',
    name: 'Principled Pacifism',
    chapter: 'Ethics',
    atomIds: ['atom-moral-realism', 'atom-pacifism'],
    summary:
      'A nonviolent moral absolutism grounding unconditional refusal of warfare in objective moral truth.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Philosophy',
        name: 'Principled Ahimsaism',
        summary:
          'A metaphysical peace stance treating non-harm toward living beings as an objective truth independent of convenience.',
      },
    ],
  },
  {
    id: 'val-eco-pacifism',
    name: 'Eco-Pacifism',
    chapter: 'Ethics',
    atomIds: ['atom-ecocentrism', 'atom-pacifism'],
    summary:
      'An anti-violence ecology refusing both industrial domination of living nature and militarized human warfare.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Philosophy',
        name: 'Ahimsa Biocentrism',
        summary:
          'A non-harm cosmology extending compassionate restraint across human conflicts and wild ecosystems alike.',
      },
    ],
  },
  {
    id: 'val-anarcho-syndicalism',
    name: 'Anarcho-Syndicalism',
    chapter: 'Governance',
    atomIds: ['atom-voluntarism', 'atom-direct-democratism', 'atom-communalism'],
    summary:
      'A worker-federated synthesis uniting revocable non-state assemblies with direct democratic control of shared productive wealth.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Economy',
        name: 'Syndicalist Cooperativism',
        summary:
          'A self-managed producer model placing workplaces under recallable worker assemblies without bosses or central ministries.',
      },
    ],
  },
  {
    id: 'val-ecological-welfarism',
    name: 'Ecological Welfarism',
    chapter: 'Economy',
    atomIds: ['atom-universal-welfarism', 'atom-ecocentrism'],
    summary:
      'A green-security synthesis guaranteeing universal health, housing, and care while binding throughput within planetary ceilings.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Philosophy',
        name: 'Sufficiency Ecologism',
        summary:
          'A caring biosphere ethic proving secure human dignity requires solidarity rather than endless extraction.',
      },
    ],
  },
  {
    id: 'val-egalitarian-transhumanism',
    name: 'Egalitarian Transhumanism',
    chapter: 'Philosophy',
    atomIds: ['atom-transhumanism', 'atom-distributive-egalitarianism'],
    summary:
      'A civic futurism demanding universal equitable access to safe biological and cognitive enhancements rather than genetic caste.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Economy',
        name: 'Civic Enhancement Egalitarianism',
        summary:
          'A public-health justice stance ensuring radical biomedical advances narrow rather than widen social inequality.',
      },
    ],
  },
  {
    id: 'val-communal-distributism',
    name: 'Communal Distributism',
    chapter: 'Society',
    atomIds: ['atom-organic-holism', 'atom-territorial-localism', 'atom-social-proprietism'],
    summary:
      'A family-guild localism uniting rooted community belonging and bounded civic borders with broadly dispersed duty-bound ownership.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Economy',
        name: 'Guild Stewardshipism',
        summary:
          'An anti-monopoly craft order keeping workshops, fields, and tools widely anchored inside stable neighborhoods.',
      },
    ],
  },
  {
    id: 'val-liberal-cosmopolitanism',
    name: 'Liberal Cosmopolitanism',
    chapter: 'Society',
    atomIds: ['atom-individualism', 'atom-cosmopolitanism', 'atom-open-border-mobilityism'],
    summary:
      'A borderless personal-liberty ethic uniting individual moral primacy with open global migration and shared world standing.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Ethics',
        name: 'Hospitality Individualism',
        summary:
          'A freedom-of-movement principle holding voluntary association valid regardless of birth passports or state lines.',
      },
    ],
  },
  {
    id: 'val-degrowth-anarchism',
    name: 'Degrowth Anarchism',
    chapter: 'Philosophy',
    atomIds: ['atom-voluntarism', 'atom-degrowthism', 'atom-ecocentrism'],
    summary:
      'A wild-autonomy synthesis uniting stateless consent with intentional material downscaling and reverence for intact ecosystems.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Governance',
        name: 'Biocentric Anarchism',
        summary:
          'A decentralized non-domination stance dismantling industrial monopolies to live within wild local limits.',
      },
    ],
  },
  {
    id: 'val-ordoliberalism',
    name: 'Ordoliberalism',
    chapter: 'Economy',
    atomIds: ['atom-constitutionalism', 'atom-free-market-catallactism', 'atom-sufficientarianism'],
    summary:
      'A rules-bounded market order preserving free price competition inside strong antitrust law and a secure social baseline.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Governance',
        name: 'Rule-Framed Catallactism',
        summary:
          'A constitutional economy forbidding private monopolies while keeping public allocation light and transparent.',
      },
    ],
  },
  {
    id: 'val-civic-georgist-dividendism',
    name: 'Civic-Georgist Dividendism',
    chapter: 'Economy',
    atomIds: ['atom-georgism', 'atom-universal-welfarism'],
    summary:
      'A public-dividend framework funding universal health, schooling, and baselines directly from common natural land and resource rents.',
    contexts: [
      {category: 'Economy'},
      {
        category: 'Society',
        name: 'Commonwealth Egalitarianism',
        summary:
          'A shared-inheritance polity guaranteeing every resident security from collective natural wealth rather than punitive wage taxes.',
      },
    ],
  },
  {
    id: 'val-relational-personalism',
    name: 'Relational Personalism',
    chapter: 'Ethics',
    atomIds: ['atom-relationalism', 'atom-deontologism'],
    summary:
      'A dignitarian social ethic uniting irreducible personal inviolability with concrete communal solidarity.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Society',
        name: 'Subsidiary Personalism',
        summary:
          'A community-first humanism protecting families and local guilds from both atomized markets and central bureaucracies.',
      },
    ],
  },
  {
    id: 'val-decolonial-pluralism',
    name: 'Decolonial Pluralism',
    chapter: 'Ethics',
    atomIds: ['atom-cultural-particularism', 'atom-horizontalism'],
    summary:
      'An anti-imperial diversity stance defending autonomous local lifeways alongside egalitarian dismantling of hierarchy.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Society',
        name: 'Pluriversal Horizontalism',
        summary:
          'A grassroots coexistence ideal empowering diverse communities horizontally without enforcing one single cultural script.',
      },
    ],
  },
  {
    id: 'val-scientific-socialism',
    name: 'Scientific Socialism',
    chapter: 'Philosophy',
    atomIds: ['atom-physicalism', 'atom-planned-allocativism'],
    summary:
      'A materialist engineering paradigm replacing chaotic market pricing with empirically calibrated social planning.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Economy',
        name: 'Materialist Socialism',
        summary:
          'A scientific-allocation system grounding collective provision in physical resource accounting rather than speculative capital.',
      },
    ],
  },
  {
    id: 'val-deliberative-republicanism',
    name: 'Deliberative Republicanism',
    chapter: 'Governance',
    atomIds: ['atom-constitutionalism', 'atom-deterrence-realism', 'atom-reformism'],
    summary:
      'A balanced commonwealth doctrine preserving divided constitutional liberty through prudent reform and sober civic defense.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Society',
        name: 'Prudential Constitutionalism',
        summary:
          'A stabilizing civic heritage guarding shared institutions carefully against both sudden rupture and tyranny.',
      },
    ],
  },
  {
    id: 'val-exit-first-individualism',
    name: 'Exit-First Individualism',
    chapter: 'Society',
    atomIds: ['atom-voluntarism', 'atom-secessionism', 'atom-individualism'],
    summary:
      'A personal-exit doctrine pairing stateless consent with universal freedom to opt out into voluntary jurisdictions.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Governance',
        name: 'Panarchic Voluntarism',
        summary:
          'A non-territorial governance model letting autonomous persons choose competing civic charters without moving home.',
      },
    ],
  },
  {
    id: 'val-bayesian-consequentialism',
    name: 'Bayesian Consequentialism',
    chapter: 'Ethics',
    atomIds: ['atom-consequentialism', 'atom-fallibilism'],
    summary:
      'An evidence-first welfare ethics testing competing rules continuously against observable outcomes rather than rigid dogma.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Philosophy',
        name: 'Fallibilist Utilitarianism',
        summary:
          'A self-correcting inquiry framework refining moral and public policies through measurable suffering reduction.',
      },
    ],
  },
  {
    id: 'val-ecomodernism',
    name: 'Ecomodernism',
    chapter: 'Philosophy',
    atomIds: ['atom-ecological-stewardshipism', 'atom-futurism'],
    summary:
      'An innovation-conservation synthesis leveraging advanced clean energy and high-yield technology to spare wild habitats.',
    contexts: [
      {category: 'Philosophy'},
      {
        category: 'Economy',
        name: 'Ecomodernist Growthism',
        summary:
          'A growth-decoupling strategy scaling dense low-footprint industry alongside expanding rewilded nature.',
      },
    ],
  },
  {
    id: 'val-tolstoyan-anarcho-pacifism',
    name: 'Tolstoyan Anarcho-Pacifism',
    chapter: 'Ethics',
    atomIds: ['atom-voluntarism', 'atom-pacifism', 'atom-moral-realism'],
    summary:
      'A radical conscience doctrine refusing coercive state courts, property monopolies, and warfare in fidelity to objective moral love.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Governance',
        name: 'Conscientious Anarchism',
        summary:
          'A higher-law non-resistance stance declining state compulsion outright whenever statutes rely on violence.',
      },
    ],
  },
  {
    id: 'val-communal-martialism',
    name: 'Communal Martialism',
    chapter: 'Ethics',
    atomIds: ['atom-martialism', 'atom-communalism'],
    summary:
      'An austere civic-service ethos subordinating private luxury to shared common wealth and disciplined collective defense.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Governance',
        name: 'Spartan Republicanism',
        summary:
          'A citizen-soldier order pairing collective property discipline with permanent martial readiness.',
      },
    ],
  },
  {
    id: 'val-longtermist-federalism',
    name: 'Longtermist Federalism',
    chapter: 'Society',
    atomIds: ['atom-global-federalism', 'atom-futurism', 'atom-consequentialism'],
    summary:
      'A planetary risk-stewardship framework uniting binding global coordination with deep-future consequentialist responsibility.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Ethics',
        name: 'Global Longtermism',
        summary:
          'A future-horizon ethics giving urgent weight to existential survival and uncounted lives across coming centuries.',
      },
    ],
  },
  {
    id: 'val-paleo-libertarianism',
    name: 'Paleo-Libertarianism',
    chapter: 'Society',
    atomIds: ['atom-propertarianism', 'atom-territorial-localism', 'atom-traditionalism'],
    summary:
      'A right-libertarian localism fusing strict private property titles with protective borders and culturally traditional communities.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Economy',
        name: 'Paleo-Proprietism',
        summary:
          'An anti-statist market order anchored inside culturally homogeneous voluntary covenants and local custom.',
      },
    ],
  },
  {
    id: 'val-green-constitutionalism',
    name: 'Green Constitutionalism',
    chapter: 'Governance',
    atomIds: ['atom-constitutionalism', 'atom-ecocentrism'],
    summary:
      'A planetary constitutional doctrine binding divided public power strictly to non-negotiable ecological boundaries.',
    contexts: [
      {category: 'Governance'},
      {
        category: 'Philosophy',
        name: 'Earth-Charter Constitutionalism',
        summary:
          'A legal biosphere safeguard granting watersheds and ecosystems standing protection above ordinary legislative majorities.',
      },
    ],
  },
  {
    id: 'val-cosmopolitan-pacifism',
    name: 'Cosmopolitan Pacifism',
    chapter: 'Ethics',
    atomIds: ['atom-pacifism', 'atom-cosmopolitanism'],
    summary:
      'A borderless peace synthesis tying total refusal of warfare directly to universal planetary human fellowship.',
    contexts: [
      {category: 'Ethics'},
      {
        category: 'Society',
        name: 'Hospitality Pacifism',
        summary:
          'A global solidarity ethos dismantling militarized borders into unarmed cooperative neighborhoods.',
      },
    ],
  },
  {
    id: 'val-integral-holism',
    name: 'Integral Holism',
    chapter: 'Society',
    atomIds: ['atom-unitarism', 'atom-organic-holism', 'atom-cultural-particularism'],
    summary:
      'An organic state-nation synthesis subordinating factional politics to unified national continuity and cultural particularity.',
    contexts: [
      {category: 'Society'},
      {
        category: 'Governance',
        name: 'Organic Sovereignism',
        summary:
          'A unitary national order grounding indivisible state command in inherited language, culture, and solidarity.',
      },
    ],
  },
];

const CORE_VALUE_RULES: readonly ValueRule[] = VALUE_SPECS.map(buildValueRule);

export const VALUE_RULES: readonly ValueRule[] = [
  ...CORE_VALUE_RULES,
  ...buildNbvValues(new Set(CORE_VALUE_RULES.map((rule) => rule.id)), ATOM_MAP),
];

export const VALUE_RULE_MAP: Readonly<Record<string, ValueRule>> = VALUE_RULES.reduce(
  (acc, rule) => {
    acc[rule.id] = rule;
    return acc;
  },
  {} as Record<string, ValueRule>,
);

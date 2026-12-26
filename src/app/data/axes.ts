import {AxisChapter, AxisDef, AxisId} from './models';

export const AXIS_CHAPTERS: readonly AxisChapter[] = [
  'Governance',
  'Economy',
  'Society',
  'Ethics',
  'Philosophy',
] as const;

export const AXES: readonly AxisDef[] = [
  {
    id: 'sovereignty',
    index: '01',
    chapter: 'Governance',
    discipline: 'Political Theory',
    name: 'Sovereignty',
    poleA: {
      term: 'Anarchism',
      summary: 'Rejects any centralized monopoly over supreme coercive authority.',
    },
    poleB: {
      term: 'Absolutism',
      summary: 'Concentrates indivisible, final sovereign jurisdiction in one center.',
    },
    scopeNote: 'Addresses where ultimate binding authority resides, separate from who operates it.',
  },
  {
    id: 'polity',
    index: '02',
    chapter: 'Governance',
    discipline: 'Constitutional Theory',
    name: 'Polity',
    poleA: {
      term: 'Democratism',
      summary: 'Vests collective decision-making equally across the whole citizenry.',
    },
    poleB: {
      term: 'Autocratism',
      summary: 'Vests final decision-making in a singular, insulated executive office.',
    },
    scopeNote: 'Addresses the size and openness of the decision-making body.',
  },
  {
    id: 'jurisprudence',
    index: '03',
    chapter: 'Governance',
    discipline: 'Legal Theory',
    name: 'Jurisprudence',
    poleA: {
      term: 'Naturalism',
      summary: 'Treats unwritten moral, rational, or customary order as prior to statute.',
    },
    poleB: {
      term: 'Positivism',
      summary: 'Defines valid law strictly by formal enactment through recognized procedure.',
    },
    scopeNote: 'Addresses what gives a legal rule its validity and authority.',
  },
  {
    id: 'penology',
    index: '04',
    chapter: 'Governance',
    discipline: 'Criminal Justice',
    name: 'Penology',
    poleA: {
      term: 'Abolitionism',
      summary: 'Seeks to eliminate coercive detention and punitive sanctions in favor of repair.',
    },
    poleB: {
      term: 'Retributivism',
      summary: 'Holds proportional punishment to be a strict categorical response to wrongdoing.',
    },
    scopeNote: 'Addresses how a community defines and responds to grave violations.',
  },
  {
    id: 'property',
    index: '05',
    chapter: 'Economy',
    discipline: 'Property Law',
    name: 'Property',
    poleA: {
      term: 'Collectivism',
      summary: 'Places productive assets and land under shared, non-exclusive title.',
    },
    poleB: {
      term: 'Propertarianism',
      summary: 'Treats exclusive, unconditional private ownership as the foundational claim.',
    },
    scopeNote: 'Addresses who may legitimately hold and exclude others from assets.',
  },
  {
    id: 'allocation',
    index: '06',
    chapter: 'Economy',
    discipline: 'Macroeconomics',
    name: 'Allocation',
    poleA: {
      term: 'Dirigism',
      summary: 'Directs production and resource flows through deliberate central planning.',
    },
    poleB: {
      term: 'Marketism',
      summary: 'Coordinates production and scarcity through decentralized price exchange.',
    },
    scopeNote: 'Addresses the coordination mechanism for resources, distinct from ownership.',
  },
  {
    id: 'distribution',
    index: '07',
    chapter: 'Economy',
    discipline: 'Welfare Economics',
    name: 'Distribution',
    poleA: {
      term: 'Egalitarianism',
      summary: 'Treats broad material parity as the baseline standard of economic sharing.',
    },
    poleB: {
      term: 'Inegalitarianism',
      summary: 'Accepts steep, unredressed divergence in material outcomes as legitimate.',
    },
    scopeNote: 'Addresses how final material shares should relate across participants.',
  },
  {
    id: 'labor',
    index: '08',
    chapter: 'Economy',
    discipline: 'Political Economy',
    name: 'Labor',
    poleA: {
      term: 'Ludism',
      summary: 'Treats non-labor, play, and minimal toil as the higher aim of civilization.',
    },
    poleB: {
      term: 'Productivism',
      summary: 'Treats continuous productive output and disciplined work as primary virtue.',
    },
    scopeNote: 'Addresses the meaning and priority of human labor versus leisure.',
  },
  {
    id: 'stratification',
    index: '09',
    chapter: 'Society',
    discipline: 'Sociology',
    name: 'Stratification',
    poleA: {
      term: 'Horizontalism',
      summary: 'Dismantles fixed institutional ranks and enduring status hierarchies.',
    },
    poleB: {
      term: 'Casteism',
      summary: 'Preserves sharply differentiated, durable social ranks across generations.',
    },
    scopeNote: 'Addresses the permanence and legitimacy of status ranking.',
  },
  {
    id: 'collectivity',
    index: '10',
    chapter: 'Society',
    discipline: 'Social Ontology',
    name: 'Collectivity',
    poleA: {
      term: 'Individualism',
      summary: 'Treats the discrete person as the primary unit of agency and moral weight.',
    },
    poleB: {
      term: 'Holism',
      summary: 'Treats the organic group or society as ontologically prior to its parts.',
    },
    scopeNote: 'Addresses whether persons or collectives form the basic social unit.',
  },
  {
    id: 'territoriality',
    index: '11',
    chapter: 'Society',
    discipline: 'International Relations',
    name: 'Territoriality',
    poleA: {
      term: 'Autarkism',
      summary: 'Favors bounded, self-contained polities insulated from external integration.',
    },
    poleB: {
      term: 'Cosmopolitanism',
      summary: 'Envisions porous borders and unified global civic obligation.',
    },
    scopeNote: 'Addresses the proper scale and permeability of political boundaries.',
  },
  {
    id: 'temporality',
    index: '12',
    chapter: 'Society',
    discipline: 'Historiography',
    name: 'Temporality',
    poleA: {
      term: 'Traditionalism',
      summary: 'Anchors institutional legitimacy in continuity with inherited precedent.',
    },
    poleB: {
      term: 'Futurism',
      summary: 'Anchors institutional legitimacy in deliberate renewal toward what comes next.',
    },
    scopeNote: 'Addresses whether authority leans toward inherited past or emerging future.',
  },
  {
    id: 'acculturation',
    index: '13',
    chapter: 'Ethics',
    discipline: 'Anthropology',
    name: 'Acculturation',
    poleA: {
      term: 'Particularism',
      summary: 'Protects distinct, locally rooted cultural norms from cross-cultural flattening.',
    },
    poleB: {
      term: 'Universalism',
      summary: 'Applies a shared normative standard consistently across every culture.',
    },
    scopeNote: 'Addresses whether norms should remain context-specific or universal.',
  },
  {
    id: 'coercion',
    index: '14',
    chapter: 'Ethics',
    discipline: 'Strategic Studies',
    name: 'Coercion',
    poleA: {
      term: 'Pacifism',
      summary: 'Rejects organized physical force as a legitimate instrument of conflict.',
    },
    poleB: {
      term: 'Militarism',
      summary: 'Treats disciplined armed strength as essential to order and deterrence.',
    },
    scopeNote: 'Addresses the legitimacy of organized force in internal or external conflict.',
  },
  {
    id: 'normativity',
    index: '15',
    chapter: 'Ethics',
    discipline: 'Meta-Ethics',
    name: 'Normativity',
    poleA: {
      term: 'Antirealism',
      summary: 'Holds that moral claims reflect attitudes or conventions, not objective facts.',
    },
    poleB: {
      term: 'Realism',
      summary: 'Holds that moral truths exist independently of human agreement or feeling.',
    },
    scopeNote: 'Addresses the ontological status of moral claims themselves.',
  },
  {
    id: 'axiology',
    index: '16',
    chapter: 'Ethics',
    discipline: 'Normative Ethics',
    name: 'Axiology',
    poleA: {
      term: 'Consequentialism',
      summary: 'Evaluates actions strictly by the net states of affairs they bring about.',
    },
    poleB: {
      term: 'Deontologism',
      summary: 'Evaluates actions strictly by intrinsic duty or rule, regardless of outcome.',
    },
    scopeNote: 'Addresses which criterion decides right conduct.',
  },
  {
    id: 'epistemology',
    index: '17',
    chapter: 'Philosophy',
    discipline: 'Theory of Knowledge',
    name: 'Epistemology',
    poleA: {
      term: 'Skepticism',
      summary: 'Maintains provisional doubt and treats certainty as permanently out of reach.',
    },
    poleB: {
      term: 'Foundationalism',
      summary: 'Rests knowledge on secure, self-evident or axiomatic first principles.',
    },
    scopeNote: 'Addresses whether inquiry rests on firm bedrock or perpetual revision.',
  },
  {
    id: 'metaphysics',
    index: '18',
    chapter: 'Philosophy',
    discipline: 'First Philosophy',
    name: 'Metaphysics',
    poleA: {
      term: 'Physicalism',
      summary: 'Holds that physical matter, energy, and fields exhaust what fundamentally exists.',
    },
    poleB: {
      term: 'Idealism',
      summary: 'Holds that consciousness, meaning, or mental form is fundamental to reality.',
    },
    scopeNote: 'Addresses the ultimate substrate of existence.',
  },
  {
    id: 'biosphere',
    index: '19',
    chapter: 'Philosophy',
    discipline: 'Environmental Ethics',
    name: 'Biosphere',
    poleA: {
      term: 'Ecocentrism',
      summary: 'Grants intrinsic standing to whole ecosystems independent of human use.',
    },
    poleB: {
      term: 'Anthropocentrism',
      summary: 'Places human flourishing and agency at the center of ecological judgment.',
    },
    scopeNote: 'Addresses the boundary of moral standing across living systems.',
  },
  {
    id: 'embodiment',
    index: '20',
    chapter: 'Philosophy',
    discipline: 'Bioethics',
    name: 'Embodiment',
    poleA: {
      term: 'Bioconservatism',
      summary: 'Preserves evolved human biological limits as a normative boundary.',
    },
    poleB: {
      term: 'Transhumanism',
      summary: 'Embraces technological redesign to transcend inherited biological limits.',
    },
    scopeNote: 'Addresses whether biological human nature should be preserved or redesigned.',
  },
] as const;

export const AXIS_MAP: Readonly<Record<AxisId, AxisDef>> = AXES.reduce(
  (acc, axis) => {
    acc[axis.id] = axis;
    return acc;
  },
  {} as Record<AxisId, AxisDef>,
);

export const AXIS_ORDER: readonly AxisId[] = AXES.map((a) => a.id);

export function getAxesByChapter(chapter: AxisChapter): readonly AxisDef[] {
  return AXES.filter((a) => a.chapter === chapter);
}

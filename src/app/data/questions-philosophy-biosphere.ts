import {QuestionDef} from './models';

/**
 * Philosophy & Biosphere Chapter — 24 questions (Axes 17–20, 6 each).
 * Tier 1 counts: epistemology (1), metaphysics (1), biosphere (1), embodiment (1).
 */
export const QUESTIONS_PHILOSOPHY: readonly QuestionDef[] = [
  // ── 17. Epistemology (1 T1, 2 T2, 3 T3) ─────────────────────────────────
  {
    id: 'epi-1',
    axisId: 'epistemology',
    tier: 1,
    prompt: 'What is knowledge?',
    options: [
      {
        id: 'a',
        label: 'A permanently provisional conjecture; every claim remains vulnerable to future refutation.',
        axisValue: -95,
        note: 'Radical fallibilist skepticism',
      },
      {
        id: 'b',
        label: 'A coherent web of mutually supporting beliefs holding no single unshakeable brick.',
        axisValue: -40,
        note: 'Coherentist suspension',
      },
      {
        id: 'c',
        label: 'Reliable inquiry grounded in reproducible methods that narrow error over time.',
        axisValue: 25,
        note: 'Modest reliabilism',
      },
      {
        id: 'd',
        label: 'A structured edifice anchored in self-evident axioms or indisputable basic perceptions.',
        axisValue: 85,
        note: 'Classical foundationalism',
      },
      {
        id: 'e',
        label: 'Infallible grasp of immutable first principles immune to skeptical doubt.',
        axisValue: 100,
        note: 'Strong infallible bedrock',
      },
    ],
  },
  {
    id: 'epi-2',
    axisId: 'epistemology',
    tier: 2,
    prompt: 'What is doubt?',
    options: [
      {
        id: 'a',
        label: 'The honest baseline posture of inquiry; suspending judgment avoids ungrounded error.',
        axisValue: -95,
        note: 'Pyrrhonian suspension',
      },
      {
        id: 'b',
        label: 'A productive tool sharpening hypotheses until evidence tilts probability.',
        axisValue: -20,
        note: 'Methodological doubt',
      },
      {
        id: 'c',
        label: 'A temporary passage used solely to uncover bedrock certainties that cannot be doubted.',
        axisValue: 85,
        note: 'Foundational terminus',
      },
    ],
  },
  {
    id: 'epi-3',
    axisId: 'epistemology',
    tier: 2,
    prompt: 'What is certainty?',
    options: [
      {
        id: 'a',
        label: 'A psychological feeling rather than an epistemic guarantee attainable by finite minds.',
        axisValue: -95,
        note: 'Anti-certainty skepticism',
      },
      {
        id: 'b',
        label: 'Approachable only inside closed formal definitions, rarely in empirical claims.',
        axisValue: -15,
        note: 'Formal-only boundary',
      },
      {
        id: 'c',
        label: 'Genuinely attainable through first principles, direct awareness, or airtight deduction.',
        axisValue: 90,
        note: 'Attainable bedrock certainty',
      },
    ],
  },
  {
    id: 'epi-4',
    axisId: 'epistemology',
    tier: 3,
    prompt: 'What is evidence?',
    options: [
      {
        id: 'a',
        label: 'Always theory-laden and underdetermined; the same observations fit rival stories.',
        axisValue: -85,
        note: 'Underdetermination thesis',
      },
      {
        id: 'b',
        label: 'Probabilistic clues incrementally updating confidence across competing models.',
        axisValue: -10,
        note: 'Bayesian gradation',
      },
      {
        id: 'c',
        label: 'Decisive foundation that directly settles basic truths beyond rational dispute.',
        axisValue: 85,
        note: 'Basic evidentiary anchor',
      },
    ],
  },
  {
    id: 'epi-5',
    axisId: 'epistemology',
    tier: 3,
    prompt: 'What is an axiom?',
    options: [
      {
        id: 'a',
        label: 'A working convention adopted provisionally until a sharper frame replaces it.',
        axisValue: -85,
        note: 'Conventionalist postulate',
      },
      {
        id: 'b',
        label: 'A practical starting point tested indirectly by the coherence of its implications.',
        axisValue: -10,
        note: 'Pragmatic postulate',
      },
      {
        id: 'c',
        label: 'A self-evident truth that anchors all subsequent reasoning without external proof.',
        axisValue: 95,
        note: 'Indubitable first principle',
      },
    ],
  },
  {
    id: 'epi-6',
    axisId: 'epistemology',
    tier: 3,
    prompt: 'What is error?',
    options: [
      {
        id: 'a',
        label: 'An unavoidable trait of all human belief systems, including our most cherished ones.',
        axisValue: -85,
        note: 'Pervasive fallibility',
      },
      {
        id: 'b',
        label: 'A correctable deviation signaled by prediction failures and peer scrutiny.',
        axisValue: 10,
        note: 'Self-correcting feedback',
      },
      {
        id: 'c',
        label: 'A preventable departure caused by drifting away from clear foundational premises.',
        axisValue: 85,
        note: 'Departure from bedrock',
      },
    ],
  },

  // ── 18. Metaphysics (1 T1, 2 T2, 3 T3) ──────────────────────────────────
  {
    id: 'met-1',
    axisId: 'metaphysics',
    tier: 1,
    prompt: 'What is consciousness?',
    options: [
      {
        id: 'a',
        label: 'Nothing beyond physical computation and electrochemical activity inside biological brains.',
        axisValue: -100,
        note: 'Reductive physicalism',
      },
      {
        id: 'b',
        label: 'A higher-level emergent pattern supervening wholly upon underlying physical matter.',
        axisValue: -55,
        note: 'Non-reductive physicalism',
      },
      {
        id: 'c',
        label: 'An irreducible partner alongside matter, neither fully reducible to the other.',
        axisValue: 15,
        note: 'Dual-aspect balance',
      },
      {
        id: 'd',
        label: 'The fundamental experiential canvas from which physical appearances themselves arise.',
        axisValue: 85,
        note: 'Analytic idealism',
      },
      {
        id: 'e',
        label: 'The sole primary reality; matter is an abstraction within cosmic mind or form.',
        axisValue: 100,
        note: 'Absolute idealism',
      },
    ],
  },
  {
    id: 'met-2',
    axisId: 'metaphysics',
    tier: 2,
    prompt: 'What is matter?',
    options: [
      {
        id: 'a',
        label: 'The self-sufficient ground floor of all existence, requiring nothing immaterial to exist.',
        axisValue: -95,
        note: 'Ontological primacy of matter',
      },
      {
        id: 'b',
        label: 'Objective structure whose intrinsic nature remains partly open to interpretation.',
        axisValue: 10,
        note: 'Epistemic structural openness',
      },
      {
        id: 'c',
        label: 'The perceptual manifestation of deeper mental, informational, or formal reality.',
        axisValue: 95,
        note: 'Matter as appearance',
      },
    ],
  },
  {
    id: 'met-3',
    axisId: 'metaphysics',
    tier: 2,
    prompt: 'What is mathematics?',
    options: [
      {
        id: 'a',
        label: 'A useful symbolic grammar invented by physical brains to compress patterns in nature.',
        axisValue: -85,
        note: 'Nominalist / physical view',
      },
      {
        id: 'b',
        label: 'A real structural grammar inseparable from how physical reality operates.',
        axisValue: 0,
        note: 'Structural realism',
      },
      {
        id: 'c',
        label: 'An eternal non-physical realm of exact forms discovered by pure thought.',
        axisValue: 95,
        note: 'Platonic ideal realm',
      },
    ],
  },
  {
    id: 'met-4',
    axisId: 'metaphysics',
    tier: 3,
    prompt: 'What is death?',
    options: [
      {
        id: 'a',
        label: 'The complete physical cessation of the pattern constituting a person’s mind.',
        axisValue: -95,
        note: 'Physical cessation',
      },
      {
        id: 'b',
        label: 'An epistemic boundary beyond which material inquiry yields no verified answer.',
        axisValue: 0,
        note: 'Agnostic boundary',
      },
      {
        id: 'c',
        label: 'A dissolution of bodily appearance rather than extinction of underlying consciousness.',
        axisValue: 90,
        note: 'Ideal continuity',
      },
    ],
  },
  {
    id: 'met-5',
    axisId: 'metaphysics',
    tier: 3,
    prompt: 'What is meaning?',
    options: [
      {
        id: 'a',
        label: 'Constructed strictly by living organisms inside an otherwise indifferent physical cosmos.',
        axisValue: -90,
        note: 'Emergent physical meaning',
      },
      {
        id: 'b',
        label: 'Realized through active alignment between human attention and durable patterns.',
        axisValue: 15,
        note: 'Participatory meaning',
      },
      {
        id: 'c',
        label: 'Built intrinsically into the intelligible, conscious order of reality itself.',
        axisValue: 95,
        note: 'Intrinsic intelligible order',
      },
    ],
  },
  {
    id: 'met-6',
    axisId: 'metaphysics',
    tier: 3,
    prompt: 'What is a thought?',
    options: [
      {
        id: 'a',
        label: 'A physical firing sequence governed fully by biochemical and thermodynamic laws.',
        axisValue: -95,
        note: 'Physical neural state',
      },
      {
        id: 'b',
        label: 'An informational pattern realizable across physical substrates.',
        axisValue: -15,
        note: 'Functional pattern',
      },
      {
        id: 'c',
        label: 'An irreducible mental act participating in a reality deeper than physics.',
        axisValue: 90,
        note: 'Irreducible mental reality',
      },
    ],
  },

  // ── 19. Biosphere (1 T1, 2 T2, 3 T3) ────────────────────────────────────
  {
    id: 'bio-1',
    axisId: 'biosphere',
    tier: 1,
    prompt: 'What is nature?',
    options: [
      {
        id: 'a',
        label: 'A self-justifying living whole possessing intrinsic standing wholly independent of human use.',
        axisValue: -100,
        note: 'Deep ecocentrism',
      },
      {
        id: 'b',
        label: 'A fragile shared community of species deserving firm limits on human expansion.',
        axisValue: -55,
        note: 'Ecological restraint',
      },
      {
        id: 'c',
        label: 'An essential life-support system managed wisely so human civilization endures.',
        axisValue: 30,
        note: 'Enlightened stewardship',
      },
      {
        id: 'd',
        label: 'Raw physical endowment awaiting intelligent human stewardship, shaping, and development.',
        axisValue: 85,
        note: 'Strong anthropocentrism',
      },
      {
        id: 'e',
        label: 'Inert substrate holding value exclusively insofar as it serves conscious human flourishing.',
        axisValue: 100,
        note: 'Absolute human primacy',
      },
    ],
  },
  {
    id: 'bio-2',
    axisId: 'biosphere',
    tier: 2,
    prompt: 'What is wilderness?',
    options: [
      {
        id: 'a',
        label: 'Sacred intact territory that human activity has a duty to leave wholly unmanaged.',
        axisValue: -95,
        note: 'Inviolate wilderness',
      },
      {
        id: 'b',
        label: 'Crucial biodiversity reserve balanced thoughtfully alongside human settlements.',
        axisValue: -20,
        note: 'Protected coexistence',
      },
      {
        id: 'c',
        label: 'Unfinished terrain rightly cultivated into habitable, productive, safer environments.',
        axisValue: 90,
        note: 'Cultivated priority',
      },
    ],
  },
  {
    id: 'bio-3',
    axisId: 'biosphere',
    tier: 2,
    prompt: 'What is extinction?',
    options: [
      {
        id: 'a',
        label: 'An irreparable moral tragedy extinguishing an irreplaceable limb of the living world.',
        axisValue: -95,
        note: 'Intrinsic species value',
      },
      {
        id: 'b',
        label: 'A serious systemic risk eroding ecological resilience that humans rely upon.',
        axisValue: 15,
        note: 'Functional risk framing',
      },
      {
        id: 'c',
        label: 'Regrettable only where it measurably impairs human welfare or scientific curiosity.',
        axisValue: 85,
        note: 'Instrumental framing',
      },
    ],
  },
  {
    id: 'bio-4',
    axisId: 'biosphere',
    tier: 3,
    prompt: 'What is an animal?',
    options: [
      {
        id: 'a',
        label: 'A fellow sovereign inhabitant of the web of life with equal intrinsic right to exist.',
        axisValue: -90,
        note: 'Biocentric parity',
      },
      {
        id: 'b',
        label: 'A sentient being meriting compassionate protection from needless suffering.',
        axisValue: -25,
        note: 'Sentience boundary',
      },
      {
        id: 'c',
        label: 'A non-rational creature clearly subordinate to human needs and purposes.',
        axisValue: 85,
        note: 'Human priority hierarchy',
      },
    ],
  },
  {
    id: 'bio-5',
    axisId: 'biosphere',
    tier: 3,
    prompt: 'What is sustainability?',
    options: [
      {
        id: 'a',
        label: 'Shrinking human footprint deliberately so ecosystems thrive without domination.',
        axisValue: -90,
        note: 'Ecocentric downscaling',
      },
      {
        id: 'b',
        label: 'Living cleanly within planetary boundaries using renewable stewardship.',
        axisValue: -15,
        note: 'Steady-state balance',
      },
      {
        id: 'c',
        label: 'Ensuring continuous abundant energy and resources for indefinitely expanding human society.',
        axisValue: 90,
        note: 'Growth-enabling abundance',
      },
    ],
  },
  {
    id: 'bio-6',
    axisId: 'biosphere',
    tier: 3,
    prompt: 'What is a forest?',
    options: [
      {
        id: 'a',
        label: 'An intricate living community whose dignity precedes any timber, carbon, or scenic value.',
        axisValue: -90,
        note: 'Forest as subject',
      },
      {
        id: 'b',
        label: 'A shared climate buffer and heritage corridor to preserve responsibly.',
        axisValue: 10,
        note: 'Multi-use reserve',
      },
      {
        id: 'c',
        label: 'A renewable stock of material inputs properly harvested to meet human housing and fuel.',
        axisValue: 85,
        note: 'Productive resource',
      },
    ],
  },

  // ── 20. Embodiment (1 T1, 2 T2, 3 T3) ───────────────────────────────────
  {
    id: 'emb-1',
    axisId: 'embodiment',
    tier: 1,
    prompt: 'What is human nature?',
    options: [
      {
        id: 'a',
        label: 'An evolved biological boundary deserving humble preservation against deliberate redesign.',
        axisValue: -95,
        note: 'Bioconservative limit',
      },
      {
        id: 'b',
        label: 'A meaningful baseline open to curing disease, yet wary of upgrading healthy traits.',
        axisValue: -45,
        note: 'Therapy over enhancement',
      },
      {
        id: 'c',
        label: 'A provisional draft that medicine and technology may thoughtfully expand by choice.',
        axisValue: 45,
        note: 'Optional augmentation',
      },
      {
        id: 'd',
        label: 'An early biological substrate meant to be surpassed through cognition and engineering.',
        axisValue: 100,
        note: 'Full transhuman transcendence',
      },
    ],
  },
  {
    id: 'emb-2',
    axisId: 'embodiment',
    tier: 2,
    prompt: 'What is aging?',
    options: [
      {
        id: 'a',
        label: 'A natural rhythm giving urgency, humility, and generational renewal to human life.',
        axisValue: -90,
        note: 'Embrace finitude',
      },
      {
        id: 'b',
        label: 'A burden worth softening through healthspan care without chasing indefinite life.',
        axisValue: -15,
        note: 'Healthy aging',
      },
      {
        id: 'c',
        label: 'A degenerative engineering failure that should be slowed, halted, and eventually cured.',
        axisValue: 95,
        note: 'Longevity engineering',
      },
    ],
  },
  {
    id: 'emb-3',
    axisId: 'embodiment',
    tier: 2,
    prompt: 'What is genetic editing?',
    options: [
      {
        id: 'a',
        label: 'A crossing of fundamental limits risking commodification of the unborn human body.',
        axisValue: -95,
        note: 'Inherited-genome boundary',
      },
      {
        id: 'b',
        label: 'Permissible strictly to eliminate severe hereditary disease before birth.',
        axisValue: -10,
        note: 'Therapeutic boundary',
      },
      {
        id: 'c',
        label: 'A liberating capacity to expand health, resilience, and cognitive potential deliberately.',
        axisValue: 95,
        note: 'Directed biological upgrade',
      },
    ],
  },
  {
    id: 'emb-4',
    axisId: 'embodiment',
    tier: 3,
    prompt: 'What is mortality?',
    options: [
      {
        id: 'a',
        label: 'The frame that makes commitment, courage, and love intelligible at all.',
        axisValue: -85,
        note: 'Meaning through finitude',
      },
      {
        id: 'b',
        label: 'A reality accepted calmly while preserving healthy years within natural limits.',
        axisValue: -10,
        note: 'Tempered acceptance',
      },
      {
        id: 'c',
        label: 'The oldest tragedy awaiting conquest through science, repair, or substrate transfer.',
        axisValue: 95,
        note: 'Post-mortal aspiration',
      },
    ],
  },
  {
    id: 'emb-5',
    axisId: 'embodiment',
    tier: 3,
    prompt: 'What is augmentation?',
    options: [
      {
        id: 'a',
        label: 'An alienation from embodied vulnerability that reshapes persons into manufactured artifacts.',
        axisValue: -90,
        note: 'Preservation of givenness',
      },
      {
        id: 'b',
        label: 'Welcome for restoring lost senses or limbs, cautious regarding non-medical upgrades.',
        axisValue: -10,
        note: 'Restorative line',
      },
      {
        id: 'c',
        label: 'The natural next step of tool-use turning intelligence toward redesigning its own vessel.',
        axisValue: 95,
        note: 'Morphological freedom',
      },
    ],
  },
  {
    id: 'emb-6',
    axisId: 'embodiment',
    tier: 3,
    prompt: 'What is a body?',
    options: [
      {
        id: 'a',
        label: 'Who we are as gifted, finite beings—not raw hardware open to arbitrary replacement.',
        axisValue: -90,
        note: 'Intrinsic embodiment',
      },
      {
        id: 'b',
        label: 'Our precious living home deserving attentive care and respectful repair.',
        axisValue: 0,
        note: 'Respectful care',
      },
      {
        id: 'c',
        label: 'The initial biological platform carrying mind—upgradeable or eventually transferable.',
        axisValue: 95,
        note: 'Substrate independence',
      },
    ],
  },
];

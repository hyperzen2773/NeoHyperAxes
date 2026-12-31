import {QuestionDef} from './models';

/**
 * Philosophy & Biosphere Chapter - 24 questions (Axes 17-20, 6 each) in 4+5 Concrete Scenario + Thesis Stance style.
 * Tier 1 counts: epistemology (1), metaphysics (1), biosphere (1), embodiment (1).
 */
export const QUESTIONS_PHILOSOPHY: readonly QuestionDef[] = [
  // ── 17. Epistemology (1 T1, 2 T2, 3 T3) ─────────────────────────────────
  {
    id: 'epi-1',
    axisId: 'epistemology',
    tier: 1,
    prompt: 'A well-tested scientific theory passes every experiment for a century. Should it count as final truth?',
    options: [
      {
        id: 'a',
        label: 'Never permanently. Every claim stays provisional and open to future refutation.',
        axisValue: -95,
        note: 'Radical fallibilist skepticism',
      },
      {
        id: 'b',
        label: 'Truth is a coherent web of supporting beliefs with no unshakeable bottom brick.',
        axisValue: -40,
        note: 'Coherentist suspension',
      },
      {
        id: 'c',
        label: 'Repeatable inquiry reliably narrows error over time without claiming perfection.',
        axisValue: 25,
        note: 'Modest reliabilism',
      },
      {
        id: 'd',
        label: 'Yes, when built logically from self-evident axioms or clear basic facts.',
        axisValue: 85,
        note: 'Classical foundationalism',
      },
      {
        id: 'e',
        label: 'Reason can grasp immutable first principles completely immune to doubt.',
        axisValue: 100,
        note: 'Strong infallible bedrock',
      },
    ],
  },
  {
    id: 'epi-2',
    axisId: 'epistemology',
    tier: 2,
    prompt: 'Two rival explanations fit every fact available today. What is the honest posture toward them?',
    options: [
      {
        id: 'a',
        label: 'Suspend final judgment; open doubt prevents locking into ungrounded error.',
        axisValue: -95,
        note: 'Pyrrhonian suspension',
      },
      {
        id: 'b',
        label: 'Use doubt as a sharp tool to test hypotheses until evidence tilts odds.',
        axisValue: -20,
        note: 'Methodological doubt',
      },
      {
        id: 'c',
        label: 'Use doubt only to strip away illusions until bedrock certainties remain.',
        axisValue: 85,
        note: 'Foundational terminus',
      },
    ],
  },
  {
    id: 'epi-3',
    axisId: 'epistemology',
    tier: 2,
    prompt: 'A philosopher claims finite human minds can never reach 100% certainty about the world. Agree?',
    options: [
      {
        id: 'a',
        label: 'Yes. Certainty is a personal feeling, never a guarantee finite minds achieve.',
        axisValue: -95,
        note: 'Anti-certainty skepticism',
      },
      {
        id: 'b',
        label: 'Strict certainty exists inside closed math definitions, rarely in world facts.',
        axisValue: -15,
        note: 'Formal-only boundary',
      },
      {
        id: 'c',
        label: 'No. Genuine certainty is reachable through direct awareness and airtight logic.',
        axisValue: 90,
        note: 'Attainable bedrock certainty',
      },
    ],
  },
  {
    id: 'epi-4',
    axisId: 'epistemology',
    tier: 3,
    prompt: 'Analysts look at the exact same experimental data yet draw opposite conclusions. Why does that happen?',
    options: [
      {
        id: 'a',
        label: 'Observations always depend on background theories and support rival stories.',
        axisValue: -85,
        note: 'Underdetermination thesis',
      },
      {
        id: 'b',
        label: 'Evidence gives probabilistic clues that gradually update competing models.',
        axisValue: -10,
        note: 'Bayesian gradation',
      },
      {
        id: 'c',
        label: 'Clear foundational evidence directly settles basic truths beyond dispute.',
        axisValue: 85,
        note: 'Basic evidentiary anchor',
      },
    ],
  },
  {
    id: 'epi-5',
    axisId: 'epistemology',
    tier: 3,
    prompt: 'Every logical proof must start from some unproved baseline assumptions. What are those starting axioms?',
    options: [
      {
        id: 'a',
        label: 'Provisional working rules we adopt only until a sharper frame beats them.',
        axisValue: -85,
        note: 'Conventionalist postulate',
      },
      {
        id: 'b',
        label: 'Practical starting points judged by how cleanly their predictions work out.',
        axisValue: -10,
        note: 'Pragmatic postulate',
      },
      {
        id: 'c',
        label: 'Self-evident truths that anchor reasoning without needing outside proof.',
        axisValue: 95,
        note: 'Indubitable first principle',
      },
    ],
  },
  {
    id: 'epi-6',
    axisId: 'epistemology',
    tier: 3,
    prompt: 'Even the smartest experts keep discovering deep flaws in past consensus. What does that say about error?',
    options: [
      {
        id: 'a',
        label: 'Every human belief system remains permanently prone to hidden error.',
        axisValue: -85,
        note: 'Pervasive fallibility',
      },
      {
        id: 'b',
        label: 'Error is a correctable signal caught by failed predictions and open critique.',
        axisValue: 10,
        note: 'Self-correcting feedback',
      },
      {
        id: 'c',
        label: 'Error comes from drifting away from clear, sound foundational premises.',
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
    prompt: 'Brain scans map every electrical signal while a person sees red. What really is consciousness?',
    options: [
      {
        id: 'a',
        label: 'Consciousness is strictly physical brain activity and neural computation.',
        axisValue: -100,
        note: 'Reductive physicalism',
      },
      {
        id: 'b',
        label: 'It is a high-level pattern emerging completely from underlying physical matter.',
        axisValue: -55,
        note: 'Non-reductive physicalism',
      },
      {
        id: 'c',
        label: 'Mind and matter are equal partners, neither reducible to the other.',
        axisValue: 15,
        note: 'Dual-aspect balance',
      },
      {
        id: 'd',
        label: 'Conscious experience is fundamental, and physical shapes arise inside it.',
        axisValue: 85,
        note: 'Analytic idealism',
      },
      {
        id: 'e',
        label: 'Mind or ideal form is the sole real ground; matter is an inner appearance.',
        axisValue: 100,
        note: 'Absolute idealism',
      },
    ],
  },
  {
    id: 'met-2',
    axisId: 'metaphysics',
    tier: 2,
    prompt: 'Physicists trace solid objects down to empty fields and equations. What is physical matter at bottom?',
    options: [
      {
        id: 'a',
        label: 'Matter is the self-sufficient ground floor of reality needing nothing mental.',
        axisValue: -95,
        note: 'Ontological primacy of matter',
      },
      {
        id: 'b',
        label: 'Matter is real objective structure whose deeper nature stays partly open.',
        axisValue: 10,
        note: 'Epistemic structural openness',
      },
      {
        id: 'c',
        label: 'Matter is how deeper mental, informational, or formal reality looks to perception.',
        axisValue: 95,
        note: 'Matter as appearance',
      },
    ],
  },
  {
    id: 'met-3',
    axisId: 'metaphysics',
    tier: 2,
    prompt: 'Humans use the number pi and prime numbers to describe galaxies. Are math truths invented or discovered?',
    options: [
      {
        id: 'a',
        label: 'Invented by physical brains as a handy symbolic shorthand for nature’s patterns.',
        axisValue: -85,
        note: 'Nominalist / physical view',
      },
      {
        id: 'b',
        label: 'Math expresses real structural patterns built right into physical reality.',
        axisValue: 0,
        note: 'Structural realism',
      },
      {
        id: 'c',
        label: 'Discovered. Numbers belong to an eternal non-physical realm of pure forms.',
        axisValue: 95,
        note: 'Platonic ideal realm',
      },
    ],
  },
  {
    id: 'met-4',
    axisId: 'metaphysics',
    tier: 3,
    prompt: 'When a biological brain shuts down permanently, what happens to the person’s conscious awareness?',
    options: [
      {
        id: 'a',
        label: 'Awareness stops completely once the physical brain pattern stops running.',
        axisValue: -95,
        note: 'Physical cessation',
      },
      {
        id: 'b',
        label: 'No physical evidence settles what, if anything, lies beyond bodily death.',
        axisValue: 0,
        note: 'Agnostic boundary',
      },
      {
        id: 'c',
        label: 'Only the bodily appearance dissolves; deeper consciousness does not vanish.',
        axisValue: 90,
        note: 'Ideal continuity',
      },
    ],
  },
  {
    id: 'met-5',
    axisId: 'metaphysics',
    tier: 3,
    prompt: 'Astronomers study vast silent galaxies with zero life in sight. Does the universe hold built-in meaning?',
    options: [
      {
        id: 'a',
        label: 'No. Living beings invent all meaning inside an indifferent physical cosmos.',
        axisValue: -90,
        note: 'Emergent physical meaning',
      },
      {
        id: 'b',
        label: 'Meaning comes alive when attentive minds engage with durable patterns.',
        axisValue: 15,
        note: 'Participatory meaning',
      },
      {
        id: 'c',
        label: 'Yes. Purpose and intelligible order are woven directly into reality itself.',
        axisValue: 95,
        note: 'Intrinsic intelligible order',
      },
    ],
  },
  {
    id: 'met-6',
    axisId: 'metaphysics',
    tier: 3,
    prompt: 'A scientist tries to capture a single human thought purely as brain chemistry. Can it be fully reduced?',
    options: [
      {
        id: 'a',
        label: 'Yes. Every thought is a physical firing sequence bound by chemistry and physics.',
        axisValue: -95,
        note: 'Physical neural state',
      },
      {
        id: 'b',
        label: 'A thought is an informational pattern that different physical substrates can run.',
        axisValue: -15,
        note: 'Functional pattern',
      },
      {
        id: 'c',
        label: 'No. Thought is an irreducible mental act rooted deeper than physical matter.',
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
    prompt: 'A valley rich in rare species could be flooded for clean hydropower to power a city. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Nature holds intrinsic worth completely independent of human needs or energy.',
        axisValue: -100,
        note: 'Deep ecocentrism',
      },
      {
        id: 'b',
        label: 'Human expansion must obey firm ecological limits to protect fellow species.',
        axisValue: -55,
        note: 'Ecological restraint',
      },
      {
        id: 'c',
        label: 'Manage ecosystems wisely so human civilization and nature endure together.',
        axisValue: 30,
        note: 'Enlightened stewardship',
      },
      {
        id: 'd',
        label: 'Nature is raw endowment awaiting intelligent human shaping and development.',
        axisValue: 85,
        note: 'Strong anthropocentrism',
      },
      {
        id: 'e',
        label: 'The natural world holds value only insofar as it serves conscious human flourishing.',
        axisValue: 100,
        note: 'Absolute human primacy',
      },
    ],
  },
  {
    id: 'bio-2',
    axisId: 'biosphere',
    tier: 2,
    prompt: 'Planners propose turning remote untouched wilderness into managed eco-parks and towns. Should it stay wild?',
    options: [
      {
        id: 'a',
        label: 'Yes. Intact wilderness must be left wholly unmanaged by human intervention.',
        axisValue: -95,
        note: 'Inviolate wilderness',
      },
      {
        id: 'b',
        label: 'Keep strong biodiversity reserves balanced thoughtfully beside human towns.',
        axisValue: -20,
        note: 'Protected coexistence',
      },
      {
        id: 'c',
        label: 'No. Cultivating raw terrain makes landscapes safer, richer, and habitable.',
        axisValue: 90,
        note: 'Cultivated priority',
      },
    ],
  },
  {
    id: 'bio-3',
    axisId: 'biosphere',
    tier: 2,
    prompt: 'An obscure beetle species faces extinction, yet ecosystems and farms around it keep running fine. Does it matter?',
    options: [
      {
        id: 'a',
        label: 'Yes. Losing any species destroys an irreplaceable limb of the living world.',
        axisValue: -95,
        note: 'Intrinsic species value',
      },
      {
        id: 'b',
        label: 'Every extinction weakens long-term ecological resilience humans depend on.',
        axisValue: 15,
        note: 'Functional risk framing',
      },
      {
        id: 'c',
        label: 'Extinction matters only where it measurably harms human welfare or science.',
        axisValue: 85,
        note: 'Instrumental framing',
      },
    ],
  },
  {
    id: 'bio-4',
    axisId: 'biosphere',
    tier: 3,
    prompt: 'Laws are drafted defining human duties toward wild and domesticated animals. What status do animals hold?',
    options: [
      {
        id: 'a',
        label: 'Animals are fellow inhabitants of life with equal intrinsic right to exist.',
        axisValue: -90,
        note: 'Biocentric parity',
      },
      {
        id: 'b',
        label: 'All sentient creatures deserve compassionate protection from needless pain.',
        axisValue: -25,
        note: 'Sentience boundary',
      },
      {
        id: 'c',
        label: 'Non-rational animals remain rightly subordinate to legitimate human needs.',
        axisValue: 85,
        note: 'Human priority hierarchy',
      },
    ],
  },
  {
    id: 'bio-5',
    axisId: 'biosphere',
    tier: 3,
    prompt: 'Climate policy splits into two paths: consume less or build abundant clean high-tech energy. Which fits?',
    options: [
      {
        id: 'a',
        label: 'Shrink human demand deliberately so ecosystems thrive free from domination.',
        axisValue: -90,
        note: 'Ecocentric downscaling',
      },
      {
        id: 'b',
        label: 'Live within clear planetary limits using steady, renewable stewardship.',
        axisValue: -15,
        note: 'Steady-state balance',
      },
      {
        id: 'c',
        label: 'Scale abundant clean energy and resources to power an expanding civilization.',
        axisValue: 90,
        note: 'Growth-enabling abundance',
      },
    ],
  },
  {
    id: 'bio-6',
    axisId: 'biosphere',
    tier: 3,
    prompt: 'Timber firms apply to log and replant half of an ancient old-growth forest. Should logging proceed?',
    options: [
      {
        id: 'a',
        label: 'Never. An ancient forest’s dignity comes before timber, carbon, or human use.',
        axisValue: -90,
        note: 'Forest as subject',
      },
      {
        id: 'b',
        label: 'Preserve core old growth while managing buffer zones responsibly.',
        axisValue: 10,
        note: 'Multi-use reserve',
      },
      {
        id: 'c',
        label: 'Yes, when replanted sustainably to supply housing, fuel, and materials.',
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
    prompt: 'Safe implants and gene therapies can soon boost memory, mood, and strength beyond natural limits. Good?',
    options: [
      {
        id: 'a',
        label: 'Preserve evolved human nature humbly; do not redesign what makes us human.',
        axisValue: -95,
        note: 'Bioconservative limit',
      },
      {
        id: 'b',
        label: 'Use medicine to heal disease, not to upgrade healthy human traits.',
        axisValue: -45,
        note: 'Therapy over enhancement',
      },
      {
        id: 'c',
        label: 'Let consenting adults thoughtfully expand their bodies and minds by choice.',
        axisValue: 45,
        note: 'Optional augmentation',
      },
      {
        id: 'd',
        label: 'Biology is just a starting platform meant to be surpassed through engineering.',
        axisValue: 100,
        note: 'Full transhuman transcendence',
      },
    ],
  },
  {
    id: 'emb-2',
    axisId: 'embodiment',
    tier: 2,
    prompt: 'Scientists seek huge public grants to slow and eventually reverse human aging. Should society pursue it?',
    options: [
      {
        id: 'a',
        label: 'No. Aging gives life urgency, humility, and healthy generational renewal.',
        axisValue: -90,
        note: 'Embrace finitude',
      },
      {
        id: 'b',
        label: 'Improve health during old age without trying to stretch lifespans endlessly.',
        axisValue: -15,
        note: 'Healthy aging',
      },
      {
        id: 'c',
        label: 'Yes. Aging is degenerative harm that science should halt and cure.',
        axisValue: 95,
        note: 'Longevity engineering',
      },
    ],
  },
  {
    id: 'emb-3',
    axisId: 'embodiment',
    tier: 2,
    prompt: 'Parents can safely edit embryos before birth for disease immunity or higher intelligence. Where draw the line?',
    options: [
      {
        id: 'a',
        label: 'Ban embryo editing; altering inherited genes turns children into products.',
        axisValue: -95,
        note: 'Inherited-genome boundary',
      },
      {
        id: 'b',
        label: 'Allow editing strictly to prevent severe inherited diseases before birth.',
        axisValue: -10,
        note: 'Therapeutic boundary',
      },
      {
        id: 'c',
        label: 'Welcome safe genetic upgrades that expand health, resilience, and mind.',
        axisValue: 95,
        note: 'Directed biological upgrade',
      },
    ],
  },
  {
    id: 'emb-4',
    axisId: 'embodiment',
    tier: 3,
    prompt: 'Suppose medicine could eliminate natural death from old age altogether. Would that be a gain or a loss?',
    options: [
      {
        id: 'a',
        label: 'A loss. Mortality gives courage, love, and commitment their deep urgency.',
        axisValue: -85,
        note: 'Meaning through finitude',
      },
      {
        id: 'b',
        label: 'Accept natural mortality calmly while protecting healthy, active decades.',
        axisValue: -10,
        note: 'Tempered acceptance',
      },
      {
        id: 'c',
        label: 'A triumph. Death is humanity’s oldest tragedy awaiting scientific conquest.',
        axisValue: 95,
        note: 'Post-mortal aspiration',
      },
    ],
  },
  {
    id: 'emb-5',
    axisId: 'embodiment',
    tier: 3,
    prompt: 'Healthy athletes and coders install neural links and bionic upgrades to outperform unaugmented peers. Okay?',
    options: [
      {
        id: 'a',
        label: 'No. Mechanical upgrades alienate us from embodied human vulnerability.',
        axisValue: -90,
        note: 'Preservation of givenness',
      },
      {
        id: 'b',
        label: 'Use tech to restore lost limbs or sight, staying cautious on extra upgrades.',
        axisValue: -10,
        note: 'Restorative line',
      },
      {
        id: 'c',
        label: 'Yes. Turning tools onto our own bodies is the rightful horizon of freedom.',
        axisValue: 95,
        note: 'Morphological freedom',
      },
    ],
  },
  {
    id: 'emb-6',
    axisId: 'embodiment',
    tier: 3,
    prompt: 'Futurists speculate about transferring human minds onto non-biological substrates. What is the body?',
    options: [
      {
        id: 'a',
        label: 'Our bodies are who we are as finite beings, never replaceable hardware.',
        axisValue: -90,
        note: 'Intrinsic embodiment',
      },
      {
        id: 'b',
        label: 'Our body is a precious living home deserving attentive care and repair.',
        axisValue: 0,
        note: 'Respectful care',
      },
      {
        id: 'c',
        label: 'The body is just our first biological vessel, upgradeable or transferable.',
        axisValue: 95,
        note: 'Substrate independence',
      },
    ],
  },
];

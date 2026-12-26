import {QuestionDef} from './models';

/**
 * Ethics Chapter — 24 questions (Axes 13–16, 6 each).
 * Tier 1 counts: acculturation (1), coercion (2), normativity (1), axiology (2).
 */
export const QUESTIONS_ETHICS: readonly QuestionDef[] = [
  // ── 13. Acculturation (1 T1, 2 T2, 3 T3) ────────────────────────────────
  {
    id: 'acc-1',
    axisId: 'acculturation',
    tier: 1,
    prompt: 'What is culture?',
    options: [
      {
        id: 'a',
        label: 'An irreducibly distinct way of life whose internal norms cannot be judged from outside.',
        axisValue: -95,
        note: 'Strong cultural particularism',
      },
      {
        id: 'b',
        label: 'A valuable local tapestry deserving shelter from homogenizing global standards.',
        axisValue: -50,
        note: 'Pluralist protection',
      },
      {
        id: 'c',
        label: 'Varied expressive style operating within a narrow core of universal human standards.',
        axisValue: 40,
        note: 'Thin universal floor',
      },
      {
        id: 'd',
        label: 'Diverse surface customs subordinate to one binding rational ethic valid for every society.',
        axisValue: 95,
        note: 'Comprehensive universalism',
      },
    ],
  },
  {
    id: 'acc-2',
    axisId: 'acculturation',
    tier: 2,
    prompt: 'What is tolerance?',
    options: [
      {
        id: 'a',
        label: 'Refraining from imposing external standards even when neighboring communities live differently.',
        axisValue: -90,
        note: 'Non-interference pluralism',
      },
      {
        id: 'b',
        label: 'Respecting difference in private life while upholding a common civic charter in public.',
        axisValue: 15,
        note: 'Civic integration',
      },
      {
        id: 'c',
        label: 'Inadequate when local customs conflict with universal standards owed to every human being.',
        axisValue: 90,
        note: 'Universal override',
      },
    ],
  },
  {
    id: 'acc-3',
    axisId: 'acculturation',
    tier: 2,
    prompt: 'What is assimilation?',
    options: [
      {
        id: 'a',
        label: 'An impoverishing erasure of distinct languages, rituals, and inherited ways of knowing.',
        axisValue: -90,
        note: 'Preservation of distinction',
      },
      {
        id: 'b',
        label: 'A voluntary mutual exchange enriching both newcomers and host communities.',
        axisValue: -10,
        note: 'Reciprocal exchange',
      },
      {
        id: 'c',
        label: 'The coherent adoption of one shared public norm ensuring equal standing across all groups.',
        axisValue: 85,
        note: 'Uniform civic standard',
      },
    ],
  },
  {
    id: 'acc-4',
    axisId: 'acculturation',
    tier: 3,
    prompt: 'What is human dignity?',
    options: [
      {
        id: 'a',
        label: 'Understood meaningfully only through the specific honor and roles of one’s own culture.',
        axisValue: -85,
        note: 'Context-bound dignity',
      },
      {
        id: 'b',
        label: 'A shared premise whose concrete expressions properly vary across traditions.',
        axisValue: 5,
        note: 'Localized expression',
      },
      {
        id: 'c',
        label: 'An identical, uniform status applying identically across every border, faith, and epoch.',
        axisValue: 95,
        note: 'Uniform universal status',
      },
    ],
  },
  {
    id: 'acc-5',
    axisId: 'acculturation',
    tier: 3,
    prompt: 'What is a taboo?',
    options: [
      {
        id: 'a',
        label: 'An authentic community boundary meaningful within its own historic narrative.',
        axisValue: -85,
        note: 'Particular boundary',
      },
      {
        id: 'b',
        label: 'An inherited shortcut worth reviewing without discarding local sensibilities carelessly.',
        axisValue: -15,
        note: 'Contextual review',
      },
      {
        id: 'c',
        label: 'Valid only when derivable from universal principles applicable equally to every people.',
        axisValue: 85,
        note: 'Universalizability test',
      },
    ],
  },
  {
    id: 'acc-6',
    axisId: 'acculturation',
    tier: 3,
    prompt: 'What is language?',
    options: [
      {
        id: 'a',
        label: 'An irreplaceable worldview whose extinction diminishes unique forms of human thought.',
        axisValue: -90,
        note: 'Linguistic particularism',
      },
      {
        id: 'b',
        label: 'Both cultural vessel and practical tool balanced alongside shared lingua francas.',
        axisValue: 0,
        note: 'Dual-role balance',
      },
      {
        id: 'c',
        label: 'Primarily a communication protocol best unified where mutual understanding benefits all.',
        axisValue: 85,
        note: 'Convergent universality',
      },
    ],
  },

  // ── 14. Coercion (2 T1, 1 T2, 3 T3) ─────────────────────────────────────
  {
    id: 'coe-1',
    axisId: 'coercion',
    tier: 1,
    prompt: 'What is war?',
    options: [
      {
        id: 'a',
        label: 'An absolute moral catastrophe that can never be justified under any pretext or provocation.',
        axisValue: -100,
        note: 'Absolute pacifism',
      },
      {
        id: 'b',
        label: 'A tragic last resort permissible solely for immediate defense against existential attack.',
        axisValue: -45,
        note: 'Strict defensive threshold',
      },
      {
        id: 'c',
        label: 'A sober instrument of statecraft reserved to deter aggression and uphold strategic balance.',
        axisValue: 45,
        note: 'Deterrent realism',
      },
      {
        id: 'd',
        label: 'A recurring test of civic resolve; armed strength actively prevents decay and secures peace.',
        axisValue: 95,
        note: 'Primacy of martial strength',
      },
    ],
  },
  {
    id: 'coe-2',
    axisId: 'coercion',
    tier: 1,
    prompt: 'What is strength?',
    options: [
      {
        id: 'a',
        label: 'Unshakeable refusal to strike back, conquering hostility through moral restraint alone.',
        axisValue: -95,
        note: 'Nonviolent resilience',
      },
      {
        id: 'b',
        label: 'Resilient diplomatic mediation and civil solidarity capable of defusing rivalry.',
        axisValue: -40,
        note: 'Soft-power stability',
      },
      {
        id: 'c',
        label: 'Credible military readiness maintained quietly so no adversary dares test boundaries.',
        axisValue: 60,
        note: 'Armed deterrence',
      },
      {
        id: 'd',
        label: 'Unmistakable martial superiority actively projected to shape outcomes decisively.',
        axisValue: 98,
        note: 'Projected martial force',
      },
    ],
  },
  {
    id: 'coe-3',
    axisId: 'coercion',
    tier: 2,
    prompt: 'What is an army?',
    options: [
      {
        id: 'a',
        label: 'A standing engine of escalation whose mere existence invites the wars it claims to prevent.',
        axisValue: -95,
        note: 'Disarmament stance',
      },
      {
        id: 'b',
        label: 'A compact defensive reserve tasked strictly with protecting immediate territory.',
        axisValue: -20,
        note: 'Territorial defense force',
      },
      {
        id: 'c',
        label: 'The core pillar of sovereign security and disciplined national vitality.',
        axisValue: 90,
        note: 'Central martial pillar',
      },
    ],
  },
  {
    id: 'coe-4',
    axisId: 'coercion',
    tier: 3,
    prompt: 'What is peace?',
    options: [
      {
        id: 'a',
        label: 'The total absence of weapons, standing coercion, and preparations for organized violence.',
        axisValue: -95,
        note: 'Disarmed peace',
      },
      {
        id: 'b',
        label: 'A dynamic truce sustained through binding law, trade, and patient dialogue.',
        axisValue: -25,
        note: 'Institutional peace',
      },
      {
        id: 'c',
        label: 'An interval preserved solely by superior force deterring rivals from attack.',
        axisValue: 85,
        note: 'Armed peace (si vis pacem)',
      },
    ],
  },
  {
    id: 'coe-5',
    axisId: 'coercion',
    tier: 3,
    prompt: 'What is conscription?',
    options: [
      {
        id: 'a',
        label: 'Forced servitude violating bodily conscience and perpetuating organized violence.',
        axisValue: -95,
        note: 'Conscientious refusal',
      },
      {
        id: 'b',
        label: 'Unnecessary except during genuine defense of survival against invasion.',
        axisValue: 10,
        note: 'Emergency-only levy',
      },
      {
        id: 'c',
        label: 'A formative civic rite building shared sacrifice, readiness, and collective resilience.',
        axisValue: 90,
        note: 'Universal martial duty',
      },
    ],
  },
  {
    id: 'coe-6',
    axisId: 'coercion',
    tier: 3,
    prompt: 'What is preemption?',
    options: [
      {
        id: 'a',
        label: 'Indistinguishable from aggression; force may never precede an actual physical strike.',
        axisValue: -85,
        note: 'No first-use principle',
      },
      {
        id: 'b',
        label: 'Permissible narrowly when an imminent, irreversible attack is visibly underway.',
        axisValue: 15,
        note: 'Narrow imminent threshold',
      },
      {
        id: 'c',
        label: 'A prudent strategic duty neutralizing growing threats before rivals dictate terms.',
        axisValue: 90,
        note: 'Preventive doctrine',
      },
    ],
  },

  // ── 15. Normativity (1 T1, 2 T2, 3 T3) ──────────────────────────────────
  {
    id: 'nrm-1',
    axisId: 'normativity',
    tier: 1,
    prompt: 'What is morality?',
    options: [
      {
        id: 'a',
        label: 'An expression of human emotion or social conditioning; no moral facts exist in the universe.',
        axisValue: -100,
        note: 'Error theory / expressivism',
      },
      {
        id: 'b',
        label: 'A useful evolved agreement engineered for cooperation rather than cosmic truth.',
        axisValue: -55,
        note: 'Constructivist antirealism',
      },
      {
        id: 'c',
        label: 'A rational procedure of mutual justification independent of fleeting whims.',
        axisValue: 20,
        note: 'Procedural constructivism',
      },
      {
        id: 'd',
        label: 'A domain of genuine objective truths discoverable through careful moral reasoning.',
        axisValue: 80,
        note: 'Secular moral realism',
      },
      {
        id: 'e',
        label: 'An eternal, mind-independent order inscribed directly into the fabric of reality.',
        axisValue: 100,
        note: 'Robust metaphysical realism',
      },
    ],
  },
  {
    id: 'nrm-2',
    axisId: 'normativity',
    tier: 2,
    prompt: 'What is guilt?',
    options: [
      {
        id: 'a',
        label: 'An internalized alarm instilled by social norms rather than contact with objective wrong.',
        axisValue: -85,
        note: 'Psychological artifact',
      },
      {
        id: 'b',
        label: 'A practical feedback signal reminding us we breached an agreement with others.',
        axisValue: -20,
        note: 'Relational feedback',
      },
      {
        id: 'c',
        label: 'Accurate perception of having genuinely violated a real, mind-independent moral fact.',
        axisValue: 90,
        note: 'Cognitive moral recognition',
      },
    ],
  },
  {
    id: 'nrm-3',
    axisId: 'normativity',
    tier: 2,
    prompt: 'What is moral disagreement?',
    options: [
      {
        id: 'a',
        label: 'A clash of conflicting desires or habits with no hidden fact waiting to settle it.',
        axisValue: -90,
        note: 'Non-cognitive clash',
      },
      {
        id: 'b',
        label: 'Often a negotiation problem where distinct values lack one unique ranking.',
        axisValue: -15,
        note: 'Value pluralism',
      },
      {
        id: 'c',
        label: 'Evidence that at least one side is mistaken about a genuine objective moral truth.',
        axisValue: 90,
        note: 'Truth-apt disagreement',
      },
    ],
  },
  {
    id: 'nrm-4',
    axisId: 'normativity',
    tier: 3,
    prompt: 'What is evil?',
    options: [
      {
        id: 'a',
        label: 'A label projecting intense disapproval onto acts rather than an intrinsic property.',
        axisValue: -90,
        note: 'Projective label',
      },
      {
        id: 'b',
        label: 'Severe violation of core cooperative agreements protecting vulnerable beings.',
        axisValue: 10,
        note: 'Contractual gravity',
      },
      {
        id: 'c',
        label: 'An objectively real distortion of the good, regardless of whether any society applauds it.',
        axisValue: 95,
        note: 'Objective moral reality',
      },
    ],
  },
  {
    id: 'nrm-5',
    axisId: 'normativity',
    tier: 3,
    prompt: 'What is conscience?',
    options: [
      {
        id: 'a',
        label: 'The echo of upbringing, empathy, and reputational fear inside the mind.',
        axisValue: -85,
        note: 'Learned internalization',
      },
      {
        id: 'b',
        label: 'A reflective faculty refining social sympathy through disciplined inquiry.',
        axisValue: 15,
        note: 'Reflective reason',
      },
      {
        id: 'c',
        label: 'Direct inner apprehension of objective moral truths independent of peer consensus.',
        axisValue: 90,
        note: 'Intuitive moral faculty',
      },
    ],
  },
  {
    id: 'nrm-6',
    axisId: 'normativity',
    tier: 3,
    prompt: 'What is value?',
    options: [
      {
        id: 'a',
        label: 'Created strictly by sentient valuers; an empty universe contains zero intrinsic value.',
        axisValue: -90,
        note: 'Valuer-dependent',
      },
      {
        id: 'b',
        label: 'Emergent where conscious minds encounter structured patterns of flourishing.',
        axisValue: 15,
        note: 'Relational grounding',
      },
      {
        id: 'c',
        label: 'Discovered rather than invented; some states are good regardless of who appreciates them.',
        axisValue: 90,
        note: 'Mind-independent goodness',
      },
    ],
  },

  // ── 16. Axiology (2 T1, 1 T2, 3 T3) ─────────────────────────────────────
  {
    id: 'axl-1',
    axisId: 'axiology',
    tier: 1,
    prompt: 'What is justice?',
    options: [
      {
        id: 'a',
        label: 'Achieving the greatest net balance of well-being and least suffering across affected beings.',
        axisValue: -100,
        note: 'Pure utilitarian calculus',
      },
      {
        id: 'b',
        label: 'Stewarding rules and institutions strictly by their real-world measurable outcomes.',
        axisValue: -55,
        note: 'Rule consequentialism',
      },
      {
        id: 'c',
        label: 'Balancing predictable consequences against firm side-constraints against gross harm.',
        axisValue: 10,
        note: 'Threshold deontology',
      },
      {
        id: 'd',
        label: 'Fulfilling universalizable duties toward rational agents without treating anyone merely as a tool.',
        axisValue: 75,
        note: 'Kantian duty framework',
      },
      {
        id: 'e',
        label: 'Inviolable adherence to moral rightness itself, even if catastrophe were to follow.',
        axisValue: 100,
        note: 'Absolute deontologism',
      },
    ],
  },
  {
    id: 'axl-2',
    axisId: 'axiology',
    tier: 1,
    prompt: 'What is a lie?',
    options: [
      {
        id: 'a',
        label: 'Ethically neutral in itself; permissible or even obligatory whenever truth causes greater harm.',
        axisValue: -95,
        note: 'Outcome-based candor',
      },
      {
        id: 'b',
        label: 'Generally harmful to social trust, yet defensible to avert grave tangible injury.',
        axisValue: -35,
        note: 'Pragmatic rule exception',
      },
      {
        id: 'c',
        label: 'An intrinsic breach of rational agency that remains wrong even when outcomes look tempting.',
        axisValue: 95,
        note: 'Categorical truthfulness',
      },
    ],
  },
  {
    id: 'axl-3',
    axisId: 'axiology',
    tier: 2,
    prompt: 'What is a promise?',
    options: [
      {
        id: 'a',
        label: 'Worth keeping only so long as adherence produces better net results than revision.',
        axisValue: -90,
        note: 'Outcome-dependent pledge',
      },
      {
        id: 'b',
        label: 'Presumptively binding unless unforeseen tragedy makes fulfillment ruinous.',
        axisValue: 10,
        note: 'Prima facie duty',
      },
      {
        id: 'c',
        label: 'An unconditional duty binding the will independently of future convenience.',
        axisValue: 95,
        note: 'Categorical obligation',
      },
    ],
  },
  {
    id: 'axl-4',
    axisId: 'axiology',
    tier: 3,
    prompt: 'What is sacrifice?',
    options: [
      {
        id: 'a',
        label: 'Justifiable whenever trading one loss unlocks a clearly larger aggregate gain.',
        axisValue: -90,
        note: 'Aggregative trade-off',
      },
      {
        id: 'b',
        label: 'Admirable when chosen freely by the agent, never imposed as a calculation.',
        axisValue: 40,
        note: 'Consent-bounded sacrifice',
      },
      {
        id: 'c',
        label: 'Impermissible if imposed on an innocent person to benefit any number of others.',
        axisValue: 95,
        note: 'Strict inviolability',
      },
    ],
  },
  {
    id: 'axl-5',
    axisId: 'axiology',
    tier: 3,
    prompt: 'What is virtue?',
    options: [
      {
        id: 'a',
        label: 'A reliable disposition toward choices that leave the world measurably better off.',
        axisValue: -85,
        note: 'Consequentialist character',
      },
      {
        id: 'b',
        label: 'Habitual alignment with practical wisdom balancing principle and context.',
        axisValue: 15,
        note: 'Balanced disposition',
      },
      {
        id: 'c',
        label: 'Steadfast willpower acting from duty itself, untainted by expected payoff.',
        axisValue: 90,
        note: 'Duty-driven goodwill',
      },
    ],
  },
  {
    id: 'axl-6',
    axisId: 'axiology',
    tier: 3,
    prompt: 'What is an excuse?',
    options: [
      {
        id: 'a',
        label: 'Valid whenever an unexpected net benefit retroactively redeems breaking a standard rule.',
        axisValue: -90,
        note: 'Result-based redemption',
      },
      {
        id: 'b',
        label: 'Evaluated by both intent and predictable downstream impact.',
        axisValue: 0,
        note: 'Dual-factor review',
      },
      {
        id: 'c',
        label: 'Pertains only to inability or ignorance; good intentions toward outcomes cannot erase duty.',
        axisValue: 85,
        note: 'Duty-centered excuse',
      },
    ],
  },
];

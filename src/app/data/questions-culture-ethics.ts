import {QuestionDef} from './models';

/**
 * Ethics Chapter - 24 questions (Axes 13-16, 6 each) in 4+5 Concrete Scenario + Thesis Stance style.
 * Tier 1 counts: acculturation (1), coercion (2), normativity (1), axiology (2).
 */
export const QUESTIONS_ETHICS: readonly QuestionDef[] = [
  // ── 13. Acculturation (1 T1, 2 T2, 3 T3) ────────────────────────────────
  {
    id: 'acc-1',
    axisId: 'acculturation',
    tier: 1,
    prompt: 'An international body drafts one universal code of social norms for every country. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Each culture’s own norms stand complete; outsiders have no standing to judge them.',
        axisValue: -95,
        note: 'Strong cultural particularism',
      },
      {
        id: 'b',
        label: 'Shield local ways of life from homogenizing global standards.',
        axisValue: -50,
        note: 'Pluralist protection',
      },
      {
        id: 'c',
        label: 'Keep diverse local customs within a narrow core of shared human protections.',
        axisValue: 40,
        note: 'Thin universal floor',
      },
      {
        id: 'd',
        label: 'One rational moral standard binds every society above local surface habits.',
        axisValue: 95,
        note: 'Comprehensive universalism',
      },
    ],
  },
  {
    id: 'acc-2',
    axisId: 'acculturation',
    tier: 2,
    prompt: 'A neighboring community practices strict customs your own city finds unfair. Should you intervene?',
    options: [
      {
        id: 'a',
        label: 'No. Respect difference and refrain from forcing outside standards on others.',
        axisValue: -90,
        note: 'Non-interference pluralism',
      },
      {
        id: 'b',
        label: 'Respect private cultural difference while keeping a common civic charter in public.',
        axisValue: 15,
        note: 'Civic integration',
      },
      {
        id: 'c',
        label: 'Yes. Universal rights owed to every human override incompatible local customs.',
        axisValue: 90,
        note: 'Universal override',
      },
    ],
  },
  {
    id: 'acc-3',
    axisId: 'acculturation',
    tier: 2,
    prompt: 'Schools push immigrant families to drop minority traditions in favor of one common public culture. Wise?',
    options: [
      {
        id: 'a',
        label: 'No. Forced assimilation erases irreplaceable languages, rituals, and knowledge.',
        axisValue: -90,
        note: 'Preservation of distinction',
      },
      {
        id: 'b',
        label: 'Encourage voluntary mutual exchange so newcomers and hosts both enrich one another.',
        axisValue: -10,
        note: 'Reciprocal exchange',
      },
      {
        id: 'c',
        label: 'Yes. One shared public norm guarantees equal standing across all groups.',
        axisValue: 85,
        note: 'Uniform civic standard',
      },
    ],
  },
  {
    id: 'acc-4',
    axisId: 'acculturation',
    tier: 3,
    prompt: 'Scholars debate whether "human dignity" means the exact same thing in every society. Your view?',
    options: [
      {
        id: 'a',
        label: 'Dignity takes real meaning only inside the roles and honor of a specific culture.',
        axisValue: -85,
        note: 'Context-bound dignity',
      },
      {
        id: 'b',
        label: 'Shared human dignity naturally expresses itself differently across traditions.',
        axisValue: 5,
        note: 'Localized expression',
      },
      {
        id: 'c',
        label: 'Dignity confers the exact same uniform status across every border and era.',
        axisValue: 95,
        note: 'Uniform universal status',
      },
    ],
  },
  {
    id: 'acc-5',
    axisId: 'acculturation',
    tier: 3,
    prompt: 'A village maintains an ancient taboo that harms nobody physically yet puzzles outsiders. Is it valid?',
    options: [
      {
        id: 'a',
        label: 'Yes. Authentic community boundaries carry genuine meaning inside their own story.',
        axisValue: -85,
        note: 'Particular boundary',
      },
      {
        id: 'b',
        label: 'Review old taboos thoughtfully without dismissing local sensibilities lightly.',
        axisValue: -15,
        note: 'Contextual review',
      },
      {
        id: 'c',
        label: 'Rules are valid only if they hold up under universal principles for everyone.',
        axisValue: 85,
        note: 'Universalizability test',
      },
    ],
  },
  {
    id: 'acc-6',
    axisId: 'acculturation',
    tier: 3,
    prompt: 'Small regional languages are fading as everyone adopts one global tongue. Should policy protect them?',
    options: [
      {
        id: 'a',
        label: 'Yes. Losing any language destroys a unique worldview and way of thinking.',
        axisValue: -90,
        note: 'Linguistic particularism',
      },
      {
        id: 'b',
        label: 'Preserve local tongues as cultural homes alongside practical shared languages.',
        axisValue: 0,
        note: 'Dual-role balance',
      },
      {
        id: 'c',
        label: 'Converging on common languages helps mutual understanding across all humanity.',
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
    prompt: 'A rival power masses troops near a disputed border. Where do you stand on using armed force?',
    options: [
      {
        id: 'a',
        label: 'War is never justified under any provocation or political pretext.',
        axisValue: -100,
        note: 'Absolute pacifism',
      },
      {
        id: 'b',
        label: 'Force is permissible solely as a tragic last resort against immediate attack.',
        axisValue: -45,
        note: 'Strict defensive threshold',
      },
      {
        id: 'c',
        label: 'Credible military strength deters aggression and keeps strategic balance.',
        axisValue: 45,
        note: 'Deterrent realism',
      },
      {
        id: 'd',
        label: 'Active martial readiness prevents decay and secures lasting peace.',
        axisValue: 95,
        note: 'Primacy of martial strength',
      },
    ],
  },
  {
    id: 'coe-2',
    axisId: 'coercion',
    tier: 1,
    prompt: 'An aggressive neighbor tests your country with small border raids. What shows true strength?',
    options: [
      {
        id: 'a',
        label: 'Refuse to strike back; conquer hostility through disciplined nonviolence alone.',
        axisValue: -95,
        note: 'Nonviolent resilience',
      },
      {
        id: 'b',
        label: 'Defuse rivalry with patient diplomacy and resilient civil solidarity.',
        axisValue: -40,
        note: 'Soft-power stability',
      },
      {
        id: 'c',
        label: 'Maintain quiet, unmistakable military readiness so rivals dare not cross lines.',
        axisValue: 60,
        note: 'Armed deterrence',
      },
      {
        id: 'd',
        label: 'Project overwhelming force decisively to dictate terms and end challenges.',
        axisValue: 98,
        note: 'Projected martial force',
      },
    ],
  },
  {
    id: 'coe-3',
    axisId: 'coercion',
    tier: 2,
    prompt: 'Citizens debate whether to disband their standing professional military. What makes sense?',
    options: [
      {
        id: 'a',
        label: 'Disarm. Standing armies invite the very arms races and wars they claim to stop.',
        axisValue: -95,
        note: 'Disarmament stance',
      },
      {
        id: 'b',
        label: 'Keep only a compact reserve strictly equipped to defend immediate territory.',
        axisValue: -20,
        note: 'Territorial defense force',
      },
      {
        id: 'c',
        label: 'A strong standing military anchors sovereignty and disciplined civic vitality.',
        axisValue: 90,
        note: 'Central martial pillar',
      },
    ],
  },
  {
    id: 'coe-4',
    axisId: 'coercion',
    tier: 3,
    prompt: 'Diplomats argue over what keeps a region peaceful for fifty years. Which foundation actually holds?',
    options: [
      {
        id: 'a',
        label: 'Real peace exists only when weapons and preparations for war are abolished.',
        axisValue: -95,
        note: 'Disarmed peace',
      },
      {
        id: 'b',
        label: 'Binding treaties, mutual trade, and patient dialogue sustain lasting peace.',
        axisValue: -25,
        note: 'Institutional peace',
      },
      {
        id: 'c',
        label: 'Peace lasts only when superior armed force deters every rival from attacking.',
        axisValue: 85,
        note: 'Armed peace (si vis pacem)',
      },
    ],
  },
  {
    id: 'coe-5',
    axisId: 'coercion',
    tier: 3,
    prompt: 'A government considers mandatory military service for all young adults. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Conscription is forced servitude that violates conscience and feeds violence.',
        axisValue: -95,
        note: 'Conscientious refusal',
      },
      {
        id: 'b',
        label: 'Draft citizens only if an actual invasion threatens national survival.',
        axisValue: 10,
        note: 'Emergency-only levy',
      },
      {
        id: 'c',
        label: 'Shared service builds civic solidarity, discipline, and national readiness.',
        axisValue: 90,
        note: 'Universal martial duty',
      },
    ],
  },
  {
    id: 'coe-6',
    axisId: 'coercion',
    tier: 3,
    prompt: 'Intelligence warns an adversary is building weapons to strike next year. May a state strike first?',
    options: [
      {
        id: 'a',
        label: 'Never. Striking first is plain aggression; force may only answer an actual blow.',
        axisValue: -85,
        note: 'No first-use principle',
      },
      {
        id: 'b',
        label: 'Strike only when an irreversible attack is already visibly underway.',
        axisValue: 15,
        note: 'Narrow imminent threshold',
      },
      {
        id: 'c',
        label: 'Yes. Neutralizing growing threats early prevents rivals from dictating terms.',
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
    prompt: 'Two cultures hold opposite beliefs about an action, and no law settles it. Is moral truth objective?',
    options: [
      {
        id: 'a',
        label: 'No moral facts exist in nature; morality expresses feelings or conditioning.',
        axisValue: -100,
        note: 'Error theory / expressivism',
      },
      {
        id: 'b',
        label: 'Morality is a useful human agreement built for cooperation, not cosmic fact.',
        axisValue: -55,
        note: 'Constructivist antirealism',
      },
      {
        id: 'c',
        label: 'Moral claims hold objectively when justified through impartial rational rules.',
        axisValue: 20,
        note: 'Procedural constructivism',
      },
      {
        id: 'd',
        label: 'Genuine objective moral truths exist and can be discovered by careful reason.',
        axisValue: 80,
        note: 'Secular moral realism',
      },
      {
        id: 'e',
        label: 'An eternal, mind-independent moral order is woven into reality itself.',
        axisValue: 100,
        note: 'Robust metaphysical realism',
      },
    ],
  },
  {
    id: 'nrm-2',
    axisId: 'normativity',
    tier: 2,
    prompt: 'Someone feels deep guilt even though every friend approves of what they did. What is guilt telling them?',
    options: [
      {
        id: 'a',
        label: 'It is just an echo of early upbringing, not contact with any objective wrong.',
        axisValue: -85,
        note: 'Psychological artifact',
      },
      {
        id: 'b',
        label: 'It signals they broke an internal commitment or trust owed to others.',
        axisValue: -20,
        note: 'Relational feedback',
      },
      {
        id: 'c',
        label: 'It registers real perception of having violated an objective moral truth.',
        axisValue: 90,
        note: 'Cognitive moral recognition',
      },
    ],
  },
  {
    id: 'nrm-3',
    axisId: 'normativity',
    tier: 2,
    prompt: 'Two thoughtful people debate a hard ethical dilemma for hours without agreeing. What does that show?',
    options: [
      {
        id: 'a',
        label: 'They hold clashing desires with no hidden moral fact waiting to settle it.',
        axisValue: -90,
        note: 'Non-cognitive clash',
      },
      {
        id: 'b',
        label: 'Distinct genuine values often lack one single universal ranking.',
        axisValue: -15,
        note: 'Value pluralism',
      },
      {
        id: 'c',
        label: 'At least one side is simply mistaken about an objective moral fact.',
        axisValue: 90,
        note: 'Truth-apt disagreement',
      },
    ],
  },
  {
    id: 'nrm-4',
    axisId: 'normativity',
    tier: 3,
    prompt: 'An entire ancient society warmly applauded a cruel practice. Was that practice actually evil back then?',
    options: [
      {
        id: 'a',
        label: '"Evil" merely expresses our intense disapproval rather than a property in nature.',
        axisValue: -90,
        note: 'Projective label',
      },
      {
        id: 'b',
        label: 'It violated core standards of fairness needed to protect vulnerable beings.',
        axisValue: 10,
        note: 'Contractual gravity',
      },
      {
        id: 'c',
        label: 'Yes. Some acts remain objectively wrong even if every society applauds them.',
        axisValue: 95,
        note: 'Objective moral reality',
      },
    ],
  },
  {
    id: 'nrm-5',
    axisId: 'normativity',
    tier: 3,
    prompt: 'A lone whistleblower defies every friend and boss because "it just feels wrong." What is conscience?',
    options: [
      {
        id: 'a',
        label: 'Conscience is shaped by social conditioning, empathy, and learned habits.',
        axisValue: -85,
        note: 'Learned internalization',
      },
      {
        id: 'b',
        label: 'Conscience refines human sympathy through honest, reflective reasoning.',
        axisValue: 15,
        note: 'Reflective reason',
      },
      {
        id: 'c',
        label: 'Conscience directly perceives objective moral truths above peer opinion.',
        axisValue: 90,
        note: 'Intuitive moral faculty',
      },
    ],
  },
  {
    id: 'nrm-6',
    axisId: 'normativity',
    tier: 3,
    prompt: 'Imagine a universe with zero conscious minds anywhere. Could anything in it still be good or valuable?',
    options: [
      {
        id: 'a',
        label: 'No. Only conscious beings create value; an empty cosmos has zero value.',
        axisValue: -90,
        note: 'Valuer-dependent',
      },
      {
        id: 'b',
        label: 'Value emerges when living minds interact with structured flourishing.',
        axisValue: 15,
        note: 'Relational grounding',
      },
      {
        id: 'c',
        label: 'Yes. Goodness is discovered, not invented, and exists apart from observers.',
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
    prompt: 'Framing one innocent person would stop a riot and save fifty lives. How should moral choice decide?',
    options: [
      {
        id: 'a',
        label: 'Always choose what creates the greatest net well-being and least suffering.',
        axisValue: -100,
        note: 'Pure utilitarian calculus',
      },
      {
        id: 'b',
        label: 'Judge rules strictly by whether following them produces the best outcomes.',
        axisValue: -55,
        note: 'Rule consequentialism',
      },
      {
        id: 'c',
        label: 'Weigh real consequences while keeping firm moral limits against severe harm.',
        axisValue: 10,
        note: 'Threshold deontology',
      },
      {
        id: 'd',
        label: 'Never use a rational person merely as a tool, even for popular gains.',
        axisValue: 75,
        note: 'Kantian duty framework',
      },
      {
        id: 'e',
        label: 'Hold inviolably to moral duty itself, even if catastrophe were to follow.',
        axisValue: 100,
        note: 'Absolute deontologism',
      },
    ],
  },
  {
    id: 'axl-2',
    axisId: 'axiology',
    tier: 1,
    prompt: 'An armed pursuer asks you where your innocent friend is hiding. Is lying morally permissible?',
    options: [
      {
        id: 'a',
        label: 'Lying is obligatory whenever telling the truth would cause greater harm.',
        axisValue: -95,
        note: 'Outcome-based candor',
      },
      {
        id: 'b',
        label: 'Honesty builds trust as a rule, yet lying is right to avert severe injury.',
        axisValue: -35,
        note: 'Pragmatic rule exception',
      },
      {
        id: 'c',
        label: 'Lying intrinsically violates moral duty even when outcomes look tempting.',
        axisValue: 95,
        note: 'Categorical truthfulness',
      },
    ],
  },
  {
    id: 'axl-3',
    axisId: 'axiology',
    tier: 2,
    prompt: 'You made a clear promise, then realize breaking it would let you help two strangers more. Keep it?',
    options: [
      {
        id: 'a',
        label: 'Keep promises only while keeping them beats breaking them in net results.',
        axisValue: -90,
        note: 'Outcome-dependent pledge',
      },
      {
        id: 'b',
        label: 'Honor promises by default unless keeping one causes ruinous unforeseen harm.',
        axisValue: 10,
        note: 'Prima facie duty',
      },
      {
        id: 'c',
        label: 'A promise is an unconditional duty that binds regardless of convenience.',
        axisValue: 95,
        note: 'Categorical obligation',
      },
    ],
  },
  {
    id: 'axl-4',
    axisId: 'axiology',
    tier: 3,
    prompt: 'A public project displaces one healthy family without consent to double town water supply. Justified?',
    options: [
      {
        id: 'a',
        label: 'Yes. Trading one smaller loss for a much larger aggregate gain is right.',
        axisValue: -90,
        note: 'Aggregative trade-off',
      },
      {
        id: 'b',
        label: 'Sacrifice is noble when freely chosen, never forced as a group calculation.',
        axisValue: 40,
        note: 'Consent-bounded sacrifice',
      },
      {
        id: 'c',
        label: 'Never. Imposing sacrifice on innocent people to benefit others is wrong.',
        axisValue: 95,
        note: 'Strict inviolability',
      },
    ],
  },
  {
    id: 'axl-5',
    axisId: 'axiology',
    tier: 3,
    prompt: 'Two volunteers do the exact same good deed: one wants to help people, the other acts purely from duty. Who is more virtuous?',
    options: [
      {
        id: 'a',
        label: 'Virtue is simply whatever reliable habit leaves the world measurably better off.',
        axisValue: -85,
        note: 'Consequentialist character',
      },
      {
        id: 'b',
        label: 'Virtue aligns practical wisdom with both principle and real-world context.',
        axisValue: 15,
        note: 'Balanced disposition',
      },
      {
        id: 'c',
        label: 'True moral worth shines when goodwill acts from duty itself, not payoff.',
        axisValue: 90,
        note: 'Duty-driven goodwill',
      },
    ],
  },
  {
    id: 'axl-6',
    axisId: 'axiology',
    tier: 3,
    prompt: 'Someone breaks a clear rule recklessly, yet by sheer luck it saves a life. Are they morally off the hook?',
    options: [
      {
        id: 'a',
        label: 'Yes. A clear net positive result redeems breaking a standard rule.',
        axisValue: -90,
        note: 'Result-based redemption',
      },
      {
        id: 'b',
        label: 'Judge actions by both the actor’s intent and predictable downstream impact.',
        axisValue: 0,
        note: 'Dual-factor review',
      },
      {
        id: 'c',
        label: 'No. Good lucky outcomes never erase the breach of a clear moral duty.',
        axisValue: 85,
        note: 'Duty-centered excuse',
      },
    ],
  },
];

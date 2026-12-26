import {QuestionDef} from './models';

/**
 * Governance Chapter — 24 questions (Axes 01–04, 6 each).
 * Tier 1 counts: sovereignty (2), polity (2), jurisprudence (1), penology (1).
 */
export const QUESTIONS_GOVERNANCE: readonly QuestionDef[] = [
  // ── 01. Sovereignty (2 T1, 1 T2, 3 T3) ──────────────────────────────────
  {
    id: 'sov-1',
    axisId: 'sovereignty',
    tier: 1,
    prompt: 'What is sovereignty?',
    options: [
      {
        id: 'a',
        label: 'A fiction that masks voluntary association; no person or institution holds rightful command over another.',
        axisValue: -100,
        note: 'Full rejection of monopolized authority',
      },
      {
        id: 'b',
        label: 'A delegated convenience held by local federations that remain freely revocable by participating members.',
        axisValue: -60,
        note: 'Confederal, revocable sovereignty',
      },
      {
        id: 'c',
        label: 'A limited mandate bounded by constitutional checks and shared between distinct levels of government.',
        axisValue: 10,
        note: 'Divided constitutional sovereignty',
      },
      {
        id: 'd',
        label: 'The undivided legal supremacy required for a state to resolve deadlocks and enforce uniform peace.',
        axisValue: 65,
        note: 'Unitary state supremacy',
      },
      {
        id: 'e',
        label: 'Absolute, indivisible dominion answering to no charter, court, or subordinate body above the sovereign.',
        axisValue: 100,
        note: 'Unbounded sovereign command',
      },
    ],
  },
  {
    id: 'sov-2',
    axisId: 'sovereignty',
    tier: 1,
    prompt: 'What is the state?',
    options: [
      {
        id: 'a',
        label: 'An imposed protection racket that survives solely by monopolizing territory and disabling alternatives.',
        axisValue: -95,
        note: 'Abolitionist view of statehood',
      },
      {
        id: 'b',
        label: 'A temporary coordinating shell that should dissolve into self-governing councils once conflicts mature.',
        axisValue: -55,
        note: 'Transitional minimal coordination',
      },
      {
        id: 'c',
        label: 'A neutral referee tasked with adjudicating disputes and upholding basic shared infrastructure.',
        axisValue: 5,
        note: 'Arbitral state model',
      },
      {
        id: 'd',
        label: 'The permanent guardian of public order whose jurisdiction supersedes every private club or guild.',
        axisValue: 60,
        note: 'Supreme public arbiter',
      },
      {
        id: 'e',
        label: 'The living vessel of collective sovereignty that encompasses and directs all subordinate institutions.',
        axisValue: 98,
        note: 'Integral sovereign state',
      },
      {
        id: 'f',
        label: 'A replaceable service provider competing alongside private courts and mutual societies.',
        axisValue: -75,
        note: 'Polycentric non-monopoly order',
      },
    ],
  },
  {
    id: 'sov-3',
    axisId: 'sovereignty',
    tier: 2,
    prompt: 'What is secession?',
    options: [
      {
        id: 'a',
        label: 'An unrestricted baseline right belonging to every region, town, household, or individual.',
        axisValue: -95,
        note: 'Individual-level exit right',
      },
      {
        id: 'b',
        label: 'A valid remedy available whenever a minority community faces sustained institutional neglect.',
        axisValue: -45,
        note: 'Remedial exit doctrine',
      },
      {
        id: 'c',
        label: 'A constitutional option permissible only through mutual supermajority ratification by both sides.',
        axisValue: 20,
        note: 'Negotiated constitutional exit',
      },
      {
        id: 'd',
        label: 'A forbidden rupture of the indivisible political body that the center is bound to prevent.',
        axisValue: 90,
        note: 'Indissoluble union doctrine',
      },
    ],
  },
  {
    id: 'sov-4',
    axisId: 'sovereignty',
    tier: 3,
    prompt: 'What is citizenship?',
    options: [
      {
        id: 'a',
        label: 'An administrative tag that unjustly divides free persons into rulers, subjects, and outsiders.',
        axisValue: -90,
        note: 'Post-sovereign civic standing',
      },
      {
        id: 'b',
        label: 'Active, revocable membership in a local self-governing commune or mutual network.',
        axisValue: -50,
        note: 'Localist membership',
      },
      {
        id: 'c',
        label: 'A balanced covenant conferring equal legal protections alongside modest civic duties.',
        axisValue: 15,
        note: 'Reciprocal constitutional status',
      },
      {
        id: 'd',
        label: 'A sacred bond of primary allegiance owed unconditionally to the sovereign authority.',
        axisValue: 95,
        note: 'Unconditional civic allegiance',
      },
    ],
  },
  {
    id: 'sov-5',
    axisId: 'sovereignty',
    tier: 3,
    prompt: 'What is emergency power?',
    options: [
      {
        id: 'a',
        label: 'The recurring pretext by which central institutions permanently expand beyond consent.',
        axisValue: -90,
        note: 'Radical suspicion of exception',
      },
      {
        id: 'b',
        label: 'A strictly time-limited delegation subject to immediate recall by ordinary citizens or juries.',
        axisValue: -30,
        note: 'Revocable crisis mandate',
      },
      {
        id: 'c',
        label: 'A codified safety valve supervised continuously by independent courts and legislatures.',
        axisValue: 25,
        note: 'Regulated constitutional exception',
      },
      {
        id: 'd',
        label: 'The defining core of true sovereignty: deciding unilaterally when ordinary rules are suspended.',
        axisValue: 98,
        note: 'Decisionist exception',
      },
    ],
  },
  {
    id: 'sov-6',
    axisId: 'sovereignty',
    tier: 3,
    prompt: 'What is taxation?',
    options: [
      {
        id: 'a',
        label: 'Non-consensual expropriation that no monopoly can legitimately claim over unconsenting people.',
        axisValue: -95,
        note: 'Illegitimate extraction',
      },
      {
        id: 'b',
        label: 'Acceptable only as voluntary dues paid into transparent community pools for shared needs.',
        axisValue: -55,
        note: 'Voluntary pooling',
      },
      {
        id: 'c',
        label: 'A negotiated civic contribution governed strictly by public budgets and open oversight.',
        axisValue: 15,
        note: 'Consent-based public revenue',
      },
      {
        id: 'd',
        label: 'The inherent prerogative of the sovereign to claim whatever resources ensure continuity and strength.',
        axisValue: 90,
        note: 'Absolute fiscal prerogative',
      },
    ],
  },

  // ── 02. Polity (2 T1, 1 T2, 3 T3) ───────────────────────────────────────
  {
    id: 'pol-1',
    axisId: 'polity',
    tier: 1,
    prompt: 'What is representation?',
    options: [
      {
        id: 'a',
        label: 'A distortion of self-rule; persons should vote directly on every policy affecting their lives.',
        axisValue: -95,
        note: 'Unmediated direct participation',
      },
      {
        id: 'b',
        label: 'Strictly bound delegates who carry fixed instructions and face instant recall if they diverge.',
        axisValue: -65,
        note: 'Imperative mandate',
      },
      {
        id: 'c',
        label: 'Randomly selected citizens rotating through short terms to mirror the whole population.',
        axisValue: -40,
        note: 'Sortition-based body',
      },
      {
        id: 'd',
        label: 'Elected trustees exercising independent judgment while periodically answering to the electorate.',
        axisValue: -5,
        note: 'Trustee representative republic',
      },
      {
        id: 'e',
        label: 'A meritocratic council of vetted specialists insulated from short-term electoral swings.',
        axisValue: 60,
        note: 'Insulated specialist rule',
      },
      {
        id: 'f',
        label: 'An unnecessary detour from unified leadership; one accountable ruler embodies decisive will.',
        axisValue: 98,
        note: 'Singular executive embodiment',
      },
    ],
  },
  {
    id: 'pol-2',
    axisId: 'polity',
    tier: 1,
    prompt: 'What is consent?',
    options: [
      {
        id: 'a',
        label: 'Active, unanimous agreement reached through open deliberation without silencing dissenters.',
        axisValue: -90,
        note: 'Consensus deliberation',
      },
      {
        id: 'b',
        label: 'Clear majority endorsement expressed through frequent, accessible referenda and assemblies.',
        axisValue: -55,
        note: 'Majoritarian assent',
      },
      {
        id: 'c',
        label: 'Periodic elections guaranteeing peaceful turnover among competing constitutional coalitions.',
        axisValue: -10,
        note: 'Competitive electoral consent',
      },
      {
        id: 'd',
        label: 'Tacit acceptance inferred from stability, prosperity, and continuity of civic life.',
        axisValue: 60,
        note: 'Performance-based legitimacy',
      },
      {
        id: 'e',
        label: 'Irrelevant to rightful rule; competence and historic mandate supersede popular approval.',
        axisValue: 98,
        note: 'Non-electoral mandate',
      },
    ],
  },
  {
    id: 'pol-3',
    axisId: 'polity',
    tier: 2,
    prompt: 'What is opposition?',
    options: [
      {
        id: 'a',
        label: 'The vital engine of self-government; every faction must hold equal platforms to contest power.',
        axisValue: -85,
        note: 'Pluralistic democratic contest',
      },
      {
        id: 'b',
        label: 'A loyal counterweight that critiques policy within shared constitutional procedures.',
        axisValue: -20,
        note: 'Loyal parliamentary opposition',
      },
      {
        id: 'c',
        label: 'Internal policy debate restricted to vetted state organs to prevent public polarization.',
        axisValue: 55,
        note: 'Intra-elite deliberation',
      },
      {
        id: 'd',
        label: 'Factional subversion that fractures decisiveness and weakens unified executive authority.',
        axisValue: 98,
        note: 'Rejection of organized opposition',
      },
    ],
  },
  {
    id: 'pol-4',
    axisId: 'polity',
    tier: 3,
    prompt: 'What is a constitution?',
    options: [
      {
        id: 'a',
        label: 'A living agreement open to continuous revision by popular assemblies whenever needs shift.',
        axisValue: -80,
        note: 'Popular constituent sovereignty',
      },
      {
        id: 'b',
        label: 'A balanced charter designed to distribute authority across elected and independent branches.',
        axisValue: -10,
        note: 'Mixed balanced charter',
      },
      {
        id: 'c',
        label: 'An administrative operating manual secondary to executive prerogative in moments of urgency.',
        axisValue: 65,
        note: 'Executive-subordinate charter',
      },
      {
        id: 'd',
        label: 'An artificial fetter that paralyzes unified rule and denies a single leader full responsibility.',
        axisValue: 95,
        note: 'Unfettered single rule',
      },
    ],
  },
  {
    id: 'pol-5',
    axisId: 'polity',
    tier: 3,
    prompt: 'What is public office?',
    options: [
      {
        id: 'a',
        label: 'A temporary civic duty assigned by lot so no professional governing class can crystallize.',
        axisValue: -90,
        note: 'Anti-professional rotation',
      },
      {
        id: 'b',
        label: 'A competitive mandate earned openly through periodic universal suffrage.',
        axisValue: -35,
        note: 'Electoral mandate',
      },
      {
        id: 'c',
        label: 'A lifetime civil service earned via rigorous examination and institutional seniority.',
        axisValue: 45,
        note: 'Mandarin/technocratic office',
      },
      {
        id: 'd',
        label: 'A personal trust bestowed solely by the head of state to carry out unified vision.',
        axisValue: 92,
        note: 'Personal sovereign appointment',
      },
    ],
  },
  {
    id: 'pol-6',
    axisId: 'polity',
    tier: 3,
    prompt: 'What is a referendum?',
    options: [
      {
        id: 'a',
        label: 'The purest instrument of political clarity, directly translating public will into law.',
        axisValue: -95,
        note: 'Direct plebiscitary rule',
      },
      {
        id: 'b',
        label: 'A helpful check reserved for major constitutional amendments alongside representative rule.',
        axisValue: -30,
        note: 'Selective direct check',
      },
      {
        id: 'c',
        label: 'A blunt instrument poorly suited to intricate trade-offs requiring sustained specialist deliberation.',
        axisValue: 45,
        note: 'Skeptical of mass votes',
      },
      {
        id: 'd',
        label: 'Useful only as an occasional acclamation ratifying decisions already settled by leadership.',
        axisValue: 90,
        note: 'Confirming plebiscite only',
      },
    ],
  },

  // ── 03. Jurisprudence (1 T1, 2 T2, 3 T3) ────────────────────────────────
  {
    id: 'jur-1',
    axisId: 'jurisprudence',
    tier: 1,
    prompt: 'What is law?',
    options: [
      {
        id: 'a',
        label: 'An objective moral order rooted in reason or nature; an unjust statute is not true law.',
        axisValue: -95,
        note: 'Classical natural law thesis',
      },
      {
        id: 'b',
        label: 'Living custom and shared conscience refined organically through centuries of dispute.',
        axisValue: -55,
        note: 'Customary jurisprudence',
      },
      {
        id: 'c',
        label: 'A framework balancing enacted text with broad principles of fairness and integrity.',
        axisValue: 0,
        note: 'Interpretive synthesis',
      },
      {
        id: 'd',
        label: 'Whatever rule has been validly enacted through recognized institutional authority.',
        axisValue: 75,
        note: 'Inclusive legal positivism',
      },
      {
        id: 'e',
        label: 'Pure sovereign command backed by effective enforcement, wholly separable from morality.',
        axisValue: 100,
        note: 'Strict command positivism',
      },
    ],
  },
  {
    id: 'jur-2',
    axisId: 'jurisprudence',
    tier: 2,
    prompt: 'What is a judge?',
    options: [
      {
        id: 'a',
        label: 'A seeker of substantive equity empowered to set aside statutes that violate fundamental justice.',
        axisValue: -85,
        note: 'Natural-equity adjudication',
      },
      {
        id: 'b',
        label: 'A custodian of evolving common-law precedent adapting principle to concrete facts.',
        axisValue: -35,
        note: 'Common-law reasoning',
      },
      {
        id: 'c',
        label: 'A disciplined interpreter strictly bound to the plain public text of enacted statutes.',
        axisValue: 60,
        note: 'Textualist adjudication',
      },
      {
        id: 'd',
        label: 'An administrative officer applying clear legislative code without injecting personal morality.',
        axisValue: 95,
        note: 'Formalist statutory execution',
      },
    ],
  },
  {
    id: 'jur-3',
    axisId: 'jurisprudence',
    tier: 2,
    prompt: 'What is a right?',
    options: [
      {
        id: 'a',
        label: 'An inherent entitlement possessed by nature prior to any charter, court, or government.',
        axisValue: -95,
        note: 'Pre-political natural right',
      },
      {
        id: 'b',
        label: 'A moral claim justified by practical necessity that statutes are obliged to recognize.',
        axisValue: -45,
        note: 'Morally grounded claim',
      },
      {
        id: 'c',
        label: 'A legally enforceable privilege that exists only where codified and backed by a tribunal.',
        axisValue: 80,
        note: 'Posited statutory right',
      },
    ],
  },
  {
    id: 'jur-4',
    axisId: 'jurisprudence',
    tier: 3,
    prompt: 'What is civil disobedience?',
    options: [
      {
        id: 'a',
        label: 'A moral duty required whenever enacted decree contradicts higher natural justice.',
        axisValue: -90,
        note: 'Obligatory higher-law defiance',
      },
      {
        id: 'b',
        label: 'A conscientious appeal meant to awaken lawmakers while respecting legal accountability.',
        axisValue: -20,
        note: 'Communicative dissent',
      },
      {
        id: 'c',
        label: 'Unlawful defiance that remains legally punishable regardless of the actor’s moral sincerity.',
        axisValue: 85,
        note: 'Strict validity of statute',
      },
    ],
  },
  {
    id: 'jur-5',
    axisId: 'jurisprudence',
    tier: 3,
    prompt: 'What is precedent?',
    options: [
      {
        id: 'a',
        label: 'Accumulated practical reason reflecting enduring truths discovered across generations.',
        axisValue: -70,
        note: 'Organic customary reason',
      },
      {
        id: 'b',
        label: 'A helpful default guide whenever prior rulings remain morally defensible.',
        axisValue: -15,
        note: 'Conditional precedent',
      },
      {
        id: 'c',
        label: 'A procedural anchor useful only to the extent enacted statutes leave gaps open.',
        axisValue: 50,
        note: 'Secondary to code',
      },
      {
        id: 'd',
        label: 'Informal drift that should yield immediately whenever a fresh explicit statute is issued.',
        axisValue: 92,
        note: 'Primacy of formal code',
      },
    ],
  },
  {
    id: 'jur-6',
    axisId: 'jurisprudence',
    tier: 3,
    prompt: 'What is a legal loophole?',
    options: [
      {
        id: 'a',
        label: 'Proof that written formulas always fall short of unwritten fairness and intent.',
        axisValue: -85,
        note: 'Spirit over letter',
      },
      {
        id: 'b',
        label: 'An interpretive failure courts should close using underlying ethical purpose.',
        axisValue: -40,
        note: 'Purposive construction',
      },
      {
        id: 'c',
        label: 'Permissible space; what the enacted text does not prohibit remains strictly lawful.',
        axisValue: 80,
        note: 'Strict legality boundary',
      },
    ],
  },

  // ── 04. Penology (1 T1, 2 T2, 3 T3) ─────────────────────────────────────
  {
    id: 'pen-1',
    axisId: 'penology',
    tier: 1,
    prompt: 'What is punishment?',
    options: [
      {
        id: 'a',
        label: 'A harmful replication of violence that fails to heal victims or address root causes.',
        axisValue: -100,
        note: 'Pure penal abolitionism',
      },
      {
        id: 'b',
        label: 'A crude substitute for mediated accountability, restitution, and social reintegration.',
        axisValue: -60,
        note: 'Restorative priority',
      },
      {
        id: 'c',
        label: 'A protective measure aimed strictly at incapacitation and practical deterrence.',
        axisValue: 5,
        note: 'Preventive containment',
      },
      {
        id: 'd',
        label: 'A proportionate censure owed publicly so moral balance and victim dignity are affirmed.',
        axisValue: 65,
        note: 'Expressive proportion',
      },
      {
        id: 'e',
        label: 'The categorical moral repayment required by justice itself regardless of future outcomes.',
        axisValue: 100,
        note: 'Strict desert retribution',
      },
    ],
  },
  {
    id: 'pen-2',
    axisId: 'penology',
    tier: 2,
    prompt: 'What is a prison?',
    options: [
      {
        id: 'a',
        label: 'An obsolete institution of systemic harm that should be dismantled completely.',
        axisValue: -100,
        note: 'Carceral abolition',
      },
      {
        id: 'b',
        label: 'A last-resort clinical sanctuary for the small minority posing active physical danger.',
        axisValue: -35,
        note: 'Therapeutic containment',
      },
      {
        id: 'c',
        label: 'A structured facility balancing confinement, skill rehabilitation, and accountability.',
        axisValue: 20,
        note: 'Hybrid correctionalism',
      },
      {
        id: 'd',
        label: 'An indispensable instrument of just desert, removing liberty in proportion to harm.',
        axisValue: 85,
        note: 'Just-desert incarceration',
      },
    ],
  },
  {
    id: 'pen-3',
    axisId: 'penology',
    tier: 2,
    prompt: 'What is forgiveness?',
    options: [
      {
        id: 'a',
        label: 'The highest civic virtue, dissolving debt so community life can resume without scars.',
        axisValue: -85,
        note: 'Restorative release',
      },
      {
        id: 'b',
        label: 'A private choice offered by victims after truthful confession and tangible repair.',
        axisValue: -20,
        note: 'Conditional repair',
      },
      {
        id: 'c',
        label: 'A personal sentiment that must never cancel the public requirement of proportionate penalty.',
        axisValue: 80,
        note: 'Public desert preserved',
      },
    ],
  },
  {
    id: 'pen-4',
    axisId: 'penology',
    tier: 3,
    prompt: 'What is crime?',
    options: [
      {
        id: 'a',
        label: 'Primarily a symptom of social deprivation and fractured bonds requiring care rather than blame.',
        axisValue: -85,
        note: 'Structural etiology',
      },
      {
        id: 'b',
        label: 'A breach of interpersonal trust between neighbors best resolved directly between parties.',
        axisValue: -45,
        note: 'Conflict as relational harm',
      },
      {
        id: 'c',
        label: 'A culpable choice made by a moral agent that warrants fair, proportionate sanction.',
        axisValue: 80,
        note: 'Moral culpability model',
      },
    ],
  },
  {
    id: 'pen-5',
    axisId: 'penology',
    tier: 3,
    prompt: 'What is mercy?',
    options: [
      {
        id: 'a',
        label: 'The constant horizon of justice; reducing harm always takes precedence over inflicting pain.',
        axisValue: -80,
        note: 'Mercy as baseline',
      },
      {
        id: 'b',
        label: 'A rare discretionary grace reserved for extraordinary remorse or mitigating circumstances.',
        axisValue: 20,
        note: 'Bounded mitigation',
      },
      {
        id: 'c',
        label: 'An inconsistency that undermines equal desert when applied to serious culpable offenses.',
        axisValue: 85,
        note: 'Strict parity of penalty',
      },
    ],
  },
  {
    id: 'pen-6',
    axisId: 'penology',
    tier: 3,
    prompt: 'What is deterrence?',
    options: [
      {
        id: 'a',
        label: 'An unproven rationale used to justify escalating cruelty against vulnerable populations.',
        axisValue: -80,
        note: 'Critique of punitive deterrence',
      },
      {
        id: 'b',
        label: 'A pragmatic side benefit achieved best through certainty of community response, not harshness.',
        axisValue: -10,
        note: 'Certainty over severity',
      },
      {
        id: 'c',
        label: 'A necessary warning reinforcing that severe violations carry unmistakably severe costs.',
        axisValue: 80,
        note: 'Exemplary severity',
      },
    ],
  },
];

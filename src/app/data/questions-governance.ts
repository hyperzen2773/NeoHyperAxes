import {QuestionDef} from './models';

/**
 * Governance Chapter - 24 questions (Axes 01-04, 6 each) in 4+5 Concrete Scenario + Thesis Stance style.
 * Tier 1 counts: sovereignty (2), polity (2), jurisprudence (1), penology (1).
 */
export const QUESTIONS_GOVERNANCE: readonly QuestionDef[] = [
  // ── 01. Sovereignty (2 T1, 1 T2, 3 T3) ──────────────────────────────────
  {
    id: 'sov-1',
    axisId: 'sovereignty',
    tier: 1,
    prompt: 'A town refuses to enforce a new national law. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'No state ever holds rightful command over an unwilling person.',
        axisValue: -100,
        note: 'Full rejection of monopolized authority',
      },
      {
        id: 'b',
        label: 'Local federations delegate power and keep the right to revoke it.',
        axisValue: -60,
        note: 'Confederal, revocable sovereignty',
      },
      {
        id: 'c',
        label: 'Power stays legitimate only when split and checked by a constitution.',
        axisValue: 10,
        note: 'Divided constitutional sovereignty',
      },
      {
        id: 'd',
        label: 'National law must prevail so uniform peace holds across the country.',
        axisValue: 65,
        note: 'Unitary state supremacy',
      },
      {
        id: 'e',
        label: 'One undivided sovereign stands above every court, charter, and town.',
        axisValue: 100,
        note: 'Unbounded sovereign command',
      },
    ],
  },
  {
    id: 'sov-2',
    axisId: 'sovereignty',
    tier: 1,
    prompt: 'Two regions dispute water rights without a clear treaty. How should order work?',
    options: [
      {
        id: 'a',
        label: 'States survive only as forced monopolies and should disappear entirely.',
        axisValue: -95,
        note: 'Abolitionist view of statehood',
      },
      {
        id: 'b',
        label: 'Self-governing councils should coordinate directly and dissolve central power.',
        axisValue: -55,
        note: 'Transitional minimal coordination',
      },
      {
        id: 'c',
        label: 'Government should act only as a neutral referee for disputes and shared roads.',
        axisValue: 5,
        note: 'Arbitral state model',
      },
      {
        id: 'd',
        label: 'Public courts must outrank every private club or local guild.',
        axisValue: 60,
        note: 'Supreme public arbiter',
      },
      {
        id: 'e',
        label: 'One integral sovereign state should unify and direct all lower bodies.',
        axisValue: 98,
        note: 'Integral sovereign state',
      },
      {
        id: 'f',
        label: 'Competing courts and mutual societies should replace any single state monopoly.',
        axisValue: -75,
        note: 'Polycentric non-monopoly order',
      },
    ],
  },
  {
    id: 'sov-3',
    axisId: 'sovereignty',
    tier: 2,
    prompt: 'A border province votes peacefully to split off and govern itself. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Every region, town, or household holds an unconditional right to exit.',
        axisValue: -95,
        note: 'Individual-level exit right',
      },
      {
        id: 'b',
        label: 'Communities may secede whenever central rule neglects or mistreats them.',
        axisValue: -45,
        note: 'Remedial exit doctrine',
      },
      {
        id: 'c',
        label: 'Separation is valid only when both sides ratify it by supermajority.',
        axisValue: 20,
        note: 'Negotiated constitutional exit',
      },
      {
        id: 'd',
        label: 'The nation is indivisible and the center must stop any breakup.',
        axisValue: 90,
        note: 'Indissoluble union doctrine',
      },
    ],
  },
  {
    id: 'sov-4',
    axisId: 'sovereignty',
    tier: 3,
    prompt: 'Officials debate replacing national passports with local commune memberships. What makes sense?',
    options: [
      {
        id: 'a',
        label: 'Citizenship labels unjustly divide free people into rulers and subjects.',
        axisValue: -90,
        note: 'Post-sovereign civic standing',
      },
      {
        id: 'b',
        label: 'Belonging should be active, local, and freely revocable by the member.',
        axisValue: -50,
        note: 'Localist membership',
      },
      {
        id: 'c',
        label: 'Citizenship works best as a fair pact trading equal rights for modest duties.',
        axisValue: 15,
        note: 'Reciprocal constitutional status',
      },
      {
        id: 'd',
        label: 'Citizens owe primary, unbreakable allegiance to their sovereign state.',
        axisValue: 95,
        note: 'Unconditional civic allegiance',
      },
    ],
  },
  {
    id: 'sov-5',
    axisId: 'sovereignty',
    tier: 3,
    prompt: 'During a severe crisis, leaders ask to suspend normal courts for six months. How do you react?',
    options: [
      {
        id: 'a',
        label: 'Emergency powers are always a pretext for permanent rule without consent.',
        axisValue: -90,
        note: 'Radical suspicion of exception',
      },
      {
        id: 'b',
        label: 'Any crisis grant must stay brief and face instant recall by citizens or juries.',
        axisValue: -30,
        note: 'Revocable crisis mandate',
      },
      {
        id: 'c',
        label: 'Emergency rules are safe only under continuous court and legislative oversight.',
        axisValue: 25,
        note: 'Regulated constitutional exception',
      },
      {
        id: 'd',
        label: 'True sovereignty means deciding unilaterally when ordinary laws stop applying.',
        axisValue: 98,
        note: 'Decisionist exception',
      },
    ],
  },
  {
    id: 'sov-6',
    axisId: 'sovereignty',
    tier: 3,
    prompt: 'A resident refuses to pay general taxes while offering to fund local services directly. What holds?',
    options: [
      {
        id: 'a',
        label: 'Mandatory taxation is forced taking that no monopoly may impose.',
        axisValue: -95,
        note: 'Illegitimate extraction',
      },
      {
        id: 'b',
        label: 'Contributions are rightful only as voluntary dues into transparent local pools.',
        axisValue: -55,
        note: 'Voluntary pooling',
      },
      {
        id: 'c',
        label: 'Taxes are legitimate when approved openly through public budgets and audits.',
        axisValue: 15,
        note: 'Consent-based public revenue',
      },
      {
        id: 'd',
        label: 'The sovereign may claim whatever resources keep the state strong and intact.',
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
    prompt: 'A country is designing how laws get passed each year. Which model fits best?',
    options: [
      {
        id: 'a',
        label: 'Citizens should vote directly on every policy that affects their lives.',
        axisValue: -95,
        note: 'Unmediated direct participation',
      },
      {
        id: 'b',
        label: 'Delegates must follow strict voter instructions or face instant recall.',
        axisValue: -65,
        note: 'Imperative mandate',
      },
      {
        id: 'c',
        label: 'Randomly chosen citizens should rotate through short terms to mirror the public.',
        axisValue: -40,
        note: 'Sortition-based body',
      },
      {
        id: 'd',
        label: 'Elected representatives should use independent judgment between regular votes.',
        axisValue: -5,
        note: 'Trustee representative republic',
      },
      {
        id: 'e',
        label: 'Vetted specialists should govern free from short-term election pressure.',
        axisValue: 60,
        note: 'Insulated specialist rule',
      },
      {
        id: 'f',
        label: 'One decisive leader should embody the national will without legislative gridlock.',
        axisValue: 98,
        note: 'Singular executive embodiment',
      },
    ],
  },
  {
    id: 'pol-2',
    axisId: 'polity',
    tier: 1,
    prompt: 'A major policy passes despite heated public protests. When is rule legitimate?',
    options: [
      {
        id: 'a',
        label: 'Only when open discussion wins broad consensus without silencing minorities.',
        axisValue: -90,
        note: 'Consensus deliberation',
      },
      {
        id: 'b',
        label: 'Whenever a clear majority backs it through direct assemblies or referenda.',
        axisValue: -55,
        note: 'Majoritarian assent',
      },
      {
        id: 'c',
        label: 'So long as regular elections allow peaceful turnover between rival coalitions.',
        axisValue: -10,
        note: 'Competitive electoral consent',
      },
      {
        id: 'd',
        label: 'Whenever the government delivers steady order, safety, and rising prosperity.',
        axisValue: 60,
        note: 'Performance-based legitimacy',
      },
      {
        id: 'e',
        label: 'Competence and historic mission matter more than popular voting approval.',
        axisValue: 98,
        note: 'Non-electoral mandate',
      },
    ],
  },
  {
    id: 'pol-3',
    axisId: 'polity',
    tier: 2,
    prompt: 'Opposition parties launch a fierce campaign to unseat the ruling coalition. How do you view this?',
    options: [
      {
        id: 'a',
        label: 'Every faction needs equal freedom to contest power; rivalry keeps rule honest.',
        axisValue: -85,
        note: 'Pluralistic democratic contest',
      },
      {
        id: 'b',
        label: 'A loyal opposition strengthens policy as long as everyone follows shared rules.',
        axisValue: -20,
        note: 'Loyal parliamentary opposition',
      },
      {
        id: 'c',
        label: 'Policy debate belongs inside vetted state councils to avoid public division.',
        axisValue: 55,
        note: 'Intra-elite deliberation',
      },
      {
        id: 'd',
        label: 'Organized rival factions fracture unity and paralyze decisive leadership.',
        axisValue: 98,
        note: 'Rejection of organized opposition',
      },
    ],
  },
  {
    id: 'pol-4',
    axisId: 'polity',
    tier: 3,
    prompt: 'A century-old constitution blocks popular reforms backed by 70% of voters. What should happen?',
    options: [
      {
        id: 'a',
        label: 'Popular assemblies should rewrite the charter whenever living needs shift.',
        axisValue: -80,
        note: 'Popular constituent sovereignty',
      },
      {
        id: 'b',
        label: 'A balanced constitution should restrain sudden majorities and split branch power.',
        axisValue: -10,
        note: 'Mixed balanced charter',
      },
      {
        id: 'c',
        label: 'Written charters are guidelines that executive leaders may override in urgency.',
        axisValue: 65,
        note: 'Executive-subordinate charter',
      },
      {
        id: 'd',
        label: 'Rigid charters fetter unified leadership and dilute clear responsibility.',
        axisValue: 95,
        note: 'Unfettered single rule',
      },
    ],
  },
  {
    id: 'pol-5',
    axisId: 'polity',
    tier: 3,
    prompt: 'Career politicians have held the top ministries for thirty years. How should public office work?',
    options: [
      {
        id: 'a',
        label: 'Citizens chosen by lot should rotate through office so no ruling class forms.',
        axisValue: -90,
        note: 'Anti-professional rotation',
      },
      {
        id: 'b',
        label: 'Public offices should stay open to anyone winning fair universal elections.',
        axisValue: -35,
        note: 'Electoral mandate',
      },
      {
        id: 'c',
        label: 'Senior posts should go to career civil servants who pass strict merit exams.',
        axisValue: 45,
        note: 'Mandarin/technocratic office',
      },
      {
        id: 'd',
        label: 'Key ministers should serve purely by personal appointment from the head of state.',
        axisValue: 92,
        note: 'Personal sovereign appointment',
      },
    ],
  },
  {
    id: 'pol-6',
    axisId: 'polity',
    tier: 3,
    prompt: 'Voters petition to put a complex tax overhaul on a national ballot. Should it go to a vote?',
    options: [
      {
        id: 'a',
        label: 'Yes. Direct referenda turn public will into law without distortion.',
        axisValue: -95,
        note: 'Direct plebiscitary rule',
      },
      {
        id: 'b',
        label: 'Use referenda for constitutional shifts, leaving technical laws to parliaments.',
        axisValue: -30,
        note: 'Selective direct check',
      },
      {
        id: 'c',
        label: 'Mass ballots are poorly suited to intricate trade-offs needing specialist study.',
        axisValue: 45,
        note: 'Skeptical of mass votes',
      },
      {
        id: 'd',
        label: 'Popular votes work best only to ratify choices leadership has already made.',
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
    prompt: 'A parliament passes a clear, valid statute that strips an innocent group of basic rights. Is it law?',
    options: [
      {
        id: 'a',
        label: 'No. An unjust decree violates higher moral order and is not true law.',
        axisValue: -95,
        note: 'Classical natural law thesis',
      },
      {
        id: 'b',
        label: 'Real law grows from lived custom and shared conscience, not sudden decrees.',
        axisValue: -55,
        note: 'Customary jurisprudence',
      },
      {
        id: 'c',
        label: 'Law blends enacted rules with deep principles of fairness and integrity.',
        axisValue: 0,
        note: 'Interpretive synthesis',
      },
      {
        id: 'd',
        label: 'Yes, legally. Any rule passed through valid institutions counts as binding law.',
        axisValue: 75,
        note: 'Inclusive legal positivism',
      },
      {
        id: 'e',
        label: 'Law is purely whatever the enforcing sovereign commands, apart from morality.',
        axisValue: 100,
        note: 'Strict command positivism',
      },
    ],
  },
  {
    id: 'jur-2',
    axisId: 'jurisprudence',
    tier: 2,
    prompt: 'A judge sees that applying a law word-for-word will produce a cruel result. What should the judge do?',
    options: [
      {
        id: 'a',
        label: 'Set the statute aside; substantive justice always outranks written text.',
        axisValue: -85,
        note: 'Natural-equity adjudication',
      },
      {
        id: 'b',
        label: 'Adapt common-law precedent so fairness fits the concrete facts of the case.',
        axisValue: -35,
        note: 'Common-law reasoning',
      },
      {
        id: 'c',
        label: 'Enforce the plain enacted text as written; lawmakers must fix bad laws.',
        axisValue: 60,
        note: 'Textualist adjudication',
      },
      {
        id: 'd',
        label: 'Apply the legislative code strictly without adding personal moral judgment.',
        axisValue: 95,
        note: 'Formalist statutory execution',
      },
    ],
  },
  {
    id: 'jur-3',
    axisId: 'jurisprudence',
    tier: 2,
    prompt: 'A constitution is silent on bodily privacy and free speech. Do people still hold those rights?',
    options: [
      {
        id: 'a',
        label: 'Yes. Inherent rights exist by nature before any charter or court writes them.',
        axisValue: -95,
        note: 'Pre-political natural right',
      },
      {
        id: 'b',
        label: 'Yes, as moral claims grounded in practical human dignity that laws owe us.',
        axisValue: -45,
        note: 'Morally grounded claim',
      },
      {
        id: 'c',
        label: 'Rights exist only when written into law and backed by a real court.',
        axisValue: 80,
        note: 'Posited statutory right',
      },
    ],
  },
  {
    id: 'jur-4',
    axisId: 'jurisprudence',
    tier: 3,
    prompt: 'Citizens peacefully break a valid law they believe violates basic justice. How should society judge them?',
    options: [
      {
        id: 'a',
        label: 'Breaking an unjust decree is a moral duty owed to higher justice.',
        axisValue: -90,
        note: 'Obligatory higher-law defiance',
      },
      {
        id: 'b',
        label: 'Open dissent is honorable when actors accept legal review to awaken conscience.',
        axisValue: -20,
        note: 'Communicative dissent',
      },
      {
        id: 'c',
        label: 'Sincere motives do not erase guilt; breaking valid statutes remains punishable.',
        axisValue: 85,
        note: 'Strict validity of statute',
      },
    ],
  },
  {
    id: 'jur-5',
    axisId: 'jurisprudence',
    tier: 3,
    prompt: 'A new legislative code contradicts two hundred years of court tradition. Which wins?',
    options: [
      {
        id: 'a',
        label: 'Long-tested precedent wins; custom preserves wisdom no statute can match.',
        axisValue: -70,
        note: 'Organic customary reason',
      },
      {
        id: 'b',
        label: 'Keep precedent as the default guide whenever past rulings stay morally sound.',
        axisValue: -15,
        note: 'Conditional precedent',
      },
      {
        id: 'c',
        label: 'Use precedent only to fill gaps where enacted statutes are silent.',
        axisValue: 50,
        note: 'Secondary to code',
      },
      {
        id: 'd',
        label: 'Fresh explicit statutes sweep aside informal precedent immediately.',
        axisValue: 92,
        note: 'Primacy of formal code',
      },
    ],
  },
  {
    id: 'jur-6',
    axisId: 'jurisprudence',
    tier: 3,
    prompt: 'A clever trader exploits a gap in tax law that clearly defeats the law’s spirit. Should courts block it?',
    options: [
      {
        id: 'a',
        label: 'Yes. Written formulas always fall short of unwritten fairness and intent.',
        axisValue: -85,
        note: 'Spirit over letter',
      },
      {
        id: 'b',
        label: 'Courts should close loopholes by reading statutes through their ethical aim.',
        axisValue: -40,
        note: 'Purposive construction',
      },
      {
        id: 'c',
        label: 'No. Whatever the written text fails to forbid stays strictly lawful.',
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
    prompt: 'Someone commits a serious non-violent offense and shows genuine remorse. What should justice aim for?',
    options: [
      {
        id: 'a',
        label: 'Punishment merely repeats harm without healing victims or fixing root causes.',
        axisValue: -100,
        note: 'Pure penal abolitionism',
      },
      {
        id: 'b',
        label: 'Mediated repair, restitution, and reintegration matter far more than penalties.',
        axisValue: -60,
        note: 'Restorative priority',
      },
      {
        id: 'c',
        label: 'Sanctions should focus calmly on protecting the public and deterring repeat acts.',
        axisValue: 5,
        note: 'Preventive containment',
      },
      {
        id: 'd',
        label: 'Proportionate punishment is owed publicly to affirm the victim’s dignity.',
        axisValue: 65,
        note: 'Expressive proportion',
      },
      {
        id: 'e',
        label: 'Justice categorically demands proportional repayment regardless of future outcomes.',
        axisValue: 100,
        note: 'Strict desert retribution',
      },
    ],
  },
  {
    id: 'pen-2',
    axisId: 'penology',
    tier: 2,
    prompt: 'A city debates whether to build new prisons or close existing ones. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Prisons are engines of systemic harm and should be dismantled altogether.',
        axisValue: -100,
        note: 'Carceral abolition',
      },
      {
        id: 'b',
        label: 'Keep small clinical sanctuaries only for the few people posing active danger.',
        axisValue: -35,
        note: 'Therapeutic containment',
      },
      {
        id: 'c',
        label: 'Run structured facilities that pair confinement with job training and repair.',
        axisValue: 20,
        note: 'Hybrid correctionalism',
      },
      {
        id: 'd',
        label: 'Incarceration remains indispensable to remove liberty in proportion to harm.',
        axisValue: 85,
        note: 'Just-desert incarceration',
      },
    ],
  },
  {
    id: 'pen-3',
    axisId: 'penology',
    tier: 2,
    prompt: 'A victim openly forgives an offender after sincere confession. Should the court drop the sentence?',
    options: [
      {
        id: 'a',
        label: 'Yes. Forgiveness dissolves moral debt so community life can heal cleanly.',
        axisValue: -85,
        note: 'Restorative release',
      },
      {
        id: 'b',
        label: 'Only after tangible repair and genuine accountability to the harmed person.',
        axisValue: -20,
        note: 'Conditional repair',
      },
      {
        id: 'c',
        label: 'No. Private forgiveness cannot cancel the public duty of proportional penalty.',
        axisValue: 80,
        note: 'Public desert preserved',
      },
    ],
  },
  {
    id: 'pen-4',
    axisId: 'penology',
    tier: 3,
    prompt: 'Crime surges in an impoverished district. How should society understand the root problem?',
    options: [
      {
        id: 'a',
        label: 'Crime stems chiefly from deprivation and broken support, requiring care over blame.',
        axisValue: -85,
        note: 'Structural etiology',
      },
      {
        id: 'b',
        label: 'Offenses are broken neighborly trust best settled directly between parties.',
        axisValue: -45,
        note: 'Conflict as relational harm',
      },
      {
        id: 'c',
        label: 'Individuals make culpable moral choices and earn proportionate personal sanctions.',
        axisValue: 80,
        note: 'Moral culpability model',
      },
    ],
  },
  {
    id: 'pen-5',
    axisId: 'penology',
    tier: 3,
    prompt: 'A judge considers reducing a mandatory sentence out of mercy. When is leniency rightful?',
    options: [
      {
        id: 'a',
        label: 'Always favor reducing suffering; mercy sits at the true heart of justice.',
        axisValue: -80,
        note: 'Mercy as baseline',
      },
      {
        id: 'b',
        label: 'Reserve mercy for rare mitigating facts or extraordinary proven remorse.',
        axisValue: 20,
        note: 'Bounded mitigation',
      },
      {
        id: 'c',
        label: 'Discretionary leniency breaks equal justice when applied to serious offenses.',
        axisValue: 85,
        note: 'Strict parity of penalty',
      },
    ],
  },
  {
    id: 'pen-6',
    axisId: 'penology',
    tier: 3,
    prompt: 'Lawmakers propose harsher sentences specifically to scare off future offenders. Do you support this?',
    options: [
      {
        id: 'a',
        label: 'No. Harsh example-setting breeds cruelty without solving underlying harm.',
        axisValue: -80,
        note: 'Critique of punitive deterrence',
      },
      {
        id: 'b',
        label: 'Certain, swift community response deters far better than brutal sentences.',
        axisValue: -10,
        note: 'Certainty over severity',
      },
      {
        id: 'c',
        label: 'Yes. Severe violations must carry unmistakably severe costs to deter others.',
        axisValue: 80,
        note: 'Exemplary severity',
      },
    ],
  },
];

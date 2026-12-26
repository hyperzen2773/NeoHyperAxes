import {QuestionDef} from './models';

/**
 * Economy Chapter — 24 questions (Axes 05–08, 6 each).
 * Tier 1 counts: property (2), allocation (2), distribution (2), labor (1).
 */
export const QUESTIONS_ECONOMY: readonly QuestionDef[] = [
  // ── 05. Property (2 T1, 1 T2, 3 T3) ─────────────────────────────────────
  {
    id: 'prp-1',
    axisId: 'property',
    tier: 1,
    prompt: 'What is property?',
    options: [
      {
        id: 'a',
        label: 'An artificial enclosure that deprives everyone else of shared access to what no one created alone.',
        axisValue: -100,
        note: 'Abolition of private exclusion',
      },
      {
        id: 'b',
        label: 'Legitimate strictly for personal use items; productive tools and land belong to the commons.',
        axisValue: -65,
        note: 'Personal vs productive distinction',
      },
      {
        id: 'c',
        label: 'A conditional social license tied to responsible stewardship and shared public obligations.',
        axisValue: -10,
        note: 'Social-function property',
      },
      {
        id: 'd',
        label: 'A core legal institution securing long-term investment, bounded only by narrow public rules.',
        axisValue: 55,
        note: 'Regulated private title',
      },
      {
        id: 'e',
        label: 'An absolute extension of self-ownership granting unconditional rights to use, trade, or exclude.',
        axisValue: 100,
        note: 'Unconditional exclusive title',
      },
    ],
  },
  {
    id: 'prp-2',
    axisId: 'property',
    tier: 1,
    prompt: 'What is land?',
    options: [
      {
        id: 'a',
        label: 'The indivisible commons of living generations; private deeds to soil are fundamentally invalid.',
        axisValue: -95,
        note: 'Inalienable common land',
      },
      {
        id: 'b',
        label: 'Held in public trust whose unimproved rental value belongs to the entire community.',
        axisValue: -50,
        note: 'Public ground-rent trust',
      },
      {
        id: 'c',
        label: 'Widely distributable private plots tied to occupancy and direct family stewardship.',
        axisValue: 20,
        note: 'Widespread occupancy title',
      },
      {
        id: 'd',
        label: 'A freely tradable private commodity indistinguishable from any other capital asset.',
        axisValue: 95,
        note: 'Full fee-simple commodification',
      },
    ],
  },
  {
    id: 'prp-3',
    axisId: 'property',
    tier: 2,
    prompt: 'What is a patent?',
    options: [
      {
        id: 'a',
        label: 'A coercive barrier restricting shared human knowledge that belongs inherently to everyone.',
        axisValue: -95,
        note: 'Knowledge as pure commons',
      },
      {
        id: 'b',
        label: 'A state-granted monopoly distortion incompatible with genuine freedom of imitation and trade.',
        axisValue: 10,
        note: 'Anti-IP skepticism',
      },
      {
        id: 'c',
        label: 'A temporary statutory incentive rewarding costly invention before releasing it to public use.',
        axisValue: 45,
        note: 'Bounded incentive privilege',
      },
      {
        id: 'd',
        label: 'A rightful ownership claim over creations of the mind comparable to physical estates.',
        axisValue: 90,
        note: 'Perpetual intellectual title',
      },
    ],
  },
  {
    id: 'prp-4',
    axisId: 'property',
    tier: 3,
    prompt: 'What is inheritance?',
    options: [
      {
        id: 'a',
        label: 'The perpetuation of unearned claims over collective wealth that should return to the commons.',
        axisValue: -90,
        note: 'Full social reversion',
      },
      {
        id: 'b',
        label: 'Valid for modest keepsakes and family homes, with large productive estates pooled publicly.',
        axisValue: -40,
        note: 'Capped personal continuity',
      },
      {
        id: 'c',
        label: 'An inseparable component of private ownership: the right to transfer what one lawfully holds.',
        axisValue: 90,
        note: 'Unrestricted bequest right',
      },
    ],
  },
  {
    id: 'prp-5',
    axisId: 'property',
    tier: 3,
    prompt: 'What is rent?',
    options: [
      {
        id: 'a',
        label: 'An extraction derived from holding title rather than performing useful labor.',
        axisValue: -90,
        note: 'Unearned title surplus',
      },
      {
        id: 'b',
        label: 'Legitimate strictly for maintenance and amortization of buildings, never for raw location.',
        axisValue: -30,
        note: 'Improvement vs site distinction',
      },
      {
        id: 'c',
        label: 'A voluntary contractual payment reflecting time preference and the scarcity of held assets.',
        axisValue: 90,
        note: 'Contractual asset return',
      },
    ],
  },
  {
    id: 'prp-6',
    axisId: 'property',
    tier: 3,
    prompt: 'What is a firm?',
    options: [
      {
        id: 'a',
        label: 'A collective workshop that belongs jointly to everyone who sustains its production.',
        axisValue: -85,
        note: 'Worker-common enterprise',
      },
      {
        id: 'b',
        label: 'A multi-stakeholder charter accountable to workers, local residents, and capital alike.',
        axisValue: -20,
        note: 'Shared stakeholder charter',
      },
      {
        id: 'c',
        label: 'A private nexus of contracts owned solely by those who contributed equity capital.',
        axisValue: 90,
        note: 'Shareholder private nexus',
      },
    ],
  },

  // ── 06. Allocation (2 T1, 1 T2, 3 T3) ───────────────────────────────────
  {
    id: 'alc-1',
    axisId: 'allocation',
    tier: 1,
    prompt: 'What is a price?',
    options: [
      {
        id: 'a',
        label: 'A distorting ration mechanism that directs essentials toward purchasing power rather than need.',
        axisValue: -95,
        note: 'Planning over price signals',
      },
      {
        id: 'b',
        label: 'A useful accounting tool only when regulated to keep basic goods decoupled from volatility.',
        axisValue: -45,
        note: 'Administered pricing bands',
      },
      {
        id: 'c',
        label: 'An informative signal best blended with targeted public investment for strategic sectors.',
        axisValue: 15,
        note: 'Mixed industrial signaling',
      },
      {
        id: 'd',
        label: 'A dispersed knowledge carrier encoding real-time scarcity that no planner can calculate.',
        axisValue: 85,
        note: 'Epistemic price discovery',
      },
      {
        id: 'e',
        label: 'The sole legitimate arbiter of allocation; any external price fix corrupts information.',
        axisValue: 100,
        note: 'Unfettered exchange signaling',
      },
    ],
  },
  {
    id: 'alc-2',
    axisId: 'allocation',
    tier: 1,
    prompt: 'What is economic planning?',
    options: [
      {
        id: 'a',
        label: 'The rational replacement for chaotic booms and waste through unified physical coordination.',
        axisValue: -95,
        note: 'Comprehensive central plan',
      },
      {
        id: 'b',
        label: 'Necessary for long-horizon energy, transit, and housing while leaving retail goods flexible.',
        axisValue: -45,
        note: 'Indicative strategic plan',
      },
      {
        id: 'c',
        label: 'Practical inside individual enterprises, yet increasingly fragile at economy-wide scale.',
        axisValue: 40,
        note: 'Scale-limit skepticism',
      },
      {
        id: 'd',
        label: 'An impossible pretension of knowledge that inevitably suppresses local adaptation.',
        axisValue: 98,
        note: 'Calculation impossibility',
      },
    ],
  },
  {
    id: 'alc-3',
    axisId: 'allocation',
    tier: 2,
    prompt: 'What is competition?',
    options: [
      {
        id: 'a',
        label: 'A wasteful duplication of effort best replaced by transparent coordinated allocation.',
        axisValue: -90,
        note: 'Coordinated non-rivalry',
      },
      {
        id: 'b',
        label: 'Productive in consumer goods when kept strictly outside core utilities and care.',
        axisValue: -20,
        note: 'Bounded market sphere',
      },
      {
        id: 'c',
        label: 'A dynamic discovery procedure that continually uncovers lower-cost solutions.',
        axisValue: 85,
        note: 'Evolutionary discovery',
      },
    ],
  },
  {
    id: 'alc-4',
    axisId: 'allocation',
    tier: 3,
    prompt: 'What is money?',
    options: [
      {
        id: 'a',
        label: 'An obsolete ledger token replaceable by direct need-based or labor-time accounting.',
        axisValue: -95,
        note: 'In-kind / labor-time ledger',
      },
      {
        id: 'b',
        label: 'A sovereign credit instrument actively steered to sustain employment and public projects.',
        axisValue: -45,
        note: 'Directed sovereign credit',
      },
      {
        id: 'c',
        label: 'A neutral public medium managed strictly to preserve steady purchasing power.',
        axisValue: 35,
        note: 'Rule-bound monetary neutrality',
      },
      {
        id: 'd',
        label: 'An emergent commodity or private token chosen freely without central bank direction.',
        axisValue: 95,
        note: 'Spontaneous free money',
      },
    ],
  },
  {
    id: 'alc-5',
    axisId: 'allocation',
    tier: 3,
    prompt: 'What is a shortage?',
    options: [
      {
        id: 'a',
        label: 'A logistical bottleneck resolved by scaling targeted public production and direct rationing.',
        axisValue: -85,
        note: 'Administrative allocation fix',
      },
      {
        id: 'b',
        label: 'A signal calling for temporary buffers and emergency public procurement.',
        axisValue: -20,
        note: 'Buffer-stock response',
      },
      {
        id: 'c',
        label: 'Information telling prices to rise so buyers conserve and suppliers rush capacity.',
        axisValue: 90,
        note: 'Price-clearing signal',
      },
    ],
  },
  {
    id: 'alc-6',
    axisId: 'allocation',
    tier: 3,
    prompt: 'What is a monopoly?',
    options: [
      {
        id: 'a',
        label: 'An inevitable efficiency best placed directly under unified public management.',
        axisValue: -90,
        note: 'Publicly directed utility',
      },
      {
        id: 'b',
        label: 'A market failure requiring active antitrust breakup and ongoing rate supervision.',
        axisValue: -30,
        note: 'Regulatory intervention',
      },
      {
        id: 'c',
        label: 'Largely a byproduct of state licensing that erodes rapidly under open entry.',
        axisValue: 90,
        note: 'Free-entry discipline',
      },
    ],
  },

  // ── 07. Distribution (2 T1, 1 T2, 3 T3) ─────────────────────────────────
  {
    id: 'dst-1',
    axisId: 'distribution',
    tier: 1,
    prompt: 'What is inequality?',
    options: [
      {
        id: 'a',
        label: 'A structural failure; equal standing requires near-uniform material outcomes for everyone.',
        axisValue: -100,
        note: 'Strict outcome parity',
      },
      {
        id: 'b',
        label: 'Justifiable strictly to the extent a variance measurably lifts the very worst-off tier.',
        axisValue: -50,
        note: 'Difference-principle floor',
      },
      {
        id: 'c',
        label: 'Benign when kept above a universal dignity floor with moderated upper extremes.',
        axisValue: -5,
        note: 'Bounded dispersion',
      },
      {
        id: 'd',
        label: 'An expected reflection of differing effort, judgment, scarcity, and risk tolerance.',
        axisValue: 65,
        note: 'Differential return acceptance',
      },
      {
        id: 'e',
        label: 'An irrelevant metric; outcomes carry no moral defect so long as transactions are voluntary.',
        axisValue: 100,
        note: 'Procedural non-redistribution',
      },
    ],
  },
  {
    id: 'dst-2',
    axisId: 'distribution',
    tier: 1,
    prompt: 'What is wealth?',
    options: [
      {
        id: 'a',
        label: 'A collective inheritance accumulated over millennia that belongs equally to every inhabitant.',
        axisValue: -95,
        note: 'Common heritage pool',
      },
      {
        id: 'b',
        label: 'Shared capacity measured by how securely basic needs are met across the whole population.',
        axisValue: -45,
        note: 'Sufficiency-centered share',
      },
      {
        id: 'c',
        label: 'Value created or voluntarily traded by specific actors who retain primary claim to it.',
        axisValue: 70,
        note: 'Individual contribution claim',
      },
      {
        id: 'd',
        label: 'Concentrated surplus rightly accruing without ceiling to whoever commands the highest return.',
        axisValue: 98,
        note: 'Unbounded concentration',
      },
    ],
  },
  {
    id: 'dst-3',
    axisId: 'distribution',
    tier: 2,
    prompt: 'What is welfare?',
    options: [
      {
        id: 'a',
        label: 'An unconditional guarantee leveling lifetime resources toward equal real security.',
        axisValue: -90,
        note: 'Deep leveling guarantee',
      },
      {
        id: 'b',
        label: 'Universal baseline services preventing severe hardship regardless of income bracket.',
        axisValue: -40,
        note: 'Universal basic floor',
      },
      {
        id: 'c',
        label: 'Targeted temporary relief meant strictly to bridge acute personal misfortune.',
        axisValue: 35,
        note: 'Residual safety net',
      },
      {
        id: 'd',
        label: 'A matter left entirely to voluntary mutual aid and private savings without transfers.',
        axisValue: 95,
        note: 'Zero compulsory transfers',
      },
    ],
  },
  {
    id: 'dst-4',
    axisId: 'distribution',
    tier: 3,
    prompt: 'What is a luxury?',
    options: [
      {
        id: 'a',
        label: 'An indefensible surplus whenever any member of society still faces unmet material need.',
        axisValue: -95,
        note: 'Austerity until parity',
      },
      {
        id: 'b',
        label: 'An excess properly carrying steep progressive levies to narrow extreme dispersion.',
        axisValue: -35,
        note: 'Redistributive luxury levy',
      },
      {
        id: 'c',
        label: 'A harmless reward of surplus creation that spurs aspiration and niche craft.',
        axisValue: 85,
        note: 'Unconstrained reward',
      },
    ],
  },
  {
    id: 'dst-5',
    axisId: 'distribution',
    tier: 3,
    prompt: 'What is merit?',
    options: [
      {
        id: 'a',
        label: 'A fragile fiction masking luck in birth, timing, and public infrastructure.',
        axisValue: -90,
        note: 'Luck-egalitarian critique',
      },
      {
        id: 'b',
        label: 'Real but partial; effort deserves recognition without multiplying into vast wealth gaps.',
        axisValue: -20,
        note: 'Moderated merit',
      },
      {
        id: 'c',
        label: 'A legitimate basis for wide differentials in compensation and material standing.',
        axisValue: 85,
        note: 'Meritocratic dispersion',
      },
    ],
  },
  {
    id: 'dst-6',
    axisId: 'distribution',
    tier: 3,
    prompt: 'What is poverty?',
    options: [
      {
        id: 'a',
        label: 'Any large relative gap separating ordinary households from the wealthiest tier.',
        axisValue: -85,
        note: 'Relative parity definition',
      },
      {
        id: 'b',
        label: 'Falling below an absolute threshold of nutrition, shelter, health, and dignity.',
        axisValue: 15,
        note: 'Absolute sufficiency threshold',
      },
      {
        id: 'c',
        label: 'The baseline condition of scarcity before individuals generate or accumulate surplus.',
        axisValue: 85,
        note: 'Natural baseline scarcity',
      },
    ],
  },

  // ── 08. Labor (1 T1, 2 T2, 3 T3) ────────────────────────────────────────
  {
    id: 'lab-1',
    axisId: 'labor',
    tier: 1,
    prompt: 'What is work?',
    options: [
      {
        id: 'a',
        label: 'A dwindling necessity to be minimized so human life centers on play, art, and contemplation.',
        axisValue: -100,
        note: 'Post-work ludic ideal',
      },
      {
        id: 'b',
        label: 'A necessary chore that should steadily shrink through shared tasks and shorter weeks.',
        axisValue: -55,
        note: 'Progressive work reduction',
      },
      {
        id: 'c',
        label: 'One meaningful pillar of life balanced carefully alongside rest and family presence.',
        axisValue: 0,
        note: 'Balanced vocation',
      },
      {
        id: 'd',
        label: 'The primary arena through which adults build character, mastery, and civic contribution.',
        axisValue: 65,
        note: 'Vocational productivism',
      },
      {
        id: 'e',
        label: 'The supreme organizing virtue; expanding output and tireless exertion honor existence itself.',
        axisValue: 100,
        note: 'Maximal productivism',
      },
    ],
  },
  {
    id: 'lab-2',
    axisId: 'labor',
    tier: 2,
    prompt: 'What is automation?',
    options: [
      {
        id: 'a',
        label: 'The gateway to emancipating humanity from compulsory toil toward universal free time.',
        axisValue: -95,
        note: 'Liberation from work',
      },
      {
        id: 'b',
        label: 'A lever to eliminate drudgery while redistributing hours into shorter, calmer schedules.',
        axisValue: -45,
        note: 'Reduced workweek dividend',
      },
      {
        id: 'c',
        label: 'An engine freeing human energy to pursue even more ambitious projects and higher output.',
        axisValue: 85,
        note: 'Compounding output expansion',
      },
    ],
  },
  {
    id: 'lab-3',
    axisId: 'labor',
    tier: 2,
    prompt: 'What is leisure?',
    options: [
      {
        id: 'a',
        label: 'The highest purpose of civilization; productive output exists solely to serve free time.',
        axisValue: -95,
        note: 'Leisure as telos',
      },
      {
        id: 'b',
        label: 'An indispensable counterpoint restoring curiosity and health outside productive duty.',
        axisValue: -15,
        note: 'Restorative complement',
      },
      {
        id: 'c',
        label: 'Temporary recovery strictly subordinated to returning sharper for productive creation.',
        axisValue: 85,
        note: 'Instrumental rest',
      },
    ],
  },
  {
    id: 'lab-4',
    axisId: 'labor',
    tier: 3,
    prompt: 'What is unemployment?',
    options: [
      {
        id: 'a',
        label: 'A failure only when income depends on selling labor; freed time is inherently a gain.',
        axisValue: -90,
        note: 'Decoupling worth from jobs',
      },
      {
        id: 'b',
        label: 'A social dislocation best addressed through flexible hours and retraining support.',
        axisValue: 15,
        note: 'Re-matching transition',
      },
      {
        id: 'c',
        label: 'A grave loss of human dignity and wasted productive potential requiring active mobilization.',
        axisValue: 90,
        note: 'Full mobilization ideal',
      },
    ],
  },
  {
    id: 'lab-5',
    axisId: 'labor',
    tier: 3,
    prompt: 'What is productivity?',
    options: [
      {
        id: 'a',
        label: 'An obsession with throughput that crowds out unhurried presence and intrinsic joy.',
        axisValue: -85,
        note: 'Anti-productivist critique',
      },
      {
        id: 'b',
        label: 'Useful strictly when measured by how many hours it frees rather than goods it multiplies.',
        axisValue: -35,
        note: 'Time-saving metric',
      },
      {
        id: 'c',
        label: 'The central measure of civilizational capability and disciplined collective ambition.',
        axisValue: 92,
        note: 'Output-centered metric',
      },
    ],
  },
  {
    id: 'lab-6',
    axisId: 'labor',
    tier: 3,
    prompt: 'What is craft?',
    options: [
      {
        id: 'a',
        label: 'Spontaneous creative play liberated from deadlines, quotas, and external buyers.',
        axisValue: -85,
        note: 'Ludic self-expression',
      },
      {
        id: 'b',
        label: 'Careful, unhurried mastery performed for its own durable quality.',
        axisValue: 20,
        note: 'Durable vocation',
      },
      {
        id: 'c',
        label: 'Disciplined excellence honed through relentless repetition and high-volume execution.',
        axisValue: 80,
        note: 'Rigorous output mastery',
      },
    ],
  },
];

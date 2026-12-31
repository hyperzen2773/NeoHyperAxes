import {QuestionDef} from './models';

/**
 * Economy Chapter - 24 questions (Axes 05-08, 6 each) in 4+5 Concrete Scenario + Thesis Stance style.
 * Tier 1 counts: property (2), allocation (2), distribution (2), labor (1).
 */
export const QUESTIONS_ECONOMY: readonly QuestionDef[] = [
  // ── 05. Property (2 T1, 1 T2, 3 T3) ─────────────────────────────────────
  {
    id: 'prp-1',
    axisId: 'property',
    tier: 1,
    prompt: 'An engineer builds an automated factory on private land. Where do you stand on ownership?',
    options: [
      {
        id: 'a',
        label: 'Exclusive property encloses common wealth that nobody created alone.',
        axisValue: -100,
        note: 'Abolition of private exclusion',
      },
      {
        id: 'b',
        label: 'Personal items belong to individuals, while factories and land belong to everyone.',
        axisValue: -65,
        note: 'Personal vs productive distinction',
      },
      {
        id: 'c',
        label: 'Ownership stays legitimate only while owners honor shared public duties.',
        axisValue: -10,
        note: 'Social-function property',
      },
      {
        id: 'd',
        label: 'Private title secures investment and holds firm under standard public rules.',
        axisValue: 55,
        note: 'Regulated private title',
      },
      {
        id: 'e',
        label: 'Owners hold unconditional rights to keep, trade, or exclude others completely.',
        axisValue: 100,
        note: 'Unconditional exclusive title',
      },
    ],
  },
  {
    id: 'prp-2',
    axisId: 'property',
    tier: 1,
    prompt: 'A speculator buys empty city land and waits ten years for its price to triple. Is that rightful?',
    options: [
      {
        id: 'a',
        label: 'No. Land belongs inalienably to living generations; private soil deeds are invalid.',
        axisValue: -95,
        note: 'Inalienable common land',
      },
      {
        id: 'b',
        label: 'Unimproved land value belongs to the public community, never private speculators.',
        axisValue: -50,
        note: 'Public ground-rent trust',
      },
      {
        id: 'c',
        label: 'Families should hold widespread private plots tied to actual use and living there.',
        axisValue: 20,
        note: 'Widespread occupancy title',
      },
      {
        id: 'd',
        label: 'Yes. Land is a freely tradable private asset like any other lawful investment.',
        axisValue: 95,
        note: 'Full fee-simple commodification',
      },
    ],
  },
  {
    id: 'prp-3',
    axisId: 'property',
    tier: 2,
    prompt: 'A biotech firm patents a life-saving drug formula and blocks cheaper generic copies. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Shared human knowledge belongs to everyone and must never be locked up.',
        axisValue: -95,
        note: 'Knowledge as pure commons',
      },
      {
        id: 'b',
        label: 'Patents are state-granted monopolies that stifle free imitation and competition.',
        axisValue: 10,
        note: 'Anti-IP skepticism',
      },
      {
        id: 'c',
        label: 'Limited temporary patents fairly reward costly research before opening to all.',
        axisValue: 45,
        note: 'Bounded incentive privilege',
      },
      {
        id: 'd',
        label: 'Inventors deserve full ownership over original ideas just like physical estates.',
        axisValue: 90,
        note: 'Perpetual intellectual title',
      },
    ],
  },
  {
    id: 'prp-4',
    axisId: 'property',
    tier: 3,
    prompt: 'A billionaire leaves an entire industrial empire to a single heir. Should this stand?',
    options: [
      {
        id: 'a',
        label: 'No. Inherited empires lock in unearned claims and should return to the commons.',
        axisValue: -90,
        note: 'Full social reversion',
      },
      {
        id: 'b',
        label: 'Pass down family homes and keepsakes, while pooling vast productive estates.',
        axisValue: -40,
        note: 'Capped personal continuity',
      },
      {
        id: 'c',
        label: 'Yes. True ownership includes transferring whatever you lawfully built to anyone.',
        axisValue: 90,
        note: 'Unrestricted bequest right',
      },
    ],
  },
  {
    id: 'prp-5',
    axisId: 'property',
    tier: 3,
    prompt: 'An absentee landlord collects monthly rent from tenants without doing repairs. How do you view that income?',
    options: [
      {
        id: 'a',
        label: 'Rent is unearned extraction gained from holding title rather than doing real work.',
        axisValue: -90,
        note: 'Unearned title surplus',
      },
      {
        id: 'b',
        label: 'Charging for building upkeep is fair, never charging for bare ground location.',
        axisValue: -30,
        note: 'Improvement vs site distinction',
      },
      {
        id: 'c',
        label: 'Rent is a fair contractual return on scarce assets and deferred spending.',
        axisValue: 90,
        note: 'Contractual asset return',
      },
    ],
  },
  {
    id: 'prp-6',
    axisId: 'property',
    tier: 3,
    prompt: 'A manufacturing company is reorganizing its governance charter. Who should hold ultimate ownership?',
    options: [
      {
        id: 'a',
        label: 'Every workshop belongs jointly to the workers who sustain its daily production.',
        axisValue: -85,
        note: 'Worker-common enterprise',
      },
      {
        id: 'b',
        label: 'A firm should answer jointly to workers, local neighbors, and investors.',
        axisValue: -20,
        note: 'Shared stakeholder charter',
      },
      {
        id: 'c',
        label: 'The company belongs strictly to the private shareholders who risked capital.',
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
    prompt: 'Food and energy prices spike sharply after a supply shock. How should goods be allocated?',
    options: [
      {
        id: 'a',
        label: 'Prices ration goods by wallet size; direct planning should meet human need.',
        axisValue: -95,
        note: 'Planning over price signals',
      },
      {
        id: 'b',
        label: 'Keep price controls and public bands so essentials never ride wild swings.',
        axisValue: -45,
        note: 'Administered pricing bands',
      },
      {
        id: 'c',
        label: 'Let market prices signal demand while steering public investment into key sectors.',
        axisValue: 15,
        note: 'Mixed industrial signaling',
      },
      {
        id: 'd',
        label: 'Free prices carry real-time scarcity data that no central planner can compute.',
        axisValue: 85,
        note: 'Epistemic price discovery',
      },
      {
        id: 'e',
        label: 'Prices must clear freely; any cap or subsidy corrupts accurate allocation.',
        axisValue: 100,
        note: 'Unfettered exchange signaling',
      },
    ],
  },
  {
    id: 'alc-2',
    axisId: 'allocation',
    tier: 1,
    prompt: 'Economists propose a five-year national plan to coordinate factories and raw materials. Do you back it?',
    options: [
      {
        id: 'a',
        label: 'Yes. Unified physical planning eliminates boom-and-bust waste across the economy.',
        axisValue: -95,
        note: 'Comprehensive central plan',
      },
      {
        id: 'b',
        label: 'Plan long-term energy, transit, and housing while keeping daily retail flexible.',
        axisValue: -45,
        note: 'Indicative strategic plan',
      },
      {
        id: 'c',
        label: 'Planning works inside single firms, not across an entire complex society.',
        axisValue: 40,
        note: 'Scale-limit skepticism',
      },
      {
        id: 'd',
        label: 'Economy-wide planning cannot calculate dispersed trade-offs and stifles adaptation.',
        axisValue: 98,
        note: 'Calculation impossibility',
      },
    ],
  },
  {
    id: 'alc-3',
    axisId: 'allocation',
    tier: 2,
    prompt: 'Three rival transit companies lay overlapping lines in the same city. How do you view this competition?',
    options: [
      {
        id: 'a',
        label: 'Competition wastes resources on duplication; coordinated public service is cleaner.',
        axisValue: -90,
        note: 'Coordinated non-rivalry',
      },
      {
        id: 'b',
        label: 'Keep competition for ordinary consumer goods, never for core utilities or care.',
        axisValue: -20,
        note: 'Bounded market sphere',
      },
      {
        id: 'c',
        label: 'Open rivalry continually discovers better service and lower costs over time.',
        axisValue: 85,
        note: 'Evolutionary discovery',
      },
    ],
  },
  {
    id: 'alc-4',
    axisId: 'allocation',
    tier: 3,
    prompt: 'A society debates replacing conventional central banking. What should serve as money?',
    options: [
      {
        id: 'a',
        label: 'Drop money for direct need distribution or transparent labor-time accounting.',
        axisValue: -95,
        note: 'In-kind / labor-time ledger',
      },
      {
        id: 'b',
        label: 'Sovereign public credit actively steered to fund jobs and national projects.',
        axisValue: -45,
        note: 'Directed sovereign credit',
      },
      {
        id: 'c',
        label: 'A neutral public currency governed by strict rules for steady purchasing power.',
        axisValue: 35,
        note: 'Rule-bound monetary neutrality',
      },
      {
        id: 'd',
        label: 'Private currencies or commodities chosen freely without central bank control.',
        axisValue: 95,
        note: 'Spontaneous free money',
      },
    ],
  },
  {
    id: 'alc-5',
    axisId: 'allocation',
    tier: 3,
    prompt: 'A sudden shortage hits critical building supplies after a storm. What is the right response?',
    options: [
      {
        id: 'a',
        label: 'Scale up direct public production and ration supplies fairly by real need.',
        axisValue: -85,
        note: 'Administrative allocation fix',
      },
      {
        id: 'b',
        label: 'Release public reserve buffers and organize coordinated emergency buying.',
        axisValue: -20,
        note: 'Buffer-stock response',
      },
      {
        id: 'c',
        label: 'Let prices rise so buyers conserve and outside suppliers rush new stock in.',
        axisValue: 90,
        note: 'Price-clearing signal',
      },
    ],
  },
  {
    id: 'alc-6',
    axisId: 'allocation',
    tier: 3,
    prompt: 'One digital platform grows until it controls 90% of online trade. How should policy treat it?',
    options: [
      {
        id: 'a',
        label: 'Natural monopolies belong directly under unified public ownership and management.',
        axisValue: -90,
        note: 'Publicly directed utility',
      },
      {
        id: 'b',
        label: 'Break up dominant monopolies with active antitrust enforcement and rate caps.',
        axisValue: -30,
        note: 'Regulatory intervention',
      },
      {
        id: 'c',
        label: 'Remove state licenses and barriers; open competition dissolves monopolies naturally.',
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
    prompt: 'The top tenth of earners holds forty times more wealth than the median family. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Equal dignity requires near-equal material outcomes for everyone.',
        axisValue: -100,
        note: 'Strict outcome parity',
      },
      {
        id: 'b',
        label: 'Inequality is acceptable only when it demonstrably lifts the worst-off people.',
        axisValue: -50,
        note: 'Difference-principle floor',
      },
      {
        id: 'c',
        label: 'Gaps are tolerable once everyone enjoys a solid floor and top extremes are moderated.',
        axisValue: -5,
        note: 'Bounded dispersion',
      },
      {
        id: 'd',
        label: 'Unequal rewards naturally reflect differences in effort, skill, scarcity, and risk.',
        axisValue: 65,
        note: 'Differential return acceptance',
      },
      {
        id: 'e',
        label: 'Wealth gaps have zero moral flaw as long as every trade was voluntary.',
        axisValue: 100,
        note: 'Procedural non-redistribution',
      },
    ],
  },
  {
    id: 'dst-2',
    axisId: 'distribution',
    tier: 1,
    prompt: 'Modern technology generates massive surplus output across an economy. Who has primary claim to it?',
    options: [
      {
        id: 'a',
        label: 'Humanity built knowledge together over ages; all wealth belongs equally to everyone.',
        axisValue: -95,
        note: 'Common heritage pool',
      },
      {
        id: 'b',
        label: 'Shared output must first guarantee secure food, shelter, and health for every person.',
        axisValue: -45,
        note: 'Sufficiency-centered share',
      },
      {
        id: 'c',
        label: 'The specific people who built or traded that value hold the primary claim to it.',
        axisValue: 70,
        note: 'Individual contribution claim',
      },
      {
        id: 'd',
        label: 'Surplus rightly concentrates without ceiling in whoever captures the highest return.',
        axisValue: 98,
        note: 'Unbounded concentration',
      },
    ],
  },
  {
    id: 'dst-3',
    axisId: 'distribution',
    tier: 2,
    prompt: 'Parliament debates how to redesign national social support programs. Which system is right?',
    options: [
      {
        id: 'a',
        label: 'Provide an unconditional lifetime guarantee that actively levels material resources.',
        axisValue: -90,
        note: 'Deep leveling guarantee',
      },
      {
        id: 'b',
        label: 'Guarantee universal healthcare, education, and housing for every resident.',
        axisValue: -40,
        note: 'Universal basic floor',
      },
      {
        id: 'c',
        label: 'Offer narrow, temporary aid strictly for people facing acute hardship.',
        axisValue: 35,
        note: 'Residual safety net',
      },
      {
        id: 'd',
        label: 'Leave support to voluntary charity, mutual aid, and personal savings with zero forced tax.',
        axisValue: 95,
        note: 'Zero compulsory transfers',
      },
    ],
  },
  {
    id: 'dst-4',
    axisId: 'distribution',
    tier: 3,
    prompt: 'Billionaires spend millions on private jets while homeless shelters lack funds. What is your view?',
    options: [
      {
        id: 'a',
        label: 'Luxury is indefensible while any person still goes without basic material needs.',
        axisValue: -95,
        note: 'Austerity until parity',
      },
      {
        id: 'b',
        label: 'Tax luxury spending steeply to narrow extreme inequality and fund public goods.',
        axisValue: -35,
        note: 'Redistributive luxury levy',
      },
      {
        id: 'c',
        label: 'Luxury is a harmless reward for creating surplus and drives craft and ambition.',
        axisValue: 85,
        note: 'Unconstrained reward',
      },
    ],
  },
  {
    id: 'dst-5',
    axisId: 'distribution',
    tier: 3,
    prompt: 'A high-earning surgeon credits her income solely to hard work. How far does merit justify wealth?',
    options: [
      {
        id: 'a',
        label: 'Success relies heavily on birth, luck, and public roads, not pure individual merit.',
        axisValue: -90,
        note: 'Luck-egalitarian critique',
      },
      {
        id: 'b',
        label: 'Hard work deserves fair reward, though not multiplied into massive wealth gaps.',
        axisValue: -20,
        note: 'Moderated merit',
      },
      {
        id: 'c',
        label: 'Skill and effort fully justify wide differences in pay and accumulated wealth.',
        axisValue: 85,
        note: 'Meritocratic dispersion',
      },
    ],
  },
  {
    id: 'dst-6',
    axisId: 'distribution',
    tier: 3,
    prompt: 'Every citizen has basic food and a modest apartment, yet top earners make 100x more. Is poverty solved?',
    options: [
      {
        id: 'a',
        label: 'No. Extreme relative gaps exclude ordinary households from equal civic life.',
        axisValue: -85,
        note: 'Relative parity definition',
      },
      {
        id: 'b',
        label: 'Yes, if everyone genuinely clears an absolute line of health, shelter, and dignity.',
        axisValue: 15,
        note: 'Absolute sufficiency threshold',
      },
      {
        id: 'c',
        label: 'Poverty is simply baseline scarcity before people produce or save surplus.',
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
    prompt: 'New productivity gains let a society choose between shorter hours or higher output. Which path is better?',
    options: [
      {
        id: 'a',
        label: 'Minimize work as far as possible so life centers on play, art, and contemplation.',
        axisValue: -100,
        note: 'Post-work ludic ideal',
      },
      {
        id: 'b',
        label: 'Share necessary chores fairly and steadily shrink the mandatory workweek.',
        axisValue: -55,
        note: 'Progressive work reduction',
      },
      {
        id: 'c',
        label: 'Keep meaningful work balanced equally alongside rest, family, and civic life.',
        axisValue: 0,
        note: 'Balanced vocation',
      },
      {
        id: 'd',
        label: 'Work is the main arena where adults forge skill, character, and contribution.',
        axisValue: 65,
        note: 'Vocational productivism',
      },
      {
        id: 'e',
        label: 'Tireless exertion and expanding production give human existence its highest vigor.',
        axisValue: 100,
        note: 'Maximal productivism',
      },
    ],
  },
  {
    id: 'lab-2',
    axisId: 'labor',
    tier: 2,
    prompt: 'Robots can now handle 60% of routine factory and office labor. What should happen next?',
    options: [
      {
        id: 'a',
        label: 'Use automation to free humanity from compulsory labor into universal free time.',
        axisValue: -95,
        note: 'Liberation from work',
      },
      {
        id: 'b',
        label: 'Cut drudgery and spread the remaining work into calmer, shorter schedules.',
        axisValue: -45,
        note: 'Reduced workweek dividend',
      },
      {
        id: 'c',
        label: 'Reinvest freed human labor into bolder projects and far greater total output.',
        axisValue: 85,
        note: 'Compounding output expansion',
      },
    ],
  },
  {
    id: 'lab-3',
    axisId: 'labor',
    tier: 2,
    prompt: 'A friend leaves a lucrative career to spend years painting and hiking without pay. How do you see this?',
    options: [
      {
        id: 'a',
        label: 'Free leisure is the true aim of civilization; production exists only to serve it.',
        axisValue: -95,
        note: 'Leisure as telos',
      },
      {
        id: 'b',
        label: 'Rest and unhurried curiosity keep us healthy outside productive commitments.',
        axisValue: -15,
        note: 'Restorative complement',
      },
      {
        id: 'c',
        label: 'Rest matters mainly so people return sharper and stronger for productive work.',
        axisValue: 85,
        note: 'Instrumental rest',
      },
    ],
  },
  {
    id: 'lab-4',
    axisId: 'labor',
    tier: 3,
    prompt: 'Job automation leaves millions without paid employment even while shelves stay full. What is the real crisis?',
    options: [
      {
        id: 'a',
        label: 'Only tying income to jobs is broken; freed human time is inherently a victory.',
        axisValue: -90,
        note: 'Decoupling worth from jobs',
      },
      {
        id: 'b',
        label: 'Society should retrain workers smoothly and offer flexible part-time bridges.',
        axisValue: 15,
        note: 'Re-matching transition',
      },
      {
        id: 'c',
        label: 'Idleness erodes dignity and wastes talent; society must mobilize everyone into work.',
        axisValue: 90,
        note: 'Full mobilization ideal',
      },
    ],
  },
  {
    id: 'lab-5',
    axisId: 'labor',
    tier: 3,
    prompt: 'Companies measure every worker’s minute-by-minute output to squeeze 10% more volume. Your verdict?',
    options: [
      {
        id: 'a',
        label: 'Chasing endless output crowds out presence, joy, and humane pacing.',
        axisValue: -85,
        note: 'Anti-productivist critique',
      },
      {
        id: 'b',
        label: 'Efficiency matters only when it saves human hours rather than multiplying goods.',
        axisValue: -35,
        note: 'Time-saving metric',
      },
      {
        id: 'c',
        label: 'High productivity is the core measure of collective capability and discipline.',
        axisValue: 92,
        note: 'Output-centered metric',
      },
    ],
  },
  {
    id: 'lab-6',
    axisId: 'labor',
    tier: 3,
    prompt: 'Two artisans work side by side: one treats craft as play, the other chases mastery and volume. Who is right?',
    options: [
      {
        id: 'a',
        label: 'True creation flourishes as free play without deadlines, quotas, or buyers.',
        axisValue: -85,
        note: 'Ludic self-expression',
      },
      {
        id: 'b',
        label: 'Careful, unhurried craft done for durable quality brings steady fulfillment.',
        axisValue: 20,
        note: 'Durable vocation',
      },
      {
        id: 'c',
        label: 'Real excellence comes through relentless repetition and high-volume discipline.',
        axisValue: 80,
        note: 'Rigorous output mastery',
      },
    ],
  },
];

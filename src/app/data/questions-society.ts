import {QuestionDef} from './models';

/**
 * Society Chapter - 24 questions (Axes 09-12, 6 each) in 4+5 Concrete Scenario + Thesis Stance style.
 * Tier 1 counts: stratification (2), collectivity (2), territoriality (2), temporality (1).
 */
export const QUESTIONS_SOCIETY: readonly QuestionDef[] = [
  // ── 09. Stratification (2 T1, 1 T2, 3 T3) ───────────────────────────────
  {
    id: 'str-1',
    axisId: 'stratification',
    tier: 1,
    prompt: 'A community reorganizes its civic offices and social titles. How should rank work?',
    options: [
      {
        id: 'a',
        label: 'All enduring social ranks distort equality and should be flattened completely.',
        axisValue: -100,
        note: 'Strict horizontal equality',
      },
      {
        id: 'b',
        label: 'Allow rotating task roles for coordination, with zero prestige or permanent rank.',
        axisValue: -55,
        note: 'Functional non-ranked roles',
      },
      {
        id: 'c',
        label: 'Skill hierarchies are natural as long as every tier stays open to talent.',
        axisValue: 15,
        note: 'Open tiered structure',
      },
      {
        id: 'd',
        label: 'Clear social stations give stability and define distinct duties across society.',
        axisValue: 70,
        note: 'Organic estate order',
      },
      {
        id: 'e',
        label: 'Fixed hereditary ranks preserve clarity and belong permanently in social order.',
        axisValue: 100,
        note: 'Permanent caste order',
      },
    ],
  },
  {
    id: 'str-2',
    axisId: 'stratification',
    tier: 1,
    prompt: 'A city debates keeping noble titles and formal ranks of honor on public records. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Formal status badges breed servility and belong in the past.',
        axisValue: -95,
        note: 'Abolition of prestige ranks',
      },
      {
        id: 'b',
        label: 'Informal appreciation for helpful work is fine, with zero institutional rank.',
        axisValue: -45,
        note: 'Non-institutional esteem',
      },
      {
        id: 'c',
        label: 'Earned professional prestige is rightful inside its own clear domain.',
        axisValue: 15,
        note: 'Earned domain prestige',
      },
      {
        id: 'd',
        label: 'Inherited dignity connects family lineage to enduring public service.',
        axisValue: 90,
        note: 'Hereditary station dignity',
      },
    ],
  },
  {
    id: 'str-3',
    axisId: 'stratification',
    tier: 2,
    prompt: 'Younger staff refuse to use honorifics or bow before senior officials. What is your stance?',
    options: [
      {
        id: 'a',
        label: 'Good. Every adult meets every other on an exact horizontal plane.',
        axisValue: -95,
        note: 'No deference norms',
      },
      {
        id: 'b',
        label: 'Respect belongs solely to proven skill during the specific job at hand.',
        axisValue: -20,
        note: 'Task-specific respect',
      },
      {
        id: 'c',
        label: 'Reverence for elders, high offices, and established roles holds society together.',
        axisValue: 85,
        note: 'Structured deference',
      },
    ],
  },
  {
    id: 'str-4',
    axisId: 'stratification',
    tier: 3,
    prompt: 'Polls show most children end up in the exact same social tier as their parents. How do you judge this?',
    options: [
      {
        id: 'a',
        label: 'Don’t just open ladders to climb; eliminate the vertical tiers altogether.',
        axisValue: -85,
        note: 'Flatten rather than climb',
      },
      {
        id: 'b',
        label: 'Fairness requires fully open mobility so anyone can rise regardless of birth.',
        axisValue: -15,
        note: 'Fluid open ladders',
      },
      {
        id: 'c',
        label: 'Stable generational stations foster deeper craft, stewardship, and belonging.',
        axisValue: 90,
        note: 'Generational station continuity',
      },
    ],
  },
  {
    id: 'str-5',
    axisId: 'stratification',
    tier: 3,
    prompt: 'An exclusive circle of families and scholars quietly steers national culture. How do you view elites?',
    options: [
      {
        id: 'a',
        label: 'Every ruling elite survives by keeping ordinary peers subordinate.',
        axisValue: -95,
        note: 'Anti-elite flattening',
      },
      {
        id: 'b',
        label: 'High performers may lead briefly only if ordinary peers can vote them out.',
        axisValue: -15,
        note: 'Accountable leadership',
      },
      {
        id: 'c',
        label: 'A cultivated stratum carries a lifelong duty to steward culture and statecraft.',
        axisValue: 85,
        note: 'Permanent stewardship stratum',
      },
    ],
  },
  {
    id: 'str-6',
    axisId: 'stratification',
    tier: 3,
    prompt: 'Tradespeople, scholars, and landowners pass distinct ways of life down to their children. Is class healthy?',
    options: [
      {
        id: 'a',
        label: 'No. Dissolve all class divisions into one classless peer society.',
        axisValue: -95,
        note: 'Classless dissolution',
      },
      {
        id: 'b',
        label: 'Class should mean only fluid income brackets with zero fixed honor or barriers.',
        axisValue: 5,
        note: 'Fluid statistical bracket',
      },
      {
        id: 'c',
        label: 'Distinct organic vocations across generations give mutual balance to society.',
        axisValue: 90,
        note: 'Permanent estate order',
      },
    ],
  },

  // ── 10. Collectivity (2 T1, 1 T2, 3 T3) ─────────────────────────────────
  {
    id: 'col-1',
    axisId: 'collectivity',
    tier: 1,
    prompt: 'A lifelong community demands you give up a personal ambition for group harmony. Which comes first?',
    options: [
      {
        id: 'a',
        label: 'Only individuals are real moral agents; groups are mere abstractions.',
        axisValue: -100,
        note: 'Radical ontological individualism',
      },
      {
        id: 'b',
        label: 'Autonomous people join communities freely without losing personal priority.',
        axisValue: -55,
        note: 'Autonomous individual',
      },
      {
        id: 'c',
        label: 'Personal choice and shared community shape one another in equal dialogue.',
        axisValue: 5,
        note: 'Relational equilibrium',
      },
      {
        id: 'd',
        label: 'Who we are grows deeply from inherited language, kinship, and shared duties.',
        axisValue: 65,
        note: 'Embedded social self',
      },
      {
        id: 'e',
        label: 'Each person is a cell of one larger organic whole whose continuity outranks the self.',
        axisValue: 100,
        note: 'Organic holism',
      },
    ],
  },
  {
    id: 'col-2',
    axisId: 'collectivity',
    tier: 1,
    prompt: 'Philosophers debate whether "society" exists as anything beyond the people inside it. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Society is just a shorthand word for separate individuals pursuing their own aims.',
        axisValue: -95,
        note: 'Methodological individualism',
      },
      {
        id: 'b',
        label: 'Society is a voluntary pact built to shield each person’s independent path.',
        axisValue: -45,
        note: 'Contractual association',
      },
      {
        id: 'c',
        label: 'Society is a real web of mutual ties that individuals did not invent from scratch.',
        axisValue: 55,
        note: 'Organic interdependence',
      },
      {
        id: 'd',
        label: 'Society is a living organism with its own memory, destiny, and higher moral claim.',
        axisValue: 98,
        note: 'Irreducible collective body',
      },
    ],
  },
  {
    id: 'col-3',
    axisId: 'collectivity',
    tier: 2,
    prompt: 'Someone born into a tight-knit community never signed up for its traditional obligations. Do those duties bind?',
    options: [
      {
        id: 'a',
        label: 'No. Only promises freely made through personal choice create real obligations.',
        axisValue: -90,
        note: 'Voluntarist obligation',
      },
      {
        id: 'b',
        label: 'Only basic mutual fairness binds everyone, alongside chosen commitments.',
        axisValue: -20,
        note: 'Minimal civic reciprocity',
      },
      {
        id: 'c',
        label: 'Yes. Many real duties arrive unchosen through family, lineage, and homeland.',
        axisValue: 85,
        note: 'Unchosen role obligation',
      },
    ],
  },
  {
    id: 'col-4',
    axisId: 'collectivity',
    tier: 3,
    prompt: 'A thinker leaves city life to live independently off-grid for years. How do you view solitude?',
    options: [
      {
        id: 'a',
        label: 'Independence from crowds keeps personal judgment sharp and authentic.',
        axisValue: -90,
        note: 'Individualist authenticity',
      },
      {
        id: 'b',
        label: 'Stepping back periodically renews reflection before rejoining shared life.',
        axisValue: 0,
        note: 'Balanced withdrawal',
      },
      {
        id: 'c',
        label: 'Isolation leaves people incomplete; humans flourish inside shared belonging.',
        axisValue: 85,
        note: 'Communal flourishing',
      },
    ],
  },
  {
    id: 'col-5',
    axisId: 'collectivity',
    tier: 3,
    prompt: 'Lawmakers debate how strongly public policy should treat the traditional family unit. What is your view?',
    options: [
      {
        id: 'a',
        label: 'Family is purely an optional private pact shaped by consenting adults.',
        axisValue: -80,
        note: 'Elective individual bond',
      },
      {
        id: 'b',
        label: 'Family works best as a nurturing bridge connecting personal life to civic care.',
        axisValue: 15,
        note: 'Mediating institution',
      },
      {
        id: 'c',
        label: 'Family is the primary organic cell where shared identity comes before whim.',
        axisValue: 90,
        note: 'Foundational organic unit',
      },
    ],
  },
  {
    id: 'col-6',
    axisId: 'collectivity',
    tier: 3,
    prompt: 'Your community makes a costly mistake, yet outsiders attack it harshly. Where does loyalty belong?',
    options: [
      {
        id: 'a',
        label: 'Loyalty belongs solely to personal conscience and truth, never blindly to a group.',
        axisValue: -85,
        note: 'Autonomous conscience',
      },
      {
        id: 'b',
        label: 'Stand with the group while it keeps honoring shared fairness and mutual respect.',
        axisValue: -15,
        note: 'Conditional reciprocity',
      },
      {
        id: 'c',
        label: 'Stand faithfully with your own people first before weighing personal gain.',
        axisValue: 90,
        note: 'Thick collective fidelity',
      },
    ],
  },

  // ── 11. Territoriality (2 T1, 1 T2, 3 T3) ───────────────────────────────
  {
    id: 'ter-1',
    axisId: 'territoriality',
    tier: 1,
    prompt: 'Neighboring nations propose dissolving all customs checkpoints between them. Where do you stand on borders?',
    options: [
      {
        id: 'a',
        label: 'Firm borders shield local culture, self-reliance, and safety from outside shocks.',
        axisValue: -95,
        note: 'Bounded autarkic membrane',
      },
      {
        id: 'b',
        label: 'Borders simply mark who shares local public budgets and civic rules.',
        axisValue: -45,
        note: 'Civic jurisdictional limit',
      },
      {
        id: 'c',
        label: 'Keep borders largely open for orderly movement, trade, and cooperation.',
        axisValue: 40,
        note: 'Porous cooperative line',
      },
      {
        id: 'd',
        label: 'Borders are arbitrary scars blocking universal freedom and global solidarity.',
        axisValue: 100,
        note: 'Borderless cosmopolitanism',
      },
    ],
  },
  {
    id: 'ter-2',
    axisId: 'territoriality',
    tier: 1,
    prompt: 'A country pays 20% more to produce food, energy, and microchips domestically instead of importing. Wise?',
    options: [
      {
        id: 'a',
        label: 'Yes. Producing essentials at home protects independence from foreign leverage.',
        axisValue: -95,
        note: 'Strategic autarky',
      },
      {
        id: 'b',
        label: 'Keep food, medicine, and power secure at home while trading other goods freely.',
        axisValue: -35,
        note: 'Selective resilience',
      },
      {
        id: 'c',
        label: 'No. Chasing self-sufficiency wastes wealth that global trade builds together.',
        axisValue: 65,
        note: 'Global comparative reliance',
      },
      {
        id: 'd',
        label: 'Retreating inward clashes with an indivisible, cooperative planetary civilization.',
        axisValue: 98,
        note: 'Planetary interdependence',
      },
    ],
  },
  {
    id: 'ter-3',
    axisId: 'territoriality',
    tier: 2,
    prompt: 'Cheap foreign imports threaten to wipe out half of a region’s local factories. How should trade work?',
    options: [
      {
        id: 'a',
        label: 'Restrict outside trade tightly to keep domestic production and autonomy intact.',
        axisValue: -95,
        note: 'Closed domestic circuit',
      },
      {
        id: 'b',
        label: 'Use targeted tariffs and safeguards to anchor vital industries at home.',
        axisValue: -30,
        note: 'Managed protection',
      },
      {
        id: 'c',
        label: 'Open trade weaves separate regions into one cooperative, prosperous world.',
        axisValue: 90,
        note: 'Open global integration',
      },
    ],
  },
  {
    id: 'ter-4',
    axisId: 'territoriality',
    tier: 3,
    prompt: 'A crisis forces a government to split scarce relief between local citizens and distant nations. Which comes first?',
    options: [
      {
        id: 'a',
        label: 'Stewardship of our finite homeland always comes before distant obligations.',
        axisValue: -90,
        note: 'Bounded territorial primacy',
      },
      {
        id: 'b',
        label: 'Care deeply for home while still honoring wider humanitarian duties abroad.',
        axisValue: 15,
        note: 'Nested local-global home',
      },
      {
        id: 'c',
        label: 'The whole Earth is one shared home; every human holds equal moral standing.',
        axisValue: 95,
        note: 'Cosmopolitan citizenship',
      },
    ],
  },
  {
    id: 'ter-5',
    axisId: 'territoriality',
    tier: 3,
    prompt: 'Large numbers of workers seek to move permanently into a prosperous country. What admission rule is right?',
    options: [
      {
        id: 'a',
        label: 'Halt entry tightly so a bounded community keeps complete internal control.',
        axisValue: -95,
        note: 'Closed admission boundary',
      },
      {
        id: 'b',
        label: 'Regulate admission steadily by democratic consent and local capacity.',
        axisValue: -20,
        note: 'Managed admission',
      },
      {
        id: 'c',
        label: 'Free movement is a basic human right that birth borders must not block.',
        axisValue: 95,
        note: 'Unrestricted mobility',
      },
    ],
  },
  {
    id: 'ter-6',
    axisId: 'territoriality',
    tier: 3,
    prompt: 'Nations propose an elected world parliament with binding power over climate and peace. Do you support it?',
    options: [
      {
        id: 'a',
        label: 'No. Supranational rule erodes self-contained local and national sovereignty.',
        axisValue: -95,
        note: 'Rejection of supranationality',
      },
      {
        id: 'b',
        label: 'Stick to voluntary treaties for narrow cross-border issues without world rule.',
        axisValue: -15,
        note: 'Limited treaty cooperation',
      },
      {
        id: 'c',
        label: 'Yes. Indivisible global problems require unified planetary institutions.',
        axisValue: 95,
        note: 'Unified world polity',
      },
    ],
  },

  // ── 12. Temporality (1 T1, 2 T2, 3 T3) ──────────────────────────────────
  {
    id: 'tmp-1',
    axisId: 'temporality',
    tier: 1,
    prompt: 'Reformers propose replacing ancient civic rituals and family laws with modern rational rules. Where do you stand?',
    options: [
      {
        id: 'a',
        label: 'Tradition carries hard-won equilibrium; tearing it down brings ruin.',
        axisValue: -95,
        note: 'Strong traditionalist anchor',
      },
      {
        id: 'b',
        label: 'Respect inherited customs as the baseline unless clear harm requires change.',
        axisValue: -50,
        note: 'Cautious continuity',
      },
      {
        id: 'c',
        label: 'Draw wisely from the past without letting old habits veto present needs.',
        axisValue: 15,
        note: 'Selective dialogue with past',
      },
      {
        id: 'd',
        label: 'Old habits mostly weigh down minds facing new realities ancestors never knew.',
        axisValue: 75,
        note: 'Skeptical of precedent',
      },
      {
        id: 'e',
        label: 'Break cleanly from the past to build an unprecedented future.',
        axisValue: 100,
        note: 'Radical futurist break',
      },
    ],
  },
  {
    id: 'tmp-2',
    axisId: 'temporality',
    tier: 2,
    prompt: 'Technologists argue rapid disruption is steadily making society better. How do you view "progress"?',
    options: [
      {
        id: 'a',
        label: 'Assuming newer is better ignores timeless patterns proven across centuries.',
        axisValue: -90,
        note: 'Anti-linear skepticism',
      },
      {
        id: 'b',
        label: 'Real improvement means gentle stewardship that preserves continuity.',
        axisValue: -30,
        note: 'Preservative reform',
      },
      {
        id: 'c',
        label: 'Deliberately accelerate new forms and leave historical limits behind.',
        axisValue: 95,
        note: 'Forward rupture',
      },
    ],
  },
  {
    id: 'tmp-3',
    axisId: 'temporality',
    tier: 2,
    prompt: 'Schools debate how to frame national and human history for the next generation. Which lens fits?',
    options: [
      {
        id: 'a',
        label: 'History is a sacred lineage anchoring our identity and enduring duties.',
        axisValue: -90,
        note: 'Ancestral continuity',
      },
      {
        id: 'b',
        label: 'History is a sober record of trade-offs teaching prudence for today.',
        axisValue: -20,
        note: 'Prudential teacher',
      },
      {
        id: 'c',
        label: 'History is merely an early prologue; our defining chapters lie ahead.',
        axisValue: 90,
        note: 'Future-oriented prologue',
      },
    ],
  },
  {
    id: 'tmp-4',
    axisId: 'temporality',
    tier: 3,
    prompt: 'A sweeping new social norm spreads online in just two years. Should institutions embrace it fast?',
    options: [
      {
        id: 'a',
        label: 'No. Distrust sudden novelty until long time proves it will not break stable habits.',
        axisValue: -85,
        note: 'Precautionary continuity',
      },
      {
        id: 'b',
        label: 'Adopt new ideas gradually by grafting them onto durable cultural roots.',
        axisValue: -20,
        note: 'Measured adaptation',
      },
      {
        id: 'c',
        label: 'Yes. Stagnation is far more dangerous than bold disruption and novelty.',
        axisValue: 90,
        note: 'Futurist dynamism',
      },
    ],
  },
  {
    id: 'tmp-5',
    axisId: 'temporality',
    tier: 3,
    prompt: 'Public trust in major institutions has collapsed. How should renewal happen?',
    options: [
      {
        id: 'a',
        label: 'Restore alignment with the foundational principles proven in earlier eras.',
        axisValue: -85,
        note: 'Restorative renewal',
      },
      {
        id: 'b',
        label: 'Fix practical friction step by step without tearing down existing structures.',
        axisValue: 10,
        note: 'Gradual iteration',
      },
      {
        id: 'c',
        label: 'Patching old structures fails; redesign institutions cleanly for new realities.',
        axisValue: 85,
        note: 'Clean-slate redesign',
      },
    ],
  },
  {
    id: 'tmp-6',
    axisId: 'temporality',
    tier: 3,
    prompt: 'Leaders ask what duty we owe to citizens born a century from now. What is our primary debt?',
    options: [
      {
        id: 'a',
        label: 'Pass on the heritage and living order we received intact to our heirs.',
        axisValue: -85,
        note: 'Heritage transmission',
      },
      {
        id: 'b',
        label: 'Leave steady institutions alongside room for future generations to adapt.',
        axisValue: 0,
        note: 'Balanced bequest',
      },
      {
        id: 'c',
        label: 'Clear away outdated constraints so descendants can build a far greater future.',
        axisValue: 90,
        note: 'Deep-future mandate',
      },
    ],
  },
];

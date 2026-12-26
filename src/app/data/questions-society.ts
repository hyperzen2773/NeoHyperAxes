import {QuestionDef} from './models';

/**
 * Society Chapter — 24 questions (Axes 09–12, 6 each).
 * Tier 1 counts: stratification (2), collectivity (2), territoriality (2), temporality (1).
 */
export const QUESTIONS_SOCIETY: readonly QuestionDef[] = [
  // ── 09. Stratification (2 T1, 1 T2, 3 T3) ───────────────────────────────
  {
    id: 'str-1',
    axisId: 'stratification',
    tier: 1,
    prompt: 'What is hierarchy?',
    options: [
      {
        id: 'a',
        label: 'A structural distortion of equal standing; all enduring rank should be flattened.',
        axisValue: -100,
        note: 'Strict horizontal equality',
      },
      {
        id: 'b',
        label: 'Acceptable only as rotating functional coordination with zero inherited prestige.',
        axisValue: -55,
        note: 'Functional non-ranked roles',
      },
      {
        id: 'c',
        label: 'Natural in competence and skill, provided avenues between tiers stay broadly open.',
        axisValue: 15,
        note: 'Open tiered structure',
      },
      {
        id: 'd',
        label: 'A stabilizing social architecture defining distinct obligations for separate stations.',
        axisValue: 70,
        note: 'Organic estate order',
      },
      {
        id: 'e',
        label: 'An immutable order of ranked hereditary stations essential to preserving social clarity.',
        axisValue: 100,
        note: 'Permanent caste order',
      },
    ],
  },
  {
    id: 'str-2',
    axisId: 'stratification',
    tier: 1,
    prompt: 'What is status?',
    options: [
      {
        id: 'a',
        label: 'A vestigial badge of domination that encourages deference instead of peer respect.',
        axisValue: -95,
        note: 'Abolition of prestige ranks',
      },
      {
        id: 'b',
        label: 'Informal appreciation earned through service that grants zero institutional authority.',
        axisValue: -45,
        note: 'Non-institutional esteem',
      },
      {
        id: 'c',
        label: 'Recognition of earned accomplishment within clearly bounded professional domains.',
        axisValue: 15,
        note: 'Earned domain prestige',
      },
      {
        id: 'd',
        label: 'An enduring inherited dignity tying family lineage to specific public duties.',
        axisValue: 90,
        note: 'Hereditary station dignity',
      },
    ],
  },
  {
    id: 'str-3',
    axisId: 'stratification',
    tier: 2,
    prompt: 'What is deference?',
    options: [
      {
        id: 'a',
        label: 'A habit that corrodes dignity; every adult meets every other on an exact horizontal plane.',
        axisValue: -95,
        note: 'No deference norms',
      },
      {
        id: 'b',
        label: 'Appropriate solely toward demonstrated expertise during the task at hand.',
        axisValue: -20,
        note: 'Task-specific respect',
      },
      {
        id: 'c',
        label: 'A vital social bond sustaining reverence for elders, offices, and established estates.',
        axisValue: 85,
        note: 'Structured deference',
      },
    ],
  },
  {
    id: 'str-4',
    axisId: 'stratification',
    tier: 3,
    prompt: 'What is social mobility?',
    options: [
      {
        id: 'a',
        label: 'A misleading goal when the true remedy is eliminating vertical tiers altogether.',
        axisValue: -85,
        note: 'Flatten rather than climb',
      },
      {
        id: 'b',
        label: 'The core promise of fairness: anyone may rise or fall freely without birth barriers.',
        axisValue: -15,
        note: 'Fluid open ladders',
      },
      {
        id: 'c',
        label: 'Disruptive when excessive; stable hereditary roles cultivate deeper craft and stewardship.',
        axisValue: 90,
        note: 'Generational station continuity',
      },
    ],
  },
  {
    id: 'str-5',
    axisId: 'stratification',
    tier: 3,
    prompt: 'What is an elite?',
    options: [
      {
        id: 'a',
        label: 'A self-perpetuating caste whose privileges inevitably rest on others’ subordination.',
        axisValue: -95,
        note: 'Anti-elite flattening',
      },
      {
        id: 'b',
        label: 'A rotating pool of high performers accountable to ordinary peers.',
        axisValue: -15,
        note: 'Accountable leadership',
      },
      {
        id: 'c',
        label: 'A cultivated stratum bearing disproportionate duty to guide culture and statecraft.',
        axisValue: 85,
        note: 'Permanent stewardship stratum',
      },
    ],
  },
  {
    id: 'str-6',
    axisId: 'stratification',
    tier: 3,
    prompt: 'What is class?',
    options: [
      {
        id: 'a',
        label: 'An unnatural cleavage to be dissolved completely into a classless peer society.',
        axisValue: -95,
        note: 'Classless dissolution',
      },
      {
        id: 'b',
        label: 'A fluid income bracket without fixed culture, honor, or legal boundary.',
        axisValue: 5,
        note: 'Fluid statistical bracket',
      },
      {
        id: 'c',
        label: 'A distinct organic vocation grouping families across generations in mutual interdependence.',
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
    prompt: 'What is the self?',
    options: [
      {
        id: 'a',
        label: 'The sole sovereign locus of experience, agency, and moral standing; groups are abstractions.',
        axisValue: -100,
        note: 'Radical ontological individualism',
      },
      {
        id: 'b',
        label: 'An autonomous person who enters relationships voluntarily without losing independent priority.',
        axisValue: -55,
        note: 'Autonomous individual',
      },
      {
        id: 'c',
        label: 'Co-constituted through dialogue between distinct personal choice and shared community.',
        axisValue: 5,
        note: 'Relational equilibrium',
      },
      {
        id: 'd',
        label: 'Largely shaped by language, kinship, and obligations inherited from the surrounding community.',
        axisValue: 65,
        note: 'Embedded social self',
      },
      {
        id: 'e',
        label: 'An inseparable cell of a larger organic whole whose continuity outranks any single member.',
        axisValue: 100,
        note: 'Organic holism',
      },
    ],
  },
  {
    id: 'col-2',
    axisId: 'collectivity',
    tier: 1,
    prompt: 'What is society?',
    options: [
      {
        id: 'a',
        label: 'A convenient shorthand for the aggregate sum of interacting individuals pursuing separate ends.',
        axisValue: -95,
        note: 'Methodological individualism',
      },
      {
        id: 'b',
        label: 'A voluntary cooperative framework built to protect each member’s independent path.',
        axisValue: -45,
        note: 'Contractual association',
      },
      {
        id: 'c',
        label: 'An enduring web of mutual bonds that neither individuals nor states fully manufacture.',
        axisValue: 55,
        note: 'Organic interdependence',
      },
      {
        id: 'd',
        label: 'A unified living organism with its own memory, destiny, and irreducible moral priority.',
        axisValue: 98,
        note: 'Irreducible collective body',
      },
    ],
  },
  {
    id: 'col-3',
    axisId: 'collectivity',
    tier: 2,
    prompt: 'What is duty?',
    options: [
      {
        id: 'a',
        label: 'Valid exclusively when freely promised by an individual through explicit personal choice.',
        axisValue: -90,
        note: 'Voluntarist obligation',
      },
      {
        id: 'b',
        label: 'A mix of chosen commitments and minimal reciprocal restraint owed to fellow citizens.',
        axisValue: -20,
        note: 'Minimal civic reciprocity',
      },
      {
        id: 'c',
        label: 'Often unchosen, arising directly from membership in a family, lineage, or polity.',
        axisValue: 85,
        note: 'Unchosen role obligation',
      },
    ],
  },
  {
    id: 'col-4',
    axisId: 'collectivity',
    tier: 3,
    prompt: 'What is solitude?',
    options: [
      {
        id: 'a',
        label: 'The fundamental baseline of authentic existence where judgment stands uncorrupted by crowds.',
        axisValue: -90,
        note: 'Individualist authenticity',
      },
      {
        id: 'b',
        label: 'A healthy periodic retreat allowing reflection before returning to shared life.',
        axisValue: 0,
        note: 'Balanced withdrawal',
      },
      {
        id: 'c',
        label: 'A state of partial deprivation; human flourishing happens primarily inside shared belonging.',
        axisValue: 85,
        note: 'Communal flourishing',
      },
    ],
  },
  {
    id: 'col-5',
    axisId: 'collectivity',
    tier: 3,
    prompt: 'What is family?',
    options: [
      {
        id: 'a',
        label: 'An optional arrangement of consenting adults shaped purely by personal compatibility.',
        axisValue: -80,
        note: 'Elective individual bond',
      },
      {
        id: 'b',
        label: 'A nurturing bridge linking personal growth with broader civic life.',
        axisValue: 15,
        note: 'Mediating institution',
      },
      {
        id: 'c',
        label: 'The foundational organic cell through which collective identity precedes individual whim.',
        axisValue: 90,
        note: 'Foundational organic unit',
      },
    ],
  },
  {
    id: 'col-6',
    axisId: 'collectivity',
    tier: 3,
    prompt: 'What is loyalty?',
    options: [
      {
        id: 'a',
        label: 'Owed solely to one’s own integrity and chosen principles, never blindly to a group.',
        axisValue: -85,
        note: 'Autonomous conscience',
      },
      {
        id: 'b',
        label: 'Maintained while the group honors mutually agreed fairness and mutual respect.',
        axisValue: -15,
        note: 'Conditional reciprocity',
      },
      {
        id: 'c',
        label: 'Standing faithfully with one’s own people even before weighing personal advantage.',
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
    prompt: 'What is a border?',
    options: [
      {
        id: 'a',
        label: 'A protective membrane enabling self-sufficiency, cultural continuity, and insulation from shocks.',
        axisValue: -95,
        note: 'Bounded autarkic membrane',
      },
      {
        id: 'b',
        label: 'A practical perimeter defining who shares reciprocal local budgets and civic jurisdiction.',
        axisValue: -45,
        note: 'Civic jurisdictional limit',
      },
      {
        id: 'c',
        label: 'An administrative line kept largely porous for goods, ideas, and orderly movement.',
        axisValue: 40,
        note: 'Porous cooperative line',
      },
      {
        id: 'd',
        label: 'An arbitrary historical scar that restricts universal human freedom and planetary solidarity.',
        axisValue: 100,
        note: 'Borderless cosmopolitanism',
      },
    ],
  },
  {
    id: 'ter-2',
    axisId: 'territoriality',
    tier: 1,
    prompt: 'What is self-sufficiency?',
    options: [
      {
        id: 'a',
        label: 'The primary guarantee of independence; producing essentials internally prevents foreign leverage.',
        axisValue: -95,
        note: 'Strategic autarky',
      },
      {
        id: 'b',
        label: 'Sensible for food, medicine, and energy while leaving specialized trade open.',
        axisValue: -35,
        note: 'Selective resilience',
      },
      {
        id: 'c',
        label: 'An expensive illusion that sacrifices shared prosperity and interdependence.',
        axisValue: 65,
        note: 'Global comparative reliance',
      },
      {
        id: 'd',
        label: 'An inward retreat incompatible with an indivisible planetary civilization.',
        axisValue: 98,
        note: 'Planetary interdependence',
      },
    ],
  },
  {
    id: 'ter-3',
    axisId: 'territoriality',
    tier: 2,
    prompt: 'What is trade?',
    options: [
      {
        id: 'a',
        label: 'An external vulnerability best curtailed strictly to protect internal autonomy.',
        axisValue: -95,
        note: 'Closed domestic circuit',
      },
      {
        id: 'b',
        label: 'Legitimate when calibrated with safeguards that anchor critical production locally.',
        axisValue: -30,
        note: 'Managed protection',
      },
      {
        id: 'c',
        label: 'A peaceful network weaving disparate regions into one cooperative global commons.',
        axisValue: 90,
        note: 'Open global integration',
      },
    ],
  },
  {
    id: 'ter-4',
    axisId: 'territoriality',
    tier: 3,
    prompt: 'What is a homeland?',
    options: [
      {
        id: 'a',
        label: 'A finite, irreplaceable territory owed exclusive stewardship before distant affairs.',
        axisValue: -90,
        note: 'Bounded territorial primacy',
      },
      {
        id: 'b',
        label: 'A cherished local home that coexists alongside wider global duties.',
        axisValue: 15,
        note: 'Nested local-global home',
      },
      {
        id: 'c',
        label: 'The Earth as a whole; moral residency belongs equally to every human everywhere.',
        axisValue: 95,
        note: 'Cosmopolitan citizenship',
      },
    ],
  },
  {
    id: 'ter-5',
    axisId: 'territoriality',
    tier: 3,
    prompt: 'What is migration?',
    options: [
      {
        id: 'a',
        label: 'A phenomenon tightly halted so a bounded polity maintains complete internal control.',
        axisValue: -95,
        note: 'Closed admission boundary',
      },
      {
        id: 'b',
        label: 'A governed process calibrated by democratic consent and local carrying capacity.',
        axisValue: -20,
        note: 'Managed admission',
      },
      {
        id: 'c',
        label: 'A basic human freedom of movement that no birth-lottery border may legitimately block.',
        axisValue: 95,
        note: 'Unrestricted mobility',
      },
    ],
  },
  {
    id: 'ter-6',
    axisId: 'territoriality',
    tier: 3,
    prompt: 'What is global governance?',
    options: [
      {
        id: 'a',
        label: 'An unacceptable erosion of self-contained territorial sovereignty.',
        axisValue: -95,
        note: 'Rejection of supranationality',
      },
      {
        id: 'b',
        label: 'Practical solely as voluntary treaties coordinating narrow cross-border issues.',
        axisValue: -15,
        note: 'Limited treaty cooperation',
      },
      {
        id: 'c',
        label: 'The necessary institutional horizon for indivisible planetary justice and coordination.',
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
    prompt: 'What is tradition?',
    options: [
      {
        id: 'a',
        label: 'Distilled wisdom across generations; tearing it down destroys hard-won equilibrium.',
        axisValue: -95,
        note: 'Strong traditionalist anchor',
      },
      {
        id: 'b',
        label: 'An inherited baseline worthy of reverence unless clear flaws demand measured adaptation.',
        axisValue: -50,
        note: 'Cautious continuity',
      },
      {
        id: 'c',
        label: 'A living archive we selectively borrow from without granting it veto power today.',
        axisValue: 15,
        note: 'Selective dialogue with past',
      },
      {
        id: 'd',
        label: 'Largely inertia that binds living minds to conditions their predecessors never faced.',
        axisValue: 75,
        note: 'Skeptical of precedent',
      },
      {
        id: 'e',
        label: 'An obsolete scaffolding to be transcended decisively in pursuit of an unbuilt future.',
        axisValue: 100,
        note: 'Radical futurist break',
      },
    ],
  },
  {
    id: 'tmp-2',
    axisId: 'temporality',
    tier: 2,
    prompt: 'What is progress?',
    options: [
      {
        id: 'a',
        label: 'An arrogant assumption that newer forms surpass enduring patterns tested by centuries.',
        axisValue: -90,
        note: 'Anti-linear skepticism',
      },
      {
        id: 'b',
        label: 'Incremental stewardship refining existing institutions without breaking continuity.',
        axisValue: -30,
        note: 'Preservative reform',
      },
      {
        id: 'c',
        label: 'The deliberate acceleration of new forms leaving historical limits behind.',
        axisValue: 95,
        note: 'Forward rupture',
      },
    ],
  },
  {
    id: 'tmp-3',
    axisId: 'temporality',
    tier: 2,
    prompt: 'What is history?',
    options: [
      {
        id: 'a',
        label: 'A sacred lineage anchoring our identity, obligations, and enduring institutional form.',
        axisValue: -90,
        note: 'Ancestral continuity',
      },
      {
        id: 'b',
        label: 'A sober record of repeating trade-offs offering prudence for present decisions.',
        axisValue: -20,
        note: 'Prudential teacher',
      },
      {
        id: 'c',
        label: 'A prologue to be outgrown; the decisive chapters of human potential lie ahead.',
        axisValue: 90,
        note: 'Future-oriented prologue',
      },
    ],
  },
  {
    id: 'tmp-4',
    axisId: 'temporality',
    tier: 3,
    prompt: 'What is novelty?',
    options: [
      {
        id: 'a',
        label: 'Inherently suspect until long exposure proves it will not unravel tested habits.',
        axisValue: -85,
        note: 'Precautionary continuity',
      },
      {
        id: 'b',
        label: 'Valuable when grafted gently onto durable cultural roots.',
        axisValue: -20,
        note: 'Measured adaptation',
      },
      {
        id: 'c',
        label: 'The indispensable source of vitality; stagnation poses a deeper risk than disruption.',
        axisValue: 90,
        note: 'Futurist dynamism',
      },
    ],
  },
  {
    id: 'tmp-5',
    axisId: 'temporality',
    tier: 3,
    prompt: 'What is reform?',
    options: [
      {
        id: 'a',
        label: 'Restoring lost alignment with foundational principles proven in earlier eras.',
        axisValue: -85,
        note: 'Restorative renewal',
      },
      {
        id: 'b',
        label: 'Practical tinkering that corrects friction without abrupt transformation.',
        axisValue: 10,
        note: 'Gradual iteration',
      },
      {
        id: 'c',
        label: 'Insufficient when whole structures must be redesigned for emerging realities.',
        axisValue: 85,
        note: 'Clean-slate redesign',
      },
    ],
  },
  {
    id: 'tmp-6',
    axisId: 'temporality',
    tier: 3,
    prompt: 'What is posterity?',
    options: [
      {
        id: 'a',
        label: 'Heirs to whom we owe intact transmission of the heritage we received.',
        axisValue: -85,
        note: 'Heritage transmission',
      },
      {
        id: 'b',
        label: 'Partners deserving stable institutions alongside room to adapt.',
        axisValue: 0,
        note: 'Balanced bequest',
      },
      {
        id: 'c',
        label: 'Architects of an unimaginably greater civilization for whom we should clear the past.',
        axisValue: 90,
        note: 'Deep-future mandate',
      },
    ],
  },
];

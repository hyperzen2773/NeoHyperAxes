export type AxisGroup =
  | 'Governance'
  | 'Economy'
  | 'Society'
  | 'Ethics'
  | 'Philosophy';

export type AxisId =
  | 'sovereignty'
  | 'polity'
  | 'jurisprudence'
  | 'penology'
  | 'property'
  | 'allocation'
  | 'distribution'
  | 'labor'
  | 'stratification'
  | 'collectivity'
  | 'territoriality'
  | 'temporality'
  | 'acculturation'
  | 'coercion'
  | 'normativity'
  | 'axiology'
  | 'epistemology'
  | 'metaphysics'
  | 'biosphere'
  | 'embodiment';

export type QuizMode = number;

export type QuestionTier = 1 | 2 | 3;

export interface PoleDef {
  readonly term: string;
  readonly summary: string;
}

export interface AxisDef {
  readonly id: AxisId;
  readonly index: string;
  readonly chapter: AxisGroup;
  readonly discipline: string;
  readonly name: string;
  readonly poleA: PoleDef;
  readonly poleB: PoleDef;
  readonly scopeNote: string;
}

export interface QuestionOption {
  readonly id: string;
  readonly label: string;
  /** Single-axis score from -100 (poleA) to +100 (poleB). Never leaks to another axis. */
  readonly axisValue: number;
  /** Revealed only after completing the test inside the Question Audit. */
  readonly note: string;
}

export interface QuestionDef {
  readonly id: string;
  readonly axisId: AxisId;
  readonly tier: QuestionTier;
  readonly prompt: string;
  readonly options: readonly QuestionOption[];
}

export interface ValueCondition {
  readonly questionId: string;
  readonly optionIds: readonly string[];
}

/**
 * Canonical starter unit grounded directly in concrete answer conditions,
 * carrying its own `-ism` identity and typed relations to other Atoms.
 */
export interface AtomDef {
  readonly id: string;
  readonly name: string;
  readonly chapter: AxisGroup;
  readonly summary: string;
  readonly conditions: readonly ValueCondition[];
  readonly axisRefs: readonly AxisId[];
  readonly incompatibleWith?: readonly string[];
  readonly entails?: readonly string[];
  readonly synthesizes?: readonly string[];
  /** Origin dataset ('core' by default, 'nbv' for NeoBetterValues entries). */
  readonly source?: 'core' | 'nbv';
  /** Explicit SVG glyph key for NBV entries (absent means fallback to nbv_na). */
  readonly iconKey?: string;
}

/**
 * Allows one canonical entity (Value or Ideology) to belong to multiple categories
 * while adapting its `-ism` name, school family, and Pure Core description to the lens.
 */
export interface CategoryProjection {
  readonly category: AxisGroup;
  readonly family?: string;
  readonly name?: string;
  readonly summary?: string;
}

export interface ValueRule {
  readonly id: string;
  readonly name: string;
  readonly chapter: AxisGroup;
  readonly summary: string;
  /** Atom IDs composing this Value (1 for starter Values, 2..3 for cross-axis Particles). */
  readonly atomIds: readonly string[];
  /** All answer conditions must hold for the value to trigger. Derived strictly from answers, never axis averages. */
  readonly conditions: readonly ValueCondition[];
  /** Axes associated with the referenced questions for display and context. */
  readonly axisRefs: readonly AxisId[];
  /** Multi-category placements with optional contextual name and description overrides. */
  readonly contexts: readonly CategoryProjection[];
  /** Origin dataset ('core' by default, 'nbv' for NeoBetterValues entries). */
  readonly source?: 'core' | 'nbv';
  /** Explicit SVG glyph key for NBV entries (absent means fallback to nbv_na). */
  readonly iconKey?: string;
}

export interface IdeologyCriterion {
  readonly questionId: string;
  readonly exactOptionIds: readonly string[];
  readonly closeOptionIds?: readonly string[];
}

export interface IdeologyDef {
  readonly id: string;
  readonly name: string;
  readonly family: string;
  readonly families: readonly string[];
  readonly chapter: AxisGroup;
  readonly summary: string;
  /** Constituent Atom IDs forming this Particle complex. */
  readonly atomIds: readonly string[];
  /** Multi-category placements with optional contextual name, family, and description overrides. */
  readonly contexts: readonly CategoryProjection[];
  /**
   * Evaluated strictly against the user's selected question answers,
   * never derived from 20-axis averages and never from derived Values.
   */
  readonly criteria: readonly IdeologyCriterion[];
  /** Origin dataset ('core' by default, 'nbv' for NeoBetterValues entries). */
  readonly source?: 'core' | 'nbv';
  /** Explicit SVG glyph key for NBV entries (absent means fallback to nbv_na). */
  readonly iconKey?: string;
  /** Normalized #rrggbb color imported verbatim from NeoBetterValues labelColors. */
  readonly nbvColorHex?: string;
}

export interface QuizSession {
  readonly id: string;
  /** Target question count (1..120). */
  readonly mode: QuizMode;
  readonly seed: number;
  /** Ordered question IDs opened so far in this session (grows adaptively up to mode). */
  readonly questionIds: readonly string[];
  /** Question IDs swapped out by the user so rerolls avoid repeating them. */
  readonly excludedQuestionIds: readonly string[];
  readonly currentIndex: number;
  readonly answers: Readonly<Record<string, string>>;
  readonly startedAt: string;
  readonly updatedAt: string;
}

export interface AxisScore {
  readonly axisId: AxisId;
  /** Normalized 0..100 coordinate (0 = poleA, 50 = neutral, 100 = poleB). */
  readonly score: number;
  /** Number of answered questions contributing to this axis. */
  readonly sampleCount: number;
}

export interface SupportingEvidence {
  readonly label: string;
  readonly detail: string;
  readonly axisId: AxisId;
  readonly questionId: string;
}

export interface AtomMatch {
  readonly atom: AtomDef;
  readonly evidence: readonly SupportingEvidence[];
}

export interface DerivedValueMatch {
  readonly rule: ValueRule;
  readonly evidence: readonly SupportingEvidence[];
}

export interface IdeologyMatch {
  readonly ideology: IdeologyDef;
  /** 0..100 match percentage computed directly across answered criteria questions. */
  readonly similarity: number;
  readonly exactMatches: number;
  readonly closeMatches: number;
  readonly evaluatedQuestions: number;
  readonly totalCriteria: number;
}

export interface GroupMatch {
  readonly chapter: AxisGroup;
  readonly match: IdeologyMatch;
}

export interface ContradictionMatch {
  readonly questionA: string;
  readonly axisA: AxisId;
  readonly answerA: string;
  readonly axisValueA: number;
  readonly questionB: string;
  readonly axisB: AxisId;
  readonly answerB: string;
  readonly axisValueB: number;
  readonly ratio: number;
  readonly sharedCount: number;
  readonly sharedNames: readonly string[];
  readonly totalIdeologies: number;
}

export interface ResultSnapshot {
  readonly id: string;
  readonly mode: QuizMode;
  readonly completedAt: string;
  readonly answeredCount: number;
  readonly totalQuestions: number;
  readonly scores: Readonly<Record<AxisId, AxisScore>>;
  readonly answers: Readonly<Record<string, string>>;
  readonly meanDisplacement: number;
  readonly strongAxisCount: number;
  readonly isSharedSnapshot: boolean;
}

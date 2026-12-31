import {ATOMS, ATOM_MAP} from '../data/atoms';
import {AXES, AXIS_GROUPS, AXIS_MAP, AXIS_ORDER} from '../data/axes';
import {IDEOLOGIES} from '../data/ideologies';
import {
  AtomMatch,
  AxisGroup,
  AxisId,
  AxisScore,
  ContradictionMatch,
  DerivedValueMatch,
  GroupMatch,
  IdeologyDef,
  IdeologyMatch,
  QuizMode,
  ResultSnapshot,
  SupportingEvidence,
  ValueRule,
} from '../data/models';
import {QUESTION_MAP} from '../data/questions';
import {VALUE_RULES} from '../data/values';

export const BALANCED_THRESHOLD = 8;
export const BALANCED_MIN = 50 - (BALANCED_THRESHOLD - 1); // 43
export const BALANCED_MAX = 50 + (BALANCED_THRESHOLD - 1); // 57
export const STRONG_DISPLACEMENT_THRESHOLD = 23;

export interface IdeologyCriterionInspection {
  readonly questionId: string;
  readonly axisId: AxisId;
  readonly chapter: AxisGroup;
  readonly prompt: string;
  readonly userAnswerLabel: string | null;
  readonly expectedLabels: readonly string[];
  readonly closeLabels: readonly string[];
  readonly status: 'exact' | 'close' | 'different' | 'unanswered';
}

/**
 * Strict 1Q -> 1Axis scorer: each question contributes solely to its own axisId.
 * Average of option axisValue (-100..+100) maps linearly to 0..100.
 */
export function computeAxisScores(
  answers: Readonly<Record<string, string>>,
): Record<AxisId, AxisScore> {
  const sums = {} as Record<AxisId, number>;
  const counts = {} as Record<AxisId, number>;

  for (const id of AXIS_ORDER) {
    sums[id] = 0;
    counts[id] = 0;
  }

  for (const [questionId, optionId] of Object.entries(answers)) {
    const question = QUESTION_MAP[questionId];
    if (!question) {
      continue;
    }
    const option = question.options.find((opt) => opt.id === optionId);
    if (!option) {
      continue;
    }
    sums[question.axisId] += option.axisValue;
    counts[question.axisId] += 1;
  }

  const scores = {} as Record<AxisId, AxisScore>;
  for (const id of AXIS_ORDER) {
    const count = counts[id];
    const avg = count > 0 ? sums[id] / count : 0;
    const normalized = Math.max(0, Math.min(100, Math.round((avg + 100) / 2)));
    scores[id] = {
      axisId: id,
      score: normalized,
      sampleCount: count,
    };
  }
  return scores;
}

export function computeSummaryMetrics(
  scores: Readonly<Record<AxisId, AxisScore>>,
): {meanDisplacement: number; strongAxisCount: number} {
  let totalDisp = 0;
  let strong = 0;
  let answeredAxes = 0;
  for (const id of AXIS_ORDER) {
    const entry = scores[id];
    if (entry.sampleCount <= 0) {
      continue;
    }
    answeredAxes += 1;
    const disp = Math.abs(entry.score - 50);
    totalDisp += disp;
    if (disp >= STRONG_DISPLACEMENT_THRESHOLD) {
      strong += 1;
    }
  }
  return {
    meanDisplacement:
      answeredAxes > 0 ? Math.round((totalDisp / answeredAxes) * 10) / 10 : 0,
    strongAxisCount: strong,
  };
}

export function buildResultSnapshot(
  id: string,
  mode: QuizMode,
  answers: Readonly<Record<string, string>>,
  totalQuestions: number,
  completedAt: string,
): ResultSnapshot {
  const scores = computeAxisScores(answers);
  const {meanDisplacement, strongAxisCount} = computeSummaryMetrics(scores);
  return {
    id,
    mode,
    completedAt,
    answeredCount: Object.keys(answers).length,
    totalQuestions,
    scores,
    answers: {...answers},
    meanDisplacement,
    strongAxisCount,
    isSharedSnapshot: false,
  };
}

export interface ResolvedValueContext {
  readonly name: string;
  readonly category: AxisGroup;
  readonly summary: string;
}

export interface ResolvedIdeologyContext {
  readonly name: string;
  readonly family: string;
  readonly category: AxisGroup;
  readonly summary: string;
}

function normalizeCategorySelection(
  category?: AxisGroup | 'All' | readonly AxisGroup[],
): readonly AxisGroup[] {
  if (!category || category === 'All') return [];
  return typeof category === 'string' ? [category] : category;
}

export function resolveValueContext(
  rule: ValueRule,
  category?: AxisGroup | 'All' | readonly AxisGroup[],
): ResolvedValueContext {
  const categories = normalizeCategorySelection(category);
  if (categories.length > 0) {
    for (const cat of categories) {
      const match = rule.contexts.find((ctx) => ctx.category === cat);
      if (match) {
        return {
          name: match.name ?? rule.name,
          category: match.category,
          summary: match.summary ?? rule.summary,
        };
      }
    }
  }
  return {
    name: rule.name,
    category: rule.chapter,
    summary: rule.summary,
  };
}

export function resolveIdeologyContext(
  ideology: IdeologyDef,
  category?: AxisGroup | 'All' | readonly AxisGroup[],
): ResolvedIdeologyContext {
  const categories = normalizeCategorySelection(category);
  if (categories.length > 0) {
    for (const cat of categories) {
      const match = ideology.contexts.find((ctx) => ctx.category === cat);
      if (match) {
        return {
          name: match.name ?? ideology.name,
          family: match.family ?? ideology.family,
          category: match.category,
          summary: match.summary ?? ideology.summary,
        };
      }
    }
  }
  return {
    name: ideology.name,
    family: ideology.family,
    category: ideology.chapter,
    summary: ideology.summary,
  };
}

export function doesValueBelongToCategory(rule: ValueRule, category: AxisGroup): boolean {
  return rule.chapter === category || rule.contexts.some((ctx) => ctx.category === category);
}

export function doesIdeologyBelongToCategory(ideology: IdeologyDef, category: AxisGroup): boolean {
  return ideology.chapter === category || ideology.contexts.some((ctx) => ctx.category === category);
}

export function doesIdeologyBelongToFamily(ideology: IdeologyDef, family: string): boolean {
  return (
    ideology.family === family ||
    ideology.families.includes(family) ||
    ideology.contexts.some((ctx) => ctx.family === family)
  );
}

/**
 * Audits Atom relations, Particle Value compositions, Ideology complexes, non-empty names,
 * and non-ism family labels across the dataset.
 */
export function validateAtomParticleGraph(): readonly string[] {
  const errors: string[] = [];

  for (const atom of ATOMS) {
    if (!atom.name.trim()) {
      errors.push(`Atom "${atom.id}" name must not be empty.`);
    }
    for (const incId of atom.incompatibleWith ?? []) {
      const target = ATOM_MAP[incId];
      if (!target) {
        errors.push(`Atom "${atom.id}" references missing incompatibleWith "${incId}".`);
      } else if (!(target.incompatibleWith ?? []).includes(atom.id)) {
        errors.push(`Asymmetric incompatibleWith between "${atom.id}" and "${incId}".`);
      }
    }
    for (const synId of atom.synthesizes ?? []) {
      if (!ATOM_MAP[synId]) {
        errors.push(`Atom "${atom.id}" references missing synthesizes "${synId}".`);
      }
    }
  }

  for (const rule of VALUE_RULES) {
    if (!rule.name.trim()) {
      errors.push(`Value "${rule.id}" name must not be empty.`);
    }
    for (const ctx of rule.contexts) {
      if (ctx.name !== undefined && !ctx.name.trim()) {
        errors.push(`Value "${rule.id}" context name must not be empty.`);
      }
    }
    const atomSet = new Set(rule.atomIds);
    for (const atomId of rule.atomIds) {
      const atom = ATOM_MAP[atomId];
      if (!atom) {
        errors.push(`Value "${rule.id}" references unknown Atom "${atomId}".`);
        continue;
      }
      for (const incId of atom.incompatibleWith ?? []) {
        if (atomSet.has(incId)) {
          errors.push(`Value "${rule.id}" combines incompatible Atoms "${atomId}" and "${incId}".`);
        }
      }
    }
  }

  for (const ideology of IDEOLOGIES) {
    if (!ideology.name.trim()) {
      errors.push(`Ideology "${ideology.id}" name must not be empty.`);
    }
    for (const ctx of ideology.contexts) {
      if (ctx.name !== undefined && !ctx.name.trim()) {
        errors.push(`Ideology "${ideology.id}" context name must not be empty.`);
      }
    }
    const atomSet = new Set(ideology.atomIds);
    for (const atomId of ideology.atomIds) {
      const atom = ATOM_MAP[atomId];
      if (!atom) {
        errors.push(`Ideology "${ideology.id}" references unknown Atom "${atomId}".`);
        continue;
      }
      for (const incId of atom.incompatibleWith ?? []) {
        if (atomSet.has(incId)) {
          errors.push(`Ideology "${ideology.id}" combines incompatible Atoms "${atomId}" and "${incId}".`);
        }
      }
    }
  }

  return errors;
}

/**
 * Evaluates starter Atoms strictly from selected quiz answers.
 */
export function evaluateAtoms(
  snapshot: ResultSnapshot,
): readonly AtomMatch[] {
  if (snapshot.isSharedSnapshot || Object.keys(snapshot.answers).length === 0) {
    return [];
  }

  const matches: AtomMatch[] = [];

  for (const atom of ATOMS) {
    const evidence: SupportingEvidence[] = [];
    let allMet = true;

    for (const cond of atom.conditions) {
      const chosenId = snapshot.answers[cond.questionId];
      if (!chosenId || !cond.optionIds.includes(chosenId)) {
        allMet = false;
        break;
      }
      const q = QUESTION_MAP[cond.questionId];
      const opt = q?.options.find((o) => o.id === chosenId);
      if (!q || !opt) {
        allMet = false;
        break;
      }
      evidence.push({
        label: q.prompt,
        detail: opt.label,
        axisId: q.axisId,
        questionId: q.id,
      });
    }

    if (allMet && evidence.length > 0) {
      matches.push({atom, evidence});
    }
  }

  return matches;
}

/**
 * Evaluates Values strictly from selected answers (never from aggregated axis scores).
 */
export function evaluateDerivedValues(
  snapshot: ResultSnapshot,
): readonly DerivedValueMatch[] {
  if (snapshot.isSharedSnapshot || Object.keys(snapshot.answers).length === 0) {
    return [];
  }

  const matches: DerivedValueMatch[] = [];

  for (const rule of VALUE_RULES) {
    const evidence: SupportingEvidence[] = [];
    let allMet = true;

    for (const cond of rule.conditions) {
      const chosenId = snapshot.answers[cond.questionId];
      if (!chosenId || !cond.optionIds.includes(chosenId)) {
        allMet = false;
        break;
      }
      const q = QUESTION_MAP[cond.questionId];
      const opt = q?.options.find((o) => o.id === chosenId);
      if (!q || !opt) {
        allMet = false;
        break;
      }
      evidence.push({
        label: q.prompt,
        detail: opt.label,
        axisId: q.axisId,
        questionId: q.id,
      });
    }

    if (allMet && evidence.length > 0) {
      matches.push({rule, evidence});
    }
  }

  return matches;
}

function scoreIdeologyByAnswers(
  answers: Readonly<Record<string, string>>,
  ideology: IdeologyDef,
  chapterFilter?: AxisGroup,
): IdeologyMatch {
  const scopedCriteria = chapterFilter
    ? ideology.criteria.filter((crit) => {
        const q = QUESTION_MAP[crit.questionId];
        return q ? AXIS_MAP[q.axisId].chapter === chapterFilter : false;
      })
    : ideology.criteria;

  let evaluatedQuestions = 0;
  let exactMatches = 0;
  let closeMatches = 0;
  let weightedPoints = 0;

  for (const crit of scopedCriteria) {
    const chosen = answers[crit.questionId];
    if (!chosen) {
      continue;
    }
    evaluatedQuestions += 1;
    if (crit.exactOptionIds.includes(chosen)) {
      exactMatches += 1;
      weightedPoints += 1;
    } else if (crit.closeOptionIds?.includes(chosen)) {
      closeMatches += 1;
      weightedPoints += 0.45;
    }
  }

  const similarity =
    evaluatedQuestions > 0
      ? Math.max(0, Math.min(100, Math.round((weightedPoints / evaluatedQuestions) * 100)))
      : 0;

  return {
    ideology,
    similarity,
    exactMatches,
    closeMatches,
    evaluatedQuestions,
    totalCriteria: scopedCriteria.length,
  };
}

function compareIdeologyMatches(a: IdeologyMatch, b: IdeologyMatch): number {
  return (
    b.similarity - a.similarity ||
    b.exactMatches - a.exactMatches ||
    b.closeMatches - a.closeMatches ||
    b.evaluatedQuestions - a.evaluatedQuestions ||
    a.ideology.name.localeCompare(b.ideology.name)
  );
}

/**
 * Matches all Ideologies strictly from raw quiz answers (`snapshot.answers`),
 * completely independent of 20-axis averages and derived Values.
 */
export function matchIdeologies(
  snapshot: ResultSnapshot,
): readonly IdeologyMatch[] {
  if (snapshot.isSharedSnapshot || Object.keys(snapshot.answers).length === 0) {
    return [];
  }

  const evaluated = IDEOLOGIES.map((ideology) =>
    scoreIdeologyByAnswers(snapshot.answers, ideology),
  ).filter((m) => m.evaluatedQuestions > 0);

  return evaluated.sort(compareIdeologyMatches);
}

/**
 * Finds the closest distinct Ideology per Group (Governance, Economy, Society, Ethics, Philosophy)
 * strictly from answered questions belonging to that Group.
 */
export function findClosestByGroup(
  snapshot: ResultSnapshot,
  excludeIdeologyId?: string,
): readonly GroupMatch[] {
  if (snapshot.isSharedSnapshot || Object.keys(snapshot.answers).length === 0) {
    return [];
  }

  const picked = new Set<string>(excludeIdeologyId ? [excludeIdeologyId] : []);
  const output: GroupMatch[] = [];

  for (const chapter of AXIS_GROUPS) {
    const candidates = IDEOLOGIES.filter((idg) => !picked.has(idg.id))
      .map((idg) => scoreIdeologyByAnswers(snapshot.answers, idg, chapter))
      .filter((m) => m.evaluatedQuestions > 0)
      .sort(compareIdeologyMatches);

    const best = candidates[0];
    if (best) {
      picked.add(best.ideology.id);
      output.push({chapter, match: best});
    }
  }

  return output;
}

/**
 * Breaks down every question criterion of an Ideology against a set of quiz answers.
 */
export function compareIdeologyWithAnswers(
  ideology: IdeologyDef,
  answers: Readonly<Record<string, string>>,
): readonly IdeologyCriterionInspection[] {
  const rows: IdeologyCriterionInspection[] = [];
  for (const crit of ideology.criteria) {
    const q = QUESTION_MAP[crit.questionId];
    if (!q) continue;
    const chosenId = answers[crit.questionId];
    const chosenOpt = chosenId ? q.options.find((o) => o.id === chosenId) : undefined;
    const expectedLabels = crit.exactOptionIds.map(
      (id) => q.options.find((o) => o.id === id)?.label ?? id,
    );
    const closeLabels = (crit.closeOptionIds ?? []).map(
      (id) => q.options.find((o) => o.id === id)?.label ?? id,
    );

    let status: IdeologyCriterionInspection['status'] = 'unanswered';
    if (chosenId) {
      if (crit.exactOptionIds.includes(chosenId)) {
        status = 'exact';
      } else if (crit.closeOptionIds?.includes(chosenId)) {
        status = 'close';
      } else {
        status = 'different';
      }
    }

    rows.push({
      questionId: q.id,
      axisId: q.axisId,
      chapter: AXIS_MAP[q.axisId].chapter,
      prompt: q.prompt,
      userAnswerLabel: chosenOpt?.label ?? null,
      expectedLabels,
      closeLabels,
      status,
    });
  }
  return rows;
}

/**
 * Finds rare answer pairings directly across the Ideologies' question criteria.
 * Uses only strong non-neutral answers (|axisValue| >= 50), at most one representative
 * question per axis so findings remain diverse across the 20 axes.
 */
export function findContradictions(
  snapshot: ResultSnapshot,
  max = 10,
): readonly ContradictionMatch[] {
  if (snapshot.isSharedSnapshot || Object.keys(snapshot.answers).length === 0) {
    return [];
  }

  interface StrongAnswer {
    readonly questionId: string;
    readonly axisId: AxisId;
    readonly answerLabel: string;
    readonly axisValue: number;
    readonly matching: ReadonlySet<IdeologyDef>;
  }

  const bestByAxis = new Map<AxisId, StrongAnswer>();

  for (const [questionId, optionId] of Object.entries(snapshot.answers)) {
    const q = QUESTION_MAP[questionId];
    if (!q) continue;
    const opt = q.options.find((o) => o.id === optionId);
    if (!opt || Math.abs(opt.axisValue) < 50) continue;

    const matching = new Set(
      IDEOLOGIES.filter((idg) =>
        idg.criteria.some(
          (crit) => crit.questionId === questionId && crit.exactOptionIds.includes(optionId),
        ),
      ),
    );
    if (matching.size === 0) continue;

    const existing = bestByAxis.get(q.axisId);
    if (
      !existing ||
      Math.abs(opt.axisValue) > Math.abs(existing.axisValue) ||
      (Math.abs(opt.axisValue) === Math.abs(existing.axisValue) && q.tier < (QUESTION_MAP[existing.questionId]?.tier ?? 9))
    ) {
      bestByAxis.set(q.axisId, {
        questionId,
        axisId: q.axisId,
        answerLabel: opt.label,
        axisValue: opt.axisValue,
        matching,
      });
    }
  }

  const candidates = [...bestByAxis.values()];
  const pairs: ContradictionMatch[] = [];

  for (let i = 0; i < candidates.length; i += 1) {
    for (let j = i + 1; j < candidates.length; j += 1) {
      const a = candidates[i];
      const b = candidates[j];
      const shared = [...a.matching].filter((idg) => b.matching.has(idg));
      const ratio = (shared.length * IDEOLOGIES.length) / (a.matching.size * b.matching.size);
      if (ratio < 0.45) {
        pairs.push({
          questionA: a.questionId,
          axisA: a.axisId,
          answerA: a.answerLabel,
          axisValueA: a.axisValue,
          questionB: b.questionId,
          axisB: b.axisId,
          answerB: b.answerLabel,
          axisValueB: b.axisValue,
          ratio: Math.round(ratio * 100) / 100,
          sharedCount: shared.length,
          sharedNames: shared.slice(0, 6).map((idg) => idg.name),
          totalIdeologies: IDEOLOGIES.length,
        });
      }
    }
  }

  pairs.sort(
    (x, y) =>
      x.ratio - y.ratio ||
      x.sharedCount - y.sharedCount ||
      Math.abs(y.axisValueA) + Math.abs(y.axisValueB) - (Math.abs(x.axisValueA) + Math.abs(x.axisValueB)),
  );

  const picked: ContradictionMatch[] = [];
  const used = new Set<AxisId>();
  for (const pair of pairs) {
    if (picked.length >= max) break;
    if (used.has(pair.axisA) || used.has(pair.axisB)) continue;
    used.add(pair.axisA);
    used.add(pair.axisB);
    picked.push(pair);
  }

  return picked;
}

export function isBalancedScore(score: number): boolean {
  return Math.abs(score - 50) < BALANCED_THRESHOLD;
}

export function getDominantPoleLabel(axisId: AxisId, score: number): string {
  const axis = AXIS_MAP[axisId];
  if (isBalancedScore(score)) {
    return 'Balanced';
  }
  return score < 50 ? axis.poleA.term : axis.poleB.term;
}

export function getIntensityLabel(score: number): string {
  const d = Math.abs(score - 50);
  if (d < BALANCED_THRESHOLD) return 'Balanced';
  if (d < STRONG_DISPLACEMENT_THRESHOLD) return 'Leaning';
  if (d < 38) return 'Strong';
  return 'Very Strong';
}

export function getAllAxesOrdered() {
  return AXES;
}

export type ConfidenceLevel = 'Preliminary' | 'Moderate' | 'High' | 'Complete';

export interface ConfidenceAssessment {
  readonly level: ConfidenceLevel;
  readonly axesCovered: number;
  readonly totalAxes: number;
  readonly criteriaEvaluated: number;
  readonly totalCriteria: number;
  readonly criteriaCoveragePct: number;
  readonly summary: string;
}

export function assessResultConfidence(
  snapshot: ResultSnapshot,
  topMatch: IdeologyMatch | null,
): ConfidenceAssessment {
  const axesCovered = AXIS_ORDER.filter((id) => snapshot.scores[id].sampleCount > 0).length;
  const criteriaEvaluated = topMatch?.evaluatedQuestions ?? 0;
  const totalCriteria = topMatch?.totalCriteria ?? 0;
  const criteriaCoveragePct =
    totalCriteria > 0 ? Math.round((criteriaEvaluated / totalCriteria) * 100) : 0;

  let level: ConfidenceLevel;
  let summary: string;

  if (snapshot.answeredCount >= 100 && axesCovered === 20 && (!topMatch || criteriaCoveragePct >= 90)) {
    level = 'Complete';
    summary = 'Full or near-full cross-disciplinary coverage across all 20 axes.';
  } else if (snapshot.answeredCount >= 28 && axesCovered >= 16 && (!topMatch || criteriaCoveragePct >= 60)) {
    level = 'High';
    summary = 'Strong axis breadth and reliable Ideology criteria coverage.';
  } else if (snapshot.answeredCount >= 10 && (!topMatch || criteriaCoveragePct >= 30)) {
    level = 'Moderate';
    summary = 'Good directional signal; answering more questions sharpens Ideology separation.';
  } else {
    level = 'Preliminary';
    summary = 'Early snapshot from a small question sample, so treat percentages as tentative.';
  }

  return {
    level,
    axesCovered,
    totalAxes: AXIS_ORDER.length,
    criteriaEvaluated,
    totalCriteria,
    criteriaCoveragePct,
    summary,
  };
}

/**
 * Derives approximate 0..100 axis coordinates for an Ideology directly from its
 * exact question criteria (omitting axes the Ideology has no criteria on).
 */
export function computeIdeologyReferenceScores(
  ideology: IdeologyDef,
): Partial<Readonly<Record<AxisId, number>>> {
  const sums = new Map<AxisId, number>();
  const counts = new Map<AxisId, number>();

  for (const crit of ideology.criteria) {
    const q = QUESTION_MAP[crit.questionId];
    if (!q || crit.exactOptionIds.length === 0) continue;
    let optSum = 0;
    let optCount = 0;
    for (const optId of crit.exactOptionIds) {
      const opt = q.options.find((o) => o.id === optId);
      if (opt) {
        optSum += opt.axisValue;
        optCount += 1;
      }
    }
    if (optCount > 0) {
      const avgVal = optSum / optCount;
      sums.set(q.axisId, (sums.get(q.axisId) ?? 0) + avgVal);
      counts.set(q.axisId, (counts.get(q.axisId) ?? 0) + 1);
    }
  }

  const out: Partial<Record<AxisId, number>> = {};
  for (const [axisId, sum] of sums.entries()) {
    const cnt = counts.get(axisId) ?? 1;
    const avg = sum / cnt;
    out[axisId] = Math.max(0, Math.min(100, Math.round((avg + 100) / 2)));
  }
  return out;
}


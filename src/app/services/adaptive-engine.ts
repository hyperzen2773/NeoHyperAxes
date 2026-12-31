import {AXIS_MAP, AXIS_ORDER} from '../data/axes';
import {IDEOLOGIES} from '../data/ideologies';
import {AxisGroup, AxisId, QuestionDef} from '../data/models';
import {ALL_QUESTIONS, QUESTION_MAP} from '../data/questions';
import {VALUE_RULES} from '../data/values';

interface QuestionSplitterMeta {
  readonly ideologyRefs: number;
  readonly splitterEntropy: number;
  readonly valueRefs: number;
  readonly baseScore: number;
}

const QUESTION_META: Readonly<Record<string, QuestionSplitterMeta>> = (() => {
  const counts = new Map<string, Map<string, number>>();
  const totalRefs = new Map<string, number>();
  const valueRefs = new Map<string, number>();

  for (const q of ALL_QUESTIONS) {
    counts.set(q.id, new Map());
    totalRefs.set(q.id, 0);
    valueRefs.set(q.id, 0);
  }

  for (const idg of IDEOLOGIES) {
    for (const crit of idg.criteria) {
      totalRefs.set(crit.questionId, (totalRefs.get(crit.questionId) ?? 0) + 1);
      const optMap = counts.get(crit.questionId);
      if (optMap) {
        for (const optId of crit.exactOptionIds) {
          optMap.set(optId, (optMap.get(optId) ?? 0) + 1);
        }
      }
    }
  }

  for (const rule of VALUE_RULES) {
    for (const cond of rule.conditions) {
      valueRefs.set(cond.questionId, (valueRefs.get(cond.questionId) ?? 0) + 1);
    }
  }

  const result: Record<string, QuestionSplitterMeta> = {};
  for (const q of ALL_QUESTIONS) {
    const refs = totalRefs.get(q.id) ?? 0;
    const optMap = counts.get(q.id);
    let entropy = 0;
    if (optMap && refs > 0) {
      let sum = 0;
      for (const c of optMap.values()) sum += c;
      if (sum > 0) {
        for (const c of optMap.values()) {
          const p = c / sum;
          if (p > 0) entropy -= p * Math.log2(p);
        }
      }
    }
    const vRefs = valueRefs.get(q.id) ?? 0;
    const tierBonus = q.tier === 1 ? 0.35 : q.tier === 2 ? 0.15 : 0;
    // Scale to ~0..6 range combining reach across 360 ideologies + balance across options + Value relevance
    const reachNorm = refs / IDEOLOGIES.length;
    const baseScore = reachNorm * 4.5 + entropy * 0.9 + Math.min(vRefs, 3) * 0.15 + tierBonus;
    result[q.id] = {
      ideologyRefs: refs,
      splitterEntropy: entropy,
      valueRefs: vRefs,
      baseScore,
    };
  }
  return result;
})();

function seededNoise(seed: number, questionId: string, step: number): number {
  let h = (seed ^ (step * 0x9e3779b9)) >>> 0;
  for (let i = 0; i < questionId.length; i += 1) {
    h = Math.imul(h ^ questionId.charCodeAt(i), 0x01000193) >>> 0;
  }
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function getQuestionSplitterScore(questionId: string): number {
  return QUESTION_META[questionId]?.baseScore ?? 0;
}

export function getQuestionIdeologyRefCount(questionId: string): number {
  return QUESTION_META[questionId]?.ideologyRefs ?? 0;
}

export interface AdaptivePickParams {
  readonly targetCount: number;
  readonly seed: number;
  readonly askedIds: readonly string[];
  readonly excludedIds?: readonly string[];
  readonly answers: Readonly<Record<string, string>>;
  readonly preferSameAxisId?: AxisId | null;
}

/**
 * Hybrid 1 + 2 Question Selector:
 * - Phase 1 (Opening: first ~20%, 1..5 Qs): Global Ideology-Splitter across distinct chapters
 *   to eliminate cold-start bias and rapidly partition the 360-ideology space.
 * - Phase 2 (Adaptive): Ranks leading candidate ideologies from current answers and picks the
 *   remaining question with the highest tie-breaking separation among those top candidates,
 *   balanced with an unseen-axis coverage boost.
 */
export function pickNextHybridQuestion(params: AdaptivePickParams): QuestionDef | null {
  const askedSet = new Set(params.askedIds);
  const excludedSet = new Set(params.excludedIds ?? []);

  let pool = ALL_QUESTIONS.filter((q) => !askedSet.has(q.id) && !excludedSet.has(q.id));
  if (pool.length === 0) {
    // Fallback if excluded pool exhausted everything else
    pool = ALL_QUESTIONS.filter((q) => !askedSet.has(q.id));
  }
  if (pool.length === 0) {
    return null;
  }

  const step = params.askedIds.length;
  const openingCount = Math.min(params.targetCount, Math.max(1, Math.min(5, Math.ceil(params.targetCount * 0.2))));
  const answeredEntries = Object.entries(params.answers);

  const askedChapters = new Set<AxisGroup>();
  const askedAxisCounts = new Map<AxisId, number>();
  for (const id of AXIS_ORDER) askedAxisCounts.set(id, 0);
  for (const qId of params.askedIds) {
    const q = QUESTION_MAP[qId];
    if (!q) continue;
    askedChapters.add(AXIS_MAP[q.axisId].chapter);
    askedAxisCounts.set(q.axisId, (askedAxisCounts.get(q.axisId) ?? 0) + 1);
  }

  // Phase 1: Global Ideology-Splitter opening across chapters
  if (step < openingCount || answeredEntries.length === 0) {
    let bestQ = pool[0];
    let bestScore = -Infinity;

    for (const q of pool) {
      const ch = AXIS_MAP[q.axisId].chapter;
      const chapterBonus = askedChapters.has(ch) ? 0 : 20;
      const axisBonus = (askedAxisCounts.get(q.axisId) ?? 0) === 0 ? 4 : 0;
      const sameAxisBonus = params.preferSameAxisId && q.axisId === params.preferSameAxisId ? 1.5 : 0;
      const splitter = getQuestionSplitterScore(q.id);
      const jitter = seededNoise(params.seed, q.id, step) * 0.08;
      const total = chapterBonus + axisBonus + sameAxisBonus + splitter + jitter;
      if (total > bestScore) {
        bestScore = total;
        bestQ = q;
      }
    }
    return bestQ;
  }

  // Phase 2: Adaptive tie-breaking among top candidate ideologies + axis coverage guard
  const candidateScores = IDEOLOGIES.map((idg) => {
    let evaluated = 0;
    let pts = 0;
    for (const crit of idg.criteria) {
      const chosen = params.answers[crit.questionId];
      if (!chosen) continue;
      evaluated += 1;
      if (crit.exactOptionIds.includes(chosen)) pts += 1;
      else if (crit.closeOptionIds?.includes(chosen)) pts += 0.45;
    }
    const similarity = evaluated > 0 ? pts / evaluated : 0;
    return {idg, similarity, evaluated, pts};
  }).sort((a, b) => b.similarity - a.similarity || b.pts - a.pts);

  // Particle Value co-occurrence targets: boost unanswered questions completing partially met multi-condition Values
  const particleBoostByQuestion = new Map<string, number>();
  for (const rule of VALUE_RULES) {
    if (rule.conditions.length < 2) continue;
    let metCount = 0;
    let blocked = false;
    const missingQIds: string[] = [];

    for (const cond of rule.conditions) {
      const chosen = params.answers[cond.questionId];
      if (!chosen) {
        missingQIds.push(cond.questionId);
      } else if (cond.optionIds.includes(chosen)) {
        metCount += 1;
      } else {
        blocked = true;
        break;
      }
    }

    if (!blocked && metCount > 0 && missingQIds.length > 0) {
      const stepBoost = missingQIds.length === 1 ? 0.95 : 0.45;
      for (const qId of missingQIds) {
        particleBoostByQuestion.set(qId, Math.min(1.75, (particleBoostByQuestion.get(qId) ?? 0) + stepBoost));
      }
    }
  }

  const topK = candidateScores.slice(0, 16);

  let bestQ = pool[0];
  let bestScore = -Infinity;

  for (const q of pool) {
    // How sharply does this question partition the current top-16 candidate ideologies?
    const optionWeights = new Map<string, number>();
    let totalWeightInTop = 0;

    for (let rank = 0; rank < topK.length; rank += 1) {
      const cand = topK[rank];
      const crit = cand.idg.criteria.find((c) => c.questionId === q.id);
      if (!crit) continue;
      const rankWeight = (1 + cand.similarity) * (1 - rank * 0.03);
      totalWeightInTop += rankWeight;
      const share = rankWeight / crit.exactOptionIds.length;
      for (const optId of crit.exactOptionIds) {
        optionWeights.set(optId, (optionWeights.get(optId) ?? 0) + share);
      }
    }

    let separationEntropy = 0;
    if (totalWeightInTop > 0) {
      for (const w of optionWeights.values()) {
        const p = w / totalWeightInTop;
        if (p > 0) separationEntropy -= p * Math.log2(p);
      }
    }

    const adaptiveScore = totalWeightInTop * 0.28 + separationEntropy * 1.65;
    const valueBoost = particleBoostByQuestion.get(q.id) ?? 0;
    const axisCount = askedAxisCounts.get(q.axisId) ?? 0;
    const coverageBonus = axisCount === 0 ? 2.1 : axisCount === 1 ? 0.65 : 0;
    const sameAxisBonus = params.preferSameAxisId && q.axisId === params.preferSameAxisId ? 1.8 : 0;
    const splitterBase = getQuestionSplitterScore(q.id) * 0.22;
    const jitter = seededNoise(params.seed, q.id, step) * 0.05;

    const total = adaptiveScore + valueBoost + coverageBonus + sameAxisBonus + splitterBase + jitter;
    if (total > bestScore) {
      bestScore = total;
      bestQ = q;
    }
  }

  return bestQ;
}

/**
 * Counts how many unasked & non-excluded questions remain in the 120-question pool.
 */
export function countAvailableSwapPool(
  askedIds: readonly string[],
  excludedIds: readonly string[],
): number {
  const askedSet = new Set(askedIds);
  const excludedSet = new Set(excludedIds);
  return ALL_QUESTIONS.filter((q) => !askedSet.has(q.id) && !excludedSet.has(q.id)).length;
}

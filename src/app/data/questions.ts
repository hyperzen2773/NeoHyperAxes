import {AxisId, QuestionDef, QuizMode} from './models';
import {QUESTIONS_ECONOMY} from './questions-economy';
import {QUESTIONS_ETHICS} from './questions-culture-ethics';
import {QUESTIONS_GOVERNANCE} from './questions-governance';
import {QUESTIONS_PHILOSOPHY} from './questions-philosophy-biosphere';
import {QUESTIONS_SOCIETY} from './questions-society';

export const ALL_QUESTIONS: readonly QuestionDef[] = [
  ...QUESTIONS_GOVERNANCE,
  ...QUESTIONS_ECONOMY,
  ...QUESTIONS_SOCIETY,
  ...QUESTIONS_ETHICS,
  ...QUESTIONS_PHILOSOPHY,
];

export const QUESTION_MAP: Readonly<Record<string, QuestionDef>> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, QuestionDef>,
);

/** Deterministic PRNG (Mulberry32) for reproducible session shuffles. */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function deterministicShuffle<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  const rand = mulberry32(seed);
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

/**
 * Returns the static tier-scoped question bank (Tier 1 for <=30, Tier 1–2 for <=60,
 * and all 120 questions above 60). Used for legacy v1/v2 codecs and reference checks.
 */
export function getQuestionsForMode(mode: QuizMode): readonly QuestionDef[] {
  const maxTier = mode <= 30 ? 1 : mode <= 60 ? 2 : 3;
  return ALL_QUESTIONS.filter((q) => q.tier <= maxTier);
}

export function getQuestionCountByAxis(
  axisId: AxisId,
  mode: QuizMode,
): number {
  const maxTier = mode <= 30 ? 1 : mode <= 60 ? 2 : 3;
  return ALL_QUESTIONS.filter((q) => q.axisId === axisId && q.tier <= maxTier).length;
}

export function getShuffledOptionsForQuestion(
  question: QuestionDef,
  sessionSeed: number,
) {
  let hash = sessionSeed >>> 0;
  for (let i = 0; i < question.id.length; i += 1) {
    hash = Math.imul(hash ^ question.id.charCodeAt(i), 0x01000193) >>> 0;
  }
  return deterministicShuffle(question.options, hash);
}

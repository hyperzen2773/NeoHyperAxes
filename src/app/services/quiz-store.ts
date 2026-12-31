import {isPlatformBrowser} from '@angular/common';
import {computed, DestroyRef, inject, Injectable, PLATFORM_ID, signal} from '@angular/core';
import {AXIS_ORDER} from '../data/axes';
import {AxisId, AxisScore, QuizMode, QuizSession, ResultSnapshot} from '../data/models';
import {ALL_QUESTIONS, QUESTION_MAP} from '../data/questions';
import {countAvailableSwapPool, pickNextHybridQuestion} from './adaptive-engine';
import {buildResultSnapshot, computeSummaryMetrics} from './scoring';
import {decodeShareCode} from './share-codec';

// Preserve exact localStorage keys so existing user sessions and history remain intact.
const SESSION_KEY = 'neohyperaxes.active_session.v1';
const DRAFTS_KEY = 'neohyperaxes.drafts.v1';
const HISTORY_KEY = 'neohyperaxes.history.v1';
const LATEST_KEY = 'neohyperaxes.latest_result.v1';
const MAX_HISTORY_ENTRIES = 30;
const MAX_DRAFTS = 12;

function isValidMode(mode: unknown): mode is QuizMode {
  return typeof mode === 'number' && Number.isInteger(mode) && mode >= 1 && mode <= ALL_QUESTIONS.length;
}

function sanitizeSnapshot(value: unknown): ResultSnapshot | null {
  if (!value || typeof value !== 'object') return null;
  const candidate = value as Partial<ResultSnapshot>;
  if (typeof candidate.id !== 'string' || !candidate.id || !isValidMode(candidate.mode)) {
    return null;
  }
  if (!candidate.scores || typeof candidate.scores !== 'object') return null;
  const scores = {} as Record<AxisId, AxisScore>;
  for (const axisId of AXIS_ORDER) {
    const entry = candidate.scores[axisId];
    if (
      !entry ||
      typeof entry.score !== 'number' ||
      !Number.isFinite(entry.score) ||
      typeof entry.sampleCount !== 'number' ||
      !Number.isFinite(entry.sampleCount)
    ) {
      return null;
    }
    scores[axisId] = {
      axisId,
      score: Math.max(0, Math.min(100, Math.round(entry.score))),
      sampleCount: Math.max(0, Math.floor(entry.sampleCount)),
    };
  }
  if (!candidate.answers || typeof candidate.answers !== 'object') return null;
  const answers: Record<string, string> = {};
  for (const [qId, optId] of Object.entries(candidate.answers)) {
    if (typeof optId !== 'string') continue;
    const question = QUESTION_MAP[qId];
    if (question && question.options.some((o) => o.id === optId)) {
      answers[qId] = optId;
    }
  }
  const computedMetrics = computeSummaryMetrics(scores);
  const totalQuestions =
    typeof candidate.totalQuestions === 'number' && Number.isFinite(candidate.totalQuestions) && candidate.totalQuestions >= 1
      ? Math.min(ALL_QUESTIONS.length, Math.round(candidate.totalQuestions))
      : candidate.mode;
  const answeredCount =
    typeof candidate.answeredCount === 'number' && Number.isFinite(candidate.answeredCount) && candidate.answeredCount >= 0
      ? Math.floor(candidate.answeredCount)
      : Object.keys(answers).length;
  const meanDisplacement =
    typeof candidate.meanDisplacement === 'number' && Number.isFinite(candidate.meanDisplacement)
      ? candidate.meanDisplacement
      : computedMetrics.meanDisplacement;
  const strongAxisCount =
    typeof candidate.strongAxisCount === 'number' && Number.isFinite(candidate.strongAxisCount)
      ? candidate.strongAxisCount
      : computedMetrics.strongAxisCount;

  return {
    id: candidate.id,
    mode: candidate.mode,
    completedAt: typeof candidate.completedAt === 'string' ? candidate.completedAt : new Date().toISOString(),
    answeredCount,
    totalQuestions,
    scores,
    answers,
    meanDisplacement,
    strongAxisCount,
    isSharedSnapshot: Boolean(candidate.isSharedSnapshot),
  };
}

function sanitizeSession(value: unknown): QuizSession | null {
  if (!value || typeof value !== 'object') return null;
  const candidate = value as Partial<QuizSession>;
  if (
    typeof candidate.id !== 'string' ||
    !isValidMode(candidate.mode) ||
    typeof candidate.seed !== 'number' ||
    !Array.isArray(candidate.questionIds) ||
    candidate.questionIds.length === 0 ||
    typeof candidate.currentIndex !== 'number' ||
    !candidate.answers ||
    typeof candidate.answers !== 'object'
  ) {
    return null;
  }

  const validQuestionIds = candidate.questionIds.filter(
    (id): id is string => typeof id === 'string' && Boolean(QUESTION_MAP[id]),
  );
  if (validQuestionIds.length === 0) {
    return null;
  }

  const validExcluded = Array.isArray(candidate.excludedQuestionIds)
    ? candidate.excludedQuestionIds.filter(
        (id): id is string => typeof id === 'string' && Boolean(QUESTION_MAP[id]),
      )
    : [];

  const validAnswers: Record<string, string> = {};
  for (const [qId, optId] of Object.entries(candidate.answers)) {
    if (typeof optId !== 'string') continue;
    const question = QUESTION_MAP[qId];
    if (question && question.options.some((o) => o.id === optId)) {
      validAnswers[qId] = optId;
    }
  }

  const clampedIndex = Math.max(
    0,
    Math.min(validQuestionIds.length - 1, Math.floor(candidate.currentIndex)),
  );
  const now = new Date().toISOString();

  return {
    id: candidate.id,
    mode: candidate.mode,
    seed: candidate.seed,
    questionIds: validQuestionIds,
    excludedQuestionIds: validExcluded,
    currentIndex: clampedIndex,
    answers: validAnswers,
    startedAt: typeof candidate.startedAt === 'string' ? candidate.startedAt : now,
    updatedAt: typeof candidate.updatedAt === 'string' ? candidate.updatedAt : now,
  };
}

@Injectable({providedIn: 'root'})
export class QuizStore {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly drafts = signal<readonly QuizSession[]>([]);
  readonly activeDraftId = signal<string | null>(null);
  readonly activeSession = computed<QuizSession | null>(() => {
    const id = this.activeDraftId();
    const list = this.drafts();
    if (id) {
      const found = list.find((d) => d.id === id);
      if (found) return found;
    }
    return list[0] ?? null;
  });

  readonly history = signal<readonly ResultSnapshot[]>([]);
  readonly currentResult = signal<ResultSnapshot | null>(null);
  readonly sharedResult = signal<ResultSnapshot | null>(null);
  readonly previewSnapshot = signal<ResultSnapshot | null>(null);
  readonly previewDraftId = signal<string | null>(null);
  readonly toastMessage = signal<string | null>(null);
  readonly storageWarning = signal<string | null>(null);

  readonly hasActiveSession = computed(() => this.activeSession() !== null);
  readonly activeAnsweredCount = computed(() => {
    const session = this.activeSession();
    return session ? Object.keys(session.answers).length : 0;
  });
  readonly availableSwapCount = computed(() => {
    const session = this.activeSession();
    if (!session) return 0;
    return countAvailableSwapPool(session.questionIds, session.excludedQuestionIds);
  });

  private readonly destroyRef = inject(DestroyRef);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    if (this.isBrowser) {
      this.hydrateFromStorage();
    }
    this.destroyRef.onDestroy(() => {
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
        this.toastTimer = null;
      }
    });
  }

  private hydrateFromStorage(): void {
    const draftMap = new Map<string, QuizSession>();

    try {
      const rawDrafts = localStorage.getItem(DRAFTS_KEY);
      if (rawDrafts) {
        const parsed: unknown = JSON.parse(rawDrafts);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            const sanitized = sanitizeSession(item);
            if (sanitized && !draftMap.has(sanitized.id)) {
              draftMap.set(sanitized.id, sanitized);
            }
          }
        } else {
          this.safeRemove(DRAFTS_KEY);
        }
      }
    } catch {
      this.safeRemove(DRAFTS_KEY);
    }

    let preferredActiveId: string | null = null;
    try {
      const rawSession = localStorage.getItem(SESSION_KEY);
      if (rawSession) {
        const sanitized = sanitizeSession(JSON.parse(rawSession));
        if (sanitized) {
          const existing = draftMap.get(sanitized.id);
          if (!existing || sanitized.updatedAt > existing.updatedAt) {
            draftMap.set(sanitized.id, sanitized);
          }
          preferredActiveId = sanitized.id;
        } else {
          this.safeRemove(SESSION_KEY);
        }
      }
    } catch {
      this.storageWarning.set('Could not restore the saved quiz session, so it was reset.');
      this.safeRemove(SESSION_KEY);
    }

    const loadedDrafts = [...draftMap.values()]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, MAX_DRAFTS);

    if (loadedDrafts.length > 0) {
      this.drafts.set(loadedDrafts);
      const hasPreferred = preferredActiveId && loadedDrafts.some((d) => d.id === preferredActiveId);
      this.activeDraftId.set(hasPreferred ? preferredActiveId : loadedDrafts[0].id);
    }

    try {
      const rawHistory = localStorage.getItem(HISTORY_KEY);
      if (rawHistory) {
        const parsed: unknown = JSON.parse(rawHistory);
        if (Array.isArray(parsed)) {
          this.history.set(
            parsed.map(sanitizeSnapshot).filter((item): item is ResultSnapshot => item !== null),
          );
        } else {
          this.safeRemove(HISTORY_KEY);
        }
      }
    } catch {
      this.safeRemove(HISTORY_KEY);
    }

    try {
      const rawLatest = localStorage.getItem(LATEST_KEY);
      if (rawLatest) {
        const sanitizedLatest = sanitizeSnapshot(JSON.parse(rawLatest));
        if (sanitizedLatest) {
          this.currentResult.set(sanitizedLatest);
        } else {
          this.safeRemove(LATEST_KEY);
        }
      }
    } catch {
      this.safeRemove(LATEST_KEY);
    }
  }

  startNewSession(questionCount: number): QuizSession {
    const clampedCount = Math.max(1, Math.min(ALL_QUESTIONS.length, Math.round(questionCount)));
    const seed = Math.floor(Math.random() * 0x7fffffff);
    const firstQuestion = pickNextHybridQuestion({
      targetCount: clampedCount,
      seed,
      askedIds: [],
      excludedIds: [],
      answers: {},
    });

    const now = new Date().toISOString();
    const session: QuizSession = {
      id: `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      mode: clampedCount,
      seed,
      questionIds: firstQuestion ? [firstQuestion.id] : [],
      excludedQuestionIds: [],
      currentIndex: 0,
      answers: {},
      startedAt: now,
      updatedAt: now,
    };

    const nextDrafts = [session, ...this.drafts()].slice(0, MAX_DRAFTS);
    this.drafts.set(nextDrafts);
    this.activeDraftId.set(session.id);
    this.previewSnapshot.set(null);
    this.previewDraftId.set(null);
    this.persistDrafts(session, nextDrafts);
    return session;
  }

  resumeDraft(draftId: string): QuizSession | null {
    const found = this.drafts().find((d) => d.id === draftId);
    if (!found) return null;
    this.previewSnapshot.set(null);
    this.previewDraftId.set(null);
    this.updateSession(found);
    return found;
  }

  selectAnswer(questionId: string, optionId: string): void {
    const session = this.activeSession();
    const question = QUESTION_MAP[questionId];
    if (!session || !question || !question.options.some((o) => o.id === optionId)) {
      return;
    }
    const next: QuizSession = {
      ...session,
      answers: {
        ...session.answers,
        [questionId]: optionId,
      },
      updatedAt: new Date().toISOString(),
    };
    this.updateSession(next);
  }

  clearAnswer(questionId: string): void {
    const session = this.activeSession();
    if (!session || !(questionId in session.answers)) return;
    const nextAnswers = {...session.answers};
    delete nextAnswers[questionId];
    const next: QuizSession = {
      ...session,
      answers: nextAnswers,
      updatedAt: new Date().toISOString(),
    };
    this.updateSession(next);
  }

  goToIndex(index: number): void {
    const session = this.activeSession();
    if (!session) return;
    const clamped = Math.max(0, Math.min(session.questionIds.length - 1, Math.floor(index)));
    const next: QuizSession = {
      ...session,
      currentIndex: clamped,
      updatedAt: new Date().toISOString(),
    };
    this.updateSession(next);
  }

  /**
   * Moves forward to the next question. If already at the adaptive frontier and
   * opened questions < targetCount (session.mode), dynamically selects the next
   * Hybrid 1+2 question based on current answers.
   */
  advanceNext(): boolean {
    const session = this.activeSession();
    if (!session) return false;

    if (session.currentIndex < session.questionIds.length - 1) {
      this.goToIndex(session.currentIndex + 1);
      return true;
    }

    if (session.questionIds.length >= session.mode) {
      return false;
    }

    const nextQ = pickNextHybridQuestion({
      targetCount: session.mode,
      seed: session.seed,
      askedIds: session.questionIds,
      excludedIds: session.excludedQuestionIds,
      answers: session.answers,
    });
    if (!nextQ) {
      return false;
    }

    const next: QuizSession = {
      ...session,
      questionIds: [...session.questionIds, nextQ.id],
      currentIndex: session.questionIds.length,
      updatedAt: new Date().toISOString(),
    };
    this.updateSession(next);
    return true;
  }

  /**
   * Swaps the question at currentIndex for the next-best unasked/non-excluded
   * question from the Hybrid 1+2 engine, clearing any answer on the replaced question.
   */
  swapCurrentQuestion(): boolean {
    const session = this.activeSession();
    if (!session) return false;
    const oldQId = session.questionIds[session.currentIndex];
    const oldQ = oldQId ? QUESTION_MAP[oldQId] : undefined;
    if (!oldQId || !oldQ) return false;

    const nextExcluded = session.excludedQuestionIds.includes(oldQId)
      ? session.excludedQuestionIds
      : [...session.excludedQuestionIds, oldQId];

    const availableFresh = countAvailableSwapPool(session.questionIds, nextExcluded);
    if (availableFresh <= 0) {
      this.notify('No replacement questions remain in the 120-question pool.');
      return false;
    }

    const replacement = pickNextHybridQuestion({
      targetCount: session.mode,
      seed: session.seed + nextExcluded.length * 17,
      askedIds: session.questionIds,
      excludedIds: nextExcluded,
      answers: session.answers,
      preferSameAxisId: oldQ.axisId,
    });

    if (!replacement || replacement.id === oldQId) {
      return false;
    }

    const nextQuestionIds = [...session.questionIds];
    nextQuestionIds[session.currentIndex] = replacement.id;

    const nextAnswers = {...session.answers};
    delete nextAnswers[oldQId];

    const next: QuizSession = {
      ...session,
      questionIds: nextQuestionIds,
      excludedQuestionIds: nextExcluded,
      answers: nextAnswers,
      updatedAt: new Date().toISOString(),
    };
    this.updateSession(next);
    this.notify('Question swapped for an alternative.');
    return true;
  }

  /**
   * Opens a non-destructive live preview of the current active draft without
   * deleting the session or writing an incomplete run to History.
   */
  openDraftPreview(draftId?: string): ResultSnapshot | null {
    const target = draftId
      ? this.drafts().find((d) => d.id === draftId) ?? null
      : this.activeSession();
    if (!target || Object.keys(target.answers).length === 0) {
      return null;
    }
    this.activeDraftId.set(target.id);
    this.persist(SESSION_KEY, target);

    const preview = buildResultSnapshot(
      `preview-${target.id}`,
      target.mode,
      target.answers,
      target.mode,
      new Date().toISOString(),
    );
    this.previewSnapshot.set(preview);
    this.previewDraftId.set(target.id);
    return preview;
  }

  clearDraftPreview(): void {
    this.previewSnapshot.set(null);
    this.previewDraftId.set(null);
  }

  discardDraft(draftId: string): void {
    const updated = this.drafts().filter((d) => d.id !== draftId);
    this.drafts.set(updated);
    if (this.previewDraftId() === draftId) {
      this.clearDraftPreview();
    }
    if (this.activeDraftId() === draftId) {
      this.activeDraftId.set(updated[0]?.id ?? null);
    }
    const nextActive = updated[0] ?? null;
    this.persistDrafts(nextActive, updated);
    this.notify('Saved quiz draft discarded.');
  }

  discardActiveSession(): void {
    const active = this.activeSession();
    if (active) {
      this.discardDraft(active.id);
    }
  }

  completeActiveSession(): ResultSnapshot | null {
    const session = this.activeSession();
    if (!session) return null;
    const snapshot = buildResultSnapshot(
      session.id,
      session.mode,
      session.answers,
      session.mode,
      new Date().toISOString(),
    );
    this.currentResult.set(snapshot);
    this.persist(LATEST_KEY, snapshot);
    this.clearDraftPreview();

    const updatedHistory = [
      snapshot,
      ...this.history().filter((item) => item.id !== snapshot.id),
    ].slice(0, MAX_HISTORY_ENTRIES);
    this.history.set(updatedHistory);
    this.persist(HISTORY_KEY, updatedHistory);

    const remainingDrafts = this.drafts().filter((d) => d.id !== session.id);
    this.drafts.set(remainingDrafts);
    const nextActive = remainingDrafts[0] ?? null;
    this.activeDraftId.set(nextActive?.id ?? null);
    this.persistDrafts(nextActive, remainingDrafts);
    return snapshot;
  }

  loadSharedCode(code: string): ResultSnapshot | null {
    const decoded = decodeShareCode(code);
    if (!decoded) {
      this.notify('Could not read that share link. It may be incomplete or corrupted.');
      return null;
    }
    this.clearDraftPreview();
    this.sharedResult.set(decoded);
    return decoded;
  }

  clearSharedResult(): void {
    this.sharedResult.set(null);
  }

  selectRunAsCurrent(runId: string): ResultSnapshot | null {
    const found = this.history().find((r) => r.id === runId);
    if (!found) return null;
    this.clearDraftPreview();
    this.sharedResult.set(null);
    this.currentResult.set(found);
    this.persist(LATEST_KEY, found);
    return found;
  }

  deleteRun(runId: string): void {
    const updated = this.history().filter((r) => r.id !== runId);
    this.history.set(updated);
    this.persist(HISTORY_KEY, updated);
    if (this.currentResult()?.id === runId) {
      this.currentResult.set(updated[0] ?? null);
      if (updated[0]) {
        this.persist(LATEST_KEY, updated[0]);
      } else {
        this.safeRemove(LATEST_KEY);
      }
    }
    this.notify('Removed from saved history.');
  }

  clearAllHistory(): void {
    this.history.set([]);
    this.safeRemove(HISTORY_KEY);
    this.notify('All saved runs deleted.');
  }

  notify(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    if (this.isBrowser) {
      this.toastTimer = setTimeout(() => {
        this.toastTimer = null;
        this.toastMessage.set(null);
      }, 3200);
    }
  }

  dismissToast(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    this.toastMessage.set(null);
  }

  dismissStorageWarning(): void {
    this.storageWarning.set(null);
  }

  private updateSession(updated: QuizSession): void {
    const list = this.drafts();
    const exists = list.some((d) => d.id === updated.id);
    const nextDrafts = exists
      ? [updated, ...list.filter((d) => d.id !== updated.id)]
      : [updated, ...list].slice(0, MAX_DRAFTS);
    this.drafts.set(nextDrafts);
    this.activeDraftId.set(updated.id);
    this.persistDrafts(updated, nextDrafts);
  }

  private persistDrafts(active: QuizSession | null, allDrafts: readonly QuizSession[]): void {
    if (active) {
      this.persist(SESSION_KEY, active);
    } else {
      this.safeRemove(SESSION_KEY);
    }
    if (allDrafts.length > 0) {
      this.persist(DRAFTS_KEY, allDrafts);
    } else {
      this.safeRemove(DRAFTS_KEY);
    }
  }

  private persist(key: string, value: unknown): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      this.storageWarning.set('Browser storage is full or blocked, so progress may not save.');
    }
  }

  private safeRemove(key: string): void {
    if (!this.isBrowser) return;
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage removal errors in restricted environments.
    }
  }
}

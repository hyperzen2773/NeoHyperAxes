import {isPlatformBrowser} from '@angular/common';
import {computed, inject, Injectable, PLATFORM_ID, signal} from '@angular/core';
import {AXIS_ORDER} from '../data/axes';
import {QuizMode, QuizSession, ResultSnapshot} from '../data/models';
import {
  deterministicShuffle,
  getQuestionsForMode,
  QUESTION_MAP,
} from '../data/questions';
import {buildResultSnapshot} from './scoring';
import {decodeShareCode} from './share-codec';

// Preserve exact localStorage keys so existing user sessions and history remain intact.
const SESSION_KEY = 'neohyperaxes.active_session.v1';
const HISTORY_KEY = 'neohyperaxes.history.v1';
const LATEST_KEY = 'neohyperaxes.latest_result.v1';
const MAX_HISTORY_ENTRIES = 30;

function isValidMode(mode: unknown): mode is QuizMode {
  return mode === 30 || mode === 60 || mode === 120;
}

function isValidSnapshot(value: unknown): value is ResultSnapshot {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<ResultSnapshot>;
  if (typeof candidate.id !== 'string' || !candidate.id || !isValidMode(candidate.mode)) {
    return false;
  }
  if (!candidate.scores || typeof candidate.scores !== 'object') return false;
  for (const axisId of AXIS_ORDER) {
    const entry = candidate.scores[axisId];
    if (!entry || typeof entry.score !== 'number' || typeof entry.sampleCount !== 'number') {
      return false;
    }
  }
  return Boolean(candidate.answers && typeof candidate.answers === 'object');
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

  readonly activeSession = signal<QuizSession | null>(null);
  readonly history = signal<readonly ResultSnapshot[]>([]);
  readonly currentResult = signal<ResultSnapshot | null>(null);
  readonly toastMessage = signal<string | null>(null);
  readonly storageWarning = signal<string | null>(null);

  readonly hasActiveSession = computed(() => this.activeSession() !== null);
  readonly activeAnsweredCount = computed(() => {
    const session = this.activeSession();
    return session ? Object.keys(session.answers).length : 0;
  });

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    if (this.isBrowser) {
      this.hydrateFromStorage();
    }
  }

  private hydrateFromStorage(): void {
    try {
      const rawSession = localStorage.getItem(SESSION_KEY);
      if (rawSession) {
        const sanitized = sanitizeSession(JSON.parse(rawSession));
        if (sanitized) {
          this.activeSession.set(sanitized);
        } else {
          this.safeRemove(SESSION_KEY);
        }
      }
    } catch {
      this.storageWarning.set('Could not restore the saved quiz session, so it was reset.');
      this.safeRemove(SESSION_KEY);
    }

    try {
      const rawHistory = localStorage.getItem(HISTORY_KEY);
      if (rawHistory) {
        const parsed: unknown = JSON.parse(rawHistory);
        if (Array.isArray(parsed)) {
          this.history.set(parsed.filter(isValidSnapshot));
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
        const parsed: unknown = JSON.parse(rawLatest);
        if (isValidSnapshot(parsed)) {
          this.currentResult.set(parsed);
        } else {
          this.safeRemove(LATEST_KEY);
        }
      }
    } catch {
      this.safeRemove(LATEST_KEY);
    }
  }

  startNewSession(mode: QuizMode): QuizSession {
    const seed = Math.floor(Math.random() * 0x7fffffff);
    const pool = getQuestionsForMode(mode);
    const shuffledIds = deterministicShuffle(
      pool.map((q) => q.id),
      seed,
    );
    const now = new Date().toISOString();
    const session: QuizSession = {
      id: `run-${Date.now().toString(36)}`,
      mode,
      seed,
      questionIds: shuffledIds,
      currentIndex: 0,
      answers: {},
      startedAt: now,
      updatedAt: now,
    };
    this.activeSession.set(session);
    this.persist(SESSION_KEY, session);
    return session;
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
    this.activeSession.set(next);
    this.persist(SESSION_KEY, next);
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
    this.activeSession.set(next);
    this.persist(SESSION_KEY, next);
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
    this.activeSession.set(next);
    this.persist(SESSION_KEY, next);
  }

  discardActiveSession(): void {
    this.activeSession.set(null);
    this.safeRemove(SESSION_KEY);
    this.notify('Saved quiz session discarded.');
  }

  completeActiveSession(): ResultSnapshot | null {
    const session = this.activeSession();
    if (!session) return null;
    const snapshot = buildResultSnapshot(
      session.id,
      session.mode,
      session.answers,
      session.questionIds.length,
      new Date().toISOString(),
    );
    this.currentResult.set(snapshot);
    this.persist(LATEST_KEY, snapshot);

    const updatedHistory = [
      snapshot,
      ...this.history().filter((item) => item.id !== snapshot.id),
    ].slice(0, MAX_HISTORY_ENTRIES);
    this.history.set(updatedHistory);
    this.persist(HISTORY_KEY, updatedHistory);

    this.activeSession.set(null);
    this.safeRemove(SESSION_KEY);
    return snapshot;
  }

  loadSharedCode(code: string): ResultSnapshot | null {
    const decoded = decodeShareCode(code);
    if (!decoded) {
      this.notify('Could not read that share link. It may be incomplete.');
      return null;
    }
    this.currentResult.set(decoded);
    return decoded;
  }

  selectRunAsCurrent(runId: string): ResultSnapshot | null {
    const found = this.history().find((r) => r.id === runId);
    if (!found) return null;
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

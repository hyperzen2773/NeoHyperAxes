import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {AXIS_MAP} from '../data/axes';
import {getAxisColor, getGroupColor} from '../data/palette';
import {getShuffledOptionsForQuestion, QUESTION_MAP} from '../data/questions';
import {QuizStore} from '../services/quiz-store';
import {isEditableTarget, isInteractiveDragTarget} from '../utils/interaction';

type NavFilter = 'all' | 'unanswered';
type SlideDir = 'next' | 'prev' | 'up' | 'down';

@Component({
  selector: 'app-quiz-page',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block w-full overflow-x-clip',
    '(window:keydown)': 'onKeydown($event)',
  },
  template: `
    @if (store.activeSession(); as session) {
      <!-- Sticky slim progress track -->
      <div class="w-full h-1 bg-sand sticky top-[50px] z-20">
        <div
          class="h-full transition-[width] duration-200 ease-out"
          [style.width.%]="progressPercent()"
          [style.background-color]="currentAxisColor()"
        ></div>
      </div>

      <div
        class="max-w-[720px] mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-20 flex flex-col min-h-[calc(100dvh-54px)] touch-pan-y"
        [class.select-none]="isDragging()"
        (pointerdown)="onPointerDown($event, false)"
        (pointermove)="onPointerMove($event)"
        (pointerup)="onPointerUp($event)"
        (pointercancel)="cancelDrag()"
      >
        <!-- Top Meta & Action Controls -->
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="min-w-0">
            <div class="text-xs font-display font-bold tabular-nums text-ink">
              {{ session.currentIndex + 1 }} / {{ session.questionIds.length }}
              <span class="text-ink-faint font-normal mx-1.5">·</span>
              <span class="text-ink-muted font-medium">{{ store.activeAnsweredCount() }} answered ({{ progressPercent() }}%)</span>
            </div>
            <div class="text-xs text-ink-muted truncate flex flex-wrap items-center gap-x-1.5">
              <span class="font-semibold nha-tint-text" [style.--c]="currentGroupColor()">{{ currentAxis()?.chapter }}</span>
              <span class="text-ink-faint">·</span>
              <span class="font-semibold nha-tint-text" [style.--c]="currentAxisColor()">{{ currentAxis()?.name }}</span>
              <span class="font-mono text-ink-faint">({{ chapterProgress() }})</span>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-hairline bg-paper text-xs font-semibold text-ink-muted hover:text-ink hover:bg-sand transition-colors whitespace-nowrap cursor-pointer"
              [attr.aria-expanded]="navigatorOpen()"
              (click)="navigatorOpen.set(!navigatorOpen())"
            >
              <span class="hidden sm:inline">{{ navigatorOpen() ? 'Hide Question List' : 'Show Question List' }}</span>
              <span class="sm:hidden">{{ navigatorOpen() ? 'Hide List' : 'Show List' }}</span>
            </button>

            <a
              routerLink="/"
              class="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg text-xs font-medium text-ink-muted hover:text-ink hover:bg-sand transition-colors whitespace-nowrap"
              title="Keep saved progress and go back to Start"
            >
              <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4!">home</mat-icon>
              <span class="hidden sm:inline">Save &amp; Go to Start</span>
              <span class="sm:hidden">Start</span>
            </a>
          </div>
        </div>

        <!-- Single Tall Vertical Question Card (supports both horizontal & vertical drag/swipe + buttons) -->
        @for (item of currentQuestionTuple(); track item.index) {
          <section
            class="nha-card rounded-2xl overflow-hidden flex-1 flex flex-col justify-between will-change-transform"
            [class]="cardAnimClass()"
            [style.transform]="dragTransform()"
            [style.transition]="snapTransition()"
          >
            <div>
              <div class="h-1.5 w-full transition-colors duration-200" [style.background-color]="currentAxisColor()" aria-hidden="true"></div>

              <!-- Vertical drag strip at top of card -->
              <div
                class="w-full py-2.5 flex items-center justify-center gap-2 text-[11px] font-mono text-ink-faint cursor-grab active:cursor-grabbing select-none touch-none border-b border-hairline/70"
                (pointerdown)="onPointerDown($event, true)"
                title="Drag up/down or left/right to move between questions"
              >
                <span class="w-8 h-1 rounded-full bg-ink/15" aria-hidden="true"></span>
                <span class="hidden sm:inline">Swipe ↑/↓ or ←/→</span>
              </div>

              <div class="px-5 py-6 sm:px-9 sm:py-8">
                <div class="text-xs font-mono uppercase tracking-[0.08em] text-ink-faint mb-3">
                  {{ currentAxis()?.discipline }} · {{ currentOptions().length }} choices
                </div>

                <h1 class="font-display text-2xl sm:text-[2rem] font-bold leading-[1.2] text-ink">
                  {{ item.question.prompt }}
                </h1>

                <p class="mt-2.5 text-sm text-ink-muted">
                  Tap one answer to save and continue.
                </p>

                <!-- Clean One-Tap Options (zero A/B/C letter badges) -->
                <div class="mt-7 flex flex-col gap-3" role="radiogroup" [attr.aria-label]="item.question.prompt">
                  @for (opt of currentOptions(); track opt.id) {
                    <button
                      type="button"
                      role="radio"
                      [attr.aria-checked]="selectedOptionId() === opt.id"
                      class="w-full text-left flex items-center justify-between gap-4 px-5 py-4 sm:py-5 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand active:scale-[0.995]"
                      [style.--c]="currentAxisColor()"
                      [class]="selectedOptionId() === opt.id
                        ? 'nha-tint-card nha-tint-border shadow-sm'
                        : 'bg-canvas border-hairline hover:bg-sand hover:border-ink/20 text-ink-2'"
                      (click)="pickOption(opt.id)"
                    >
                      <span class="text-[0.98rem] sm:text-[1.04rem] leading-relaxed text-ink">
                        {{ opt.label }}
                      </span>
                      <span
                        class="w-5 h-5 rounded-full shrink-0 border-2 flex items-center justify-center transition-colors"
                        [style.border-color]="selectedOptionId() === opt.id ? currentAxisColor() : null"
                        [style.background-color]="selectedOptionId() === opt.id ? currentAxisColor() : null"
                        [class]="selectedOptionId() === opt.id ? '' : 'border-ink/25 bg-paper'"
                        aria-hidden="true"
                      >
                        @if (selectedOptionId() === opt.id) {
                          <mat-icon translate="no" class="notranslate text-white text-[13px]! w-[13px]! h-[13px]! leading-[13px]!">check</mat-icon>
                        }
                      </span>
                    </button>
                  }
                </div>
              </div>
            </div>

            <!-- Bottom Navigation Controls + Vertical Grip -->
            <div class="border-t border-hairline bg-canvas/50">
              <div class="px-5 py-4 sm:px-9 flex flex-wrap items-center justify-between gap-3">
                <div class="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-hairline bg-paper text-sm font-semibold text-ink transition-colors whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:bg-sand"
                    [disabled]="session.currentIndex === 0"
                    (click)="prev('prev')"
                  >
                    <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_back</mat-icon>
                    <span>Previous Question</span>
                  </button>

                  @if (selectedOptionId()) {
                    <button
                      type="button"
                      class="h-10 px-3 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
                      (click)="clearCurrent()"
                    >
                      Clear Answer
                    </button>
                  }
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  @if (session.currentIndex < session.questionIds.length - 1) {
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 h-10 px-5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      [class]="selectedOptionId()
                        ? 'bg-brand text-brand-ink hover:opacity-90'
                        : 'border border-hairline bg-paper text-ink-muted hover:text-ink hover:bg-sand'"
                      (click)="next('next')"
                    >
                      <span>{{ selectedOptionId() ? 'Next Question' : 'Skip to Next Question' }}</span>
                      <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_forward</mat-icon>
                    </button>
                  }

                  @if (canFinish()) {
                    <button
                      type="button"
                      class="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-brand text-brand-ink text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                      (click)="attemptFinish()"
                    >
                      <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">done_all</mat-icon>
                      <span>Finish &amp; View Results</span>
                    </button>
                  }
                </div>
              </div>
              <div
                class="w-full py-2 flex items-center justify-center border-t border-hairline/60 cursor-grab active:cursor-grabbing select-none touch-none"
                (pointerdown)="onPointerDown($event, true)"
                title="Drag up/down or left/right to move between questions"
              >
                <span class="w-10 h-1 rounded-full bg-ink/15" aria-hidden="true"></span>
              </div>
            </div>
          </section>
        }

        <!-- Drag direction indicator hint -->
        @if (dragDirectionHint(); as hint) {
          <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-3.5 py-1.5 rounded-full bg-ink text-paper text-xs font-display font-semibold pointer-events-none shadow-md">
            {{ hint }}
          </div>
        }

        <!-- Inline Unanswered Confirmation -->
        @if (confirmEarlyFinish()) {
          <div class="mt-4 nha-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <p class="text-sm text-ink">
              You have <strong>{{ unansweredCount() }} unanswered</strong> question(s). Finish with {{ store.activeAnsweredCount() }} answered items?
            </p>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                class="min-h-9 px-4 py-1.5 rounded-lg bg-brand text-brand-ink text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                (click)="finalizeQuiz()"
              >
                Finish Without Remaining
              </button>
              <button
                type="button"
                class="min-h-9 px-4 py-1.5 rounded-lg border border-hairline bg-paper text-ink text-xs font-medium hover:bg-sand transition-colors cursor-pointer"
                (click)="confirmEarlyFinish.set(false); jumpToFirstUnanswered()"
              >
                Jump to First Unanswered
              </button>
            </div>
          </div>
        }

        <!-- Enhanced Question Navigator Grid with Filters & Status Colors -->
        @if (navigatorOpen()) {
          <section class="mt-4 nha-card rounded-2xl p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-hairline">
              <div>
                <h2 class="font-display text-base font-bold text-ink">Jump to a Question</h2>
                <div class="flex flex-wrap items-center gap-3 text-[11px] font-mono tabular-nums text-ink-muted mt-1">
                  <span class="inline-flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-sm bg-cat-axes-soft border border-cat-axes/45"></span>
                    Done ({{ store.activeAnsweredCount() }})
                  </span>
                  <span class="inline-flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-sm bg-canvas border border-hairline"></span>
                    Left ({{ unansweredCount() }})
                  </span>
                </div>
              </div>

              <div class="inline-flex items-center gap-1 bg-sand border border-hairline p-1 rounded-xl" role="group" aria-label="Filter questions">
                <button
                  type="button"
                  class="px-2.5 py-1 text-xs font-display font-semibold rounded-lg transition-colors cursor-pointer"
                  [class]="navFilter() === 'all' ? 'bg-paper text-ink border border-hairline' : 'text-ink-muted hover:text-ink border border-transparent'"
                  (click)="navFilter.set('all')"
                >
                  All
                </button>
                <button
                  type="button"
                  class="px-2.5 py-1 text-xs font-display font-semibold rounded-lg transition-colors cursor-pointer"
                  [class]="navFilter() === 'unanswered' ? 'bg-paper text-ink border border-hairline' : 'text-ink-muted hover:text-ink border border-transparent'"
                  (click)="navFilter.set('unanswered')"
                >
                  Left
                </button>
              </div>
            </div>

            @if (filteredNavItems().length === 0) {
              <p class="text-xs text-ink-muted py-4 text-center">No questions match this filter.</p>
            } @else {
              <div class="grid grid-cols-6 sm:grid-cols-10 gap-2">
                @for (entry of filteredNavItems(); track entry.qId) {
                  <button
                    type="button"
                    class="h-9 text-xs font-mono tabular-nums rounded-lg border transition-colors cursor-pointer"
                    [style.--c]="entry.axisColor"
                    [class]="navButtonClass(entry.qId, entry.index)"
                    [attr.aria-label]="'Go to question ' + (entry.index + 1) + ' (' + entry.axisName + ')'"
                    [attr.title]="entry.axisName"
                    (click)="jumpTo(entry.index)"
                  >
                    {{ entry.index + 1 }}
                  </button>
                }
              </div>
            }
          </section>
        }
      </div>
    } @else {
      <div class="max-w-lg mx-auto px-6 py-20 text-center">
        <div class="w-12 h-12 rounded-xl bg-sand border border-hairline text-ink mx-auto flex items-center justify-center mb-5">
          <mat-icon translate="no" class="notranslate text-[24px]! w-6! h-6! leading-6!">edit_note</mat-icon>
        </div>
        <h1 class="font-display text-2xl font-bold text-ink">No quiz in progress</h1>
        <p class="mt-2.5 text-sm text-ink-muted leading-relaxed">
          Head back to Home and select Quick (30), Standard (60), or Deep (120) to begin.
        </p>
        <a
          routerLink="/"
          class="mt-7 inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-brand text-brand-ink text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_back</mat-icon>
          <span>Go to Home</span>
        </a>
      </div>
    }
  `,
})
export class QuizPage {
  readonly store = inject(QuizStore);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly navigatorOpen = signal(false);
  readonly navFilter = signal<NavFilter>('all');
  readonly confirmEarlyFinish = signal(false);
  readonly slideDirection = signal<SlideDir>('next');
  readonly dragOffsetX = signal(0);
  readonly dragOffsetY = signal(0);
  readonly isDragging = signal(false);
  readonly isSnappingBack = signal(false);
  private readonly suppressEnterAnim = signal(false);

  private advanceTimer: ReturnType<typeof setTimeout> | null = null;
  private snapTimer: ReturnType<typeof setTimeout> | null = null;
  private pointerId: number | null = null;
  private startX = 0;
  private startY = 0;
  private startTime = 0;
  private axisLocked: 'x' | 'y' | null = null;
  private forceVerticalCapture = false;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.cancelAdvance();
      if (this.snapTimer) {
        clearTimeout(this.snapTimer);
        this.snapTimer = null;
      }
    });
  }

  readonly cardAnimClass = computed(() => {
    if (this.isDragging() || this.isSnappingBack() || this.suppressEnterAnim()) {
      return '';
    }
    const dir = this.slideDirection();
    if (dir === 'up') return 'nha-slide-up';
    if (dir === 'down') return 'nha-slide-down';
    return dir === 'next' ? 'nha-slide-next' : 'nha-slide-prev';
  });

  readonly dragTransform = computed(() => {
    const dx = this.dragOffsetX();
    const dy = this.dragOffsetY();
    if (dx === 0 && dy === 0) return null;
    return `translate3d(${dx}px, ${dy}px, 0)`;
  });

  readonly snapTransition = computed(() =>
    this.isSnappingBack() ? 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)' : null,
  );

  readonly dragDirectionHint = computed(() => {
    if (!this.isDragging()) return null;
    const session = this.store.activeSession();
    if (!session) return null;
    const dx = this.dragOffsetX();
    const dy = this.dragOffsetY();
    if (Math.abs(dx) > 48) {
      if (dx < 0 && session.currentIndex < session.questionIds.length - 1) return 'Next Question →';
      if (dx > 0 && session.currentIndex > 0) return '← Previous Question';
    }
    if (Math.abs(dy) > 48) {
      if (dy < 0 && session.currentIndex < session.questionIds.length - 1) return 'Next Question ↑';
      if (dy > 0 && session.currentIndex > 0) return 'Previous Question ↓';
    }
    return null;
  });

  readonly currentQuestion = computed(() => {
    const session = this.store.activeSession();
    if (!session) return null;
    const id = session.questionIds[session.currentIndex];
    return QUESTION_MAP[id] ?? null;
  });

  readonly currentQuestionTuple = computed(() => {
    const session = this.store.activeSession();
    const q = this.currentQuestion();
    if (!session || !q) return [];
    return [{index: session.currentIndex, question: q}];
  });

  readonly currentAxis = computed(() => {
    const q = this.currentQuestion();
    return q ? AXIS_MAP[q.axisId] : null;
  });

  readonly chapterProgress = computed(() => {
    const session = this.store.activeSession();
    const axis = this.currentAxis();
    if (!session || !axis) return '';
    let total = 0;
    let done = 0;
    for (const qId of session.questionIds) {
      const q = QUESTION_MAP[qId];
      if (!q || AXIS_MAP[q.axisId].chapter !== axis.chapter) continue;
      total += 1;
      if (session.answers[qId]) done += 1;
    }
    return `${done}/${total}`;
  });

  readonly currentGroupColor = computed(() => {
    const axis = this.currentAxis();
    return axis ? getGroupColor(axis.chapter) : '#111111';
  });

  readonly currentAxisColor = computed(() => {
    const axis = this.currentAxis();
    return axis ? getAxisColor(axis.id) : '#111111';
  });

  readonly currentOptions = computed(() => {
    const session = this.store.activeSession();
    const q = this.currentQuestion();
    if (!session || !q) return [];
    return getShuffledOptionsForQuestion(q, session.seed);
  });

  readonly selectedOptionId = computed(() => {
    const session = this.store.activeSession();
    const q = this.currentQuestion();
    if (!session || !q) return null;
    return session.answers[q.id] ?? null;
  });

  readonly progressPercent = computed(() => {
    const session = this.store.activeSession();
    if (!session || session.questionIds.length === 0) return 0;
    return Math.round((this.store.activeAnsweredCount() / session.questionIds.length) * 100);
  });

  readonly unansweredCount = computed(() => {
    const session = this.store.activeSession();
    if (!session) return 0;
    return session.questionIds.length - this.store.activeAnsweredCount();
  });

  readonly canFinish = computed(() => {
    const session = this.store.activeSession();
    if (!session) return false;
    const isLast = session.currentIndex === session.questionIds.length - 1;
    return this.store.activeAnsweredCount() > 0 && (isLast || this.unansweredCount() === 0);
  });

  readonly filteredNavItems = computed(() => {
    const session = this.store.activeSession();
    if (!session) return [];
    const filter = this.navFilter();
    const items = session.questionIds.map((qId, index) => {
      const q = QUESTION_MAP[qId];
      return {
        qId,
        index,
        axisName: q ? AXIS_MAP[q.axisId].name : '',
        axisColor: q ? getAxisColor(q.axisId) : '#4f4b6e',
        answered: Boolean(session.answers[qId]),
      };
    });
    if (filter === 'unanswered') return items.filter((i) => !i.answered);
    return items;
  });

  pickOption(optionId: string): void {
    const session = this.store.activeSession();
    const q = this.currentQuestion();
    if (!session || !q) return;
    const expectedIndex = session.currentIndex;
    this.store.selectAnswer(q.id, optionId);
    this.confirmEarlyFinish.set(false);

    this.cancelAdvance();
    if (expectedIndex < session.questionIds.length - 1) {
      this.advanceTimer = setTimeout(() => {
        const latest = this.store.activeSession();
        if (!latest || latest.currentIndex !== expectedIndex) return;
        this.slideDirection.set('next');
        this.store.goToIndex(expectedIndex + 1);
      }, 130);
    }
  }

  clearCurrent(): void {
    const q = this.currentQuestion();
    if (!q) return;
    this.cancelAdvance();
    this.store.clearAnswer(q.id);
  }

  prev(dir: SlideDir = 'prev'): void {
    const session = this.store.activeSession();
    if (!session || session.currentIndex <= 0) return;
    this.cancelAdvance();
    this.suppressEnterAnim.set(false);
    this.dragOffsetX.set(0);
    this.dragOffsetY.set(0);
    this.slideDirection.set(dir);
    this.store.goToIndex(session.currentIndex - 1);
  }

  next(dir: SlideDir = 'next'): void {
    const session = this.store.activeSession();
    if (!session || session.currentIndex >= session.questionIds.length - 1) return;
    this.cancelAdvance();
    this.suppressEnterAnim.set(false);
    this.dragOffsetX.set(0);
    this.dragOffsetY.set(0);
    this.slideDirection.set(dir);
    this.store.goToIndex(session.currentIndex + 1);
  }

  jumpTo(index: number): void {
    const session = this.store.activeSession();
    if (!session) return;
    this.cancelAdvance();
    this.suppressEnterAnim.set(false);
    this.dragOffsetX.set(0);
    this.dragOffsetY.set(0);
    this.slideDirection.set(index >= session.currentIndex ? 'next' : 'prev');
    this.store.goToIndex(index);
    this.navigatorOpen.set(false);
    this.confirmEarlyFinish.set(false);
  }

  jumpToFirstUnanswered(): void {
    const session = this.store.activeSession();
    if (!session) return;
    const idx = session.questionIds.findIndex((id) => !session.answers[id]);
    if (idx >= 0) {
      this.slideDirection.set(idx >= session.currentIndex ? 'next' : 'prev');
      this.store.goToIndex(idx);
    }
  }

  attemptFinish(): void {
    if (this.unansweredCount() > 0) {
      this.confirmEarlyFinish.set(true);
      return;
    }
    this.finalizeQuiz();
  }

  finalizeQuiz(): void {
    this.cancelAdvance();
    const result = this.store.completeActiveSession();
    if (result) {
      void this.router.navigate(['/results']);
    }
  }

  navButtonClass(qId: string, index: number): string {
    const session = this.store.activeSession();
    if (!session) return 'bg-canvas border-hairline text-ink-muted';
    const isCurrent = session.currentIndex === index;
    const isAnswered = Boolean(session.answers[qId]);
    if (isCurrent) {
      return 'nha-tint-chip-active font-bold';
    }
    if (isAnswered) {
      return 'nha-tint-chip font-medium';
    }
    return 'bg-canvas border-hairline text-ink-faint hover:text-ink hover:bg-sand';
  }

  onKeydown(event: KeyboardEvent): void {
    const session = this.store.activeSession();
    if (!session) return;
    if (isEditableTarget(event.target)) {
      return;
    }

    const key = event.key;
    if (key === 'ArrowLeft') {
      event.preventDefault();
      this.prev('prev');
      return;
    }
    if (key === 'ArrowRight') {
      event.preventDefault();
      this.next('next');
      return;
    }
    if (key === 'ArrowUp' && !this.navigatorOpen()) {
      event.preventDefault();
      this.prev('down');
      return;
    }
    if (key === 'ArrowDown' && !this.navigatorOpen()) {
      event.preventDefault();
      this.next('up');
      return;
    }
    if (key === 'Enter' && this.selectedOptionId()) {
      event.preventDefault();
      if (session.currentIndex < session.questionIds.length - 1) {
        this.next('next');
      } else {
        this.attemptFinish();
      }
      return;
    }
    const options = this.currentOptions();
    if (/^[1-9]$/.test(key)) {
      const idx = Number(key) - 1;
      if (idx < options.length) {
        event.preventDefault();
        this.pickOption(options[idx].id);
      }
    }
  }

  onPointerDown(event: PointerEvent, fromHandle: boolean): void {
    const session = this.store.activeSession();
    if (!session || session.questionIds.length <= 1) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (!fromHandle && isInteractiveDragTarget(event.target)) {
      return;
    }
    if (fromHandle) {
      event.stopPropagation();
    }
    this.pointerId = event.pointerId;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.startTime = Date.now();
    this.axisLocked = null;
    this.forceVerticalCapture = fromHandle;
    this.isSnappingBack.set(false);
  }

  onPointerMove(event: PointerEvent): void {
    const session = this.store.activeSession();
    if (!session || this.pointerId === null || event.pointerId !== this.pointerId) return;
    const dx = event.clientX - this.startX;
    const dy = event.clientY - this.startY;

    if (!this.axisLocked) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      if (Math.abs(dx) >= Math.abs(dy) * 1.15) {
        this.axisLocked = 'x';
      } else {
        const canVerticalDrag =
          this.forceVerticalCapture ||
          (!this.navigatorOpen() && typeof window !== 'undefined' && document.documentElement.scrollHeight <= window.innerHeight + 24);
        if (!canVerticalDrag) {
          this.pointerId = null;
          return;
        }
        this.axisLocked = 'y';
      }
      this.isDragging.set(true);
      try {
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failures on synthetic/unsupported pointers.
      }
    }

    if (this.axisLocked === 'x') {
      const atStart = session.currentIndex === 0 && dx > 0;
      const atEnd = session.currentIndex >= session.questionIds.length - 1 && dx < 0;
      const resisted = atStart || atEnd ? dx * 0.25 : dx * 0.85;
      this.dragOffsetX.set(Math.max(-180, Math.min(180, resisted)));
    } else if (this.axisLocked === 'y') {
      const atStart = session.currentIndex === 0 && dy > 0;
      const atEnd = session.currentIndex >= session.questionIds.length - 1 && dy < 0;
      const resisted = atStart || atEnd ? dy * 0.25 : dy * 0.8;
      this.dragOffsetY.set(Math.max(-160, Math.min(160, resisted)));
    }
  }

  onPointerUp(event: PointerEvent): void {
    const session = this.store.activeSession();
    if (!session || this.pointerId === null || event.pointerId !== this.pointerId) return;
    const dx = event.clientX - this.startX;
    const dy = event.clientY - this.startY;
    const elapsed = Math.max(1, Date.now() - this.startTime);
    const axis = this.axisLocked;

    this.pointerId = null;
    this.axisLocked = null;
    this.forceVerticalCapture = false;
    this.isDragging.set(false);

    if (axis === 'x') {
      const velocity = Math.abs(dx) / elapsed;
      const shouldAdvance = Math.abs(dx) > 64 || (velocity > 0.35 && Math.abs(dx) > 28);
      if (shouldAdvance && dx < 0 && session.currentIndex < session.questionIds.length - 1) {
        this.next('next');
        return;
      }
      if (shouldAdvance && dx > 0 && session.currentIndex > 0) {
        this.prev('prev');
        return;
      }
    } else if (axis === 'y') {
      const velocity = Math.abs(dy) / elapsed;
      const shouldAdvance = Math.abs(dy) > 64 || (velocity > 0.35 && Math.abs(dy) > 28);
      if (shouldAdvance && dy < 0 && session.currentIndex < session.questionIds.length - 1) {
        this.next('up');
        return;
      }
      if (shouldAdvance && dy > 0 && session.currentIndex > 0) {
        this.prev('down');
        return;
      }
    }

    this.snapBack();
  }

  cancelDrag(): void {
    this.pointerId = null;
    this.axisLocked = null;
    this.forceVerticalCapture = false;
    this.isDragging.set(false);
    if (this.dragOffsetX() !== 0 || this.dragOffsetY() !== 0) {
      this.snapBack();
    }
  }

  private snapBack(): void {
    this.suppressEnterAnim.set(true);
    this.isSnappingBack.set(true);
    this.dragOffsetX.set(0);
    this.dragOffsetY.set(0);
    if (this.snapTimer) {
      clearTimeout(this.snapTimer);
    }
    this.snapTimer = setTimeout(() => {
      this.isSnappingBack.set(false);
    }, 220);
  }

  private cancelAdvance(): void {
    if (this.advanceTimer) {
      clearTimeout(this.advanceTimer);
      this.advanceTimer = null;
    }
  }
}

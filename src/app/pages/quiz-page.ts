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
import {DEFAULT_FALLBACK_INK, getAxisColor, getGroupColor, inkOn} from '../data/palette';
import {getShuffledOptionsForQuestion, QUESTION_MAP} from '../data/questions';
import {DeckNavState} from '../services/deck-nav';
import {QuizStore} from '../services/quiz-store';
import {isEditableTarget} from '../utils/interaction';
import {SwipeDirection, SwipeGestureController} from '../utils/swipe-gesture';

type NavFilter = 'all' | 'unanswered';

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
        [class.select-none]="swipe.isDragging()"
        (pointerdown)="swipe.onPointerDown($event, false)"
        (pointermove)="swipe.onPointerMove($event)"
        (pointerup)="swipe.onPointerUp($event)"
        (pointercancel)="swipe.cancelDrag()"
      >
        <!-- Top Meta & Action Controls -->
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="min-w-0">
            <div class="nha-meta flex flex-wrap items-center gap-x-1.5">
              <span class="text-ink font-semibold">{{ session.currentIndex + 1 }} / {{ session.mode }}</span>
              <span class="text-ink-faint">·</span>
              <span>{{ store.activeAnsweredCount() }} answered ({{ progressPercent() }}%)</span>
              <span class="text-ink-faint">·</span>
              <span>{{ currentAxis()?.discipline }}</span>
              <span class="text-ink-faint">·</span>
              <span>{{ currentOptions().length }} choices</span>
            </div>
            <div class="nha-meta truncate flex flex-wrap items-center gap-x-1.5 mt-0.5">
              <span class="font-semibold nha-tint-text" [style.--c]="currentGroupColor()">{{ currentAxis()?.chapter }}</span>
              <span class="text-ink-faint">·</span>
              <span class="font-semibold nha-tint-text" [style.--c]="currentAxisColor()">{{ currentAxis()?.name }}</span>
              <span class="text-ink-faint">({{ chapterProgress() }})</span>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              class="nha-btn nha-btn-sm nha-btn-secondary"
              [attr.aria-expanded]="navigatorOpen()"
              (click)="navigatorOpen.set(!navigatorOpen())"
            >
              <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4!">format_list_bulleted</mat-icon>
              <span>{{ navigatorOpen() ? 'Hide List' : 'Show List' }}</span>
            </button>

            <button
              type="button"
              class="nha-btn nha-btn-sm nha-btn-secondary"
              [disabled]="store.availableSwapCount() === 0"
              [attr.title]="store.availableSwapCount() > 0
                ? 'Replace current active question with another candidate (' + store.availableSwapCount() + ' left in pool)'
                : 'All questions have already been used or swapped'"
              (click)="swapQuestion()"
            >
              <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4!">swap_horiz</mat-icon>
              <span class="hidden sm:inline">Swap Current Question</span>
              <span class="sm:hidden">Swap</span>
            </button>

            <a
              routerLink="/"
              class="nha-btn nha-btn-sm nha-btn-secondary"
              title="Keep saved progress and go to Home"
            >
              <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4!">home</mat-icon>
              <span>Home</span>
            </a>
          </div>
        </div>

        <!-- Single Tall Vertical Question Card -->
        @for (item of currentQuestionTuple(); track item.index + '-' + item.question.id) {
          <section
            class="nha-card rounded-2xl overflow-hidden flex-1 flex flex-col justify-between will-change-transform"
            [class]="cardAnimClass()"
            [style.transform]="swipe.dragTransform()"
            [style.transition]="swipe.snapTransition()"
          >
            <div>
              <div class="h-1.5 w-full transition-colors duration-200" [style.background-color]="currentAxisColor()" aria-hidden="true"></div>

              <!-- Vertical drag strip at top of card -->
              <div
                class="w-full py-2.5 flex items-center justify-center gap-2 nha-meta text-ink-faint cursor-grab active:cursor-grabbing select-none touch-none border-b border-hairline/70"
                (pointerdown)="swipe.onPointerDown($event, true)"
                title="Drag up/down or left/right to move between questions"
              >
                <span class="w-8 h-1 rounded-full bg-ink/15" aria-hidden="true"></span>
                <span class="hidden sm:inline">Swipe ↑/↓ or ←/→</span>
              </div>

              <div class="px-5 py-6 sm:px-9 sm:py-8">
                <h1 class="font-display text-2xl sm:text-[2rem] font-bold leading-[1.2] text-ink">
                  {{ item.question.prompt }}
                </h1>

                <p class="mt-2.5 text-sm text-ink-muted">
                  Tap one answer to save and continue.
                </p>

                <!-- Clean One-Tap Options -->
                <div class="mt-7 flex flex-col gap-3" role="radiogroup" [attr.aria-label]="item.question.prompt">
                  @for (opt of currentOptions(); track opt.id) {
                    <button
                      type="button"
                      role="radio"
                      [attr.aria-checked]="selectedOptionId() === opt.id"
                      class="w-full text-left flex items-center justify-between gap-4 px-5 py-4 sm:py-5 rounded-xl transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand active:scale-[0.995]"
                      [style.--c]="currentAxisColor()"
                      [class]="selectedOptionId() === opt.id
                        ? 'nha-tint-card shadow-sm'
                        : 'bg-canvas hover:bg-sand text-ink-2'"
                      (click)="pickOption(opt.id)"
                    >
                      <span class="text-[0.98rem] sm:text-[1.04rem] leading-relaxed text-ink">
                        {{ opt.label }}
                      </span>
                      <span
                        class="w-5 h-5 rounded-full shrink-0 flex items-center justify-center transition-colors"
                        [style.background-color]="selectedOptionId() === opt.id ? currentAxisColor() : null"
                        [class]="selectedOptionId() === opt.id ? '' : 'bg-sand'"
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

            <!-- 3-Column Bottom Navigation: Previous | View Results (Center) | Next/Finish -->
            <div class="border-t border-hairline bg-canvas/50">
              <div class="px-4 py-4 sm:px-9 grid grid-cols-3 items-center gap-2 sm:gap-3">
                <!-- Left: Previous -->
                <div class="flex items-center gap-1.5 justify-self-start">
                  <button
                    type="button"
                    class="nha-btn nha-btn-secondary px-3 sm:px-4"
                    [disabled]="session.currentIndex === 0"
                    (click)="prev('prev')"
                  >
                    <mat-icon translate="no" class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]!">arrow_back</mat-icon>
                    <span class="hidden sm:inline">Previous</span>
                    <span class="sm:hidden">Prev</span>
                  </button>

                  @if (selectedOptionId()) {
                    <button
                      type="button"
                      class="hidden md:inline-flex items-center h-10 px-2.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
                      (click)="clearCurrent()"
                    >
                      Clear
                    </button>
                  }
                </div>

                <!-- Center: Always-Available View Results (Live Draft Preview) -->
                <div class="justify-self-center">
                  <button
                    type="button"
                    class="nha-btn nha-btn-secondary px-3 sm:px-4"
                    [disabled]="store.activeAnsweredCount() === 0"
                    [attr.title]="store.activeAnsweredCount() > 0
                      ? 'Preview live results based on ' + store.activeAnsweredCount() + ' answered question(s)'
                      : 'Answer at least 1 question to view live results'"
                    (click)="viewLiveResults()"
                  >
                    <mat-icon translate="no" class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-cat-ideologies">analytics</mat-icon>
                    <span class="hidden sm:inline">View Results</span>
                    <span class="sm:hidden">Results</span>
                  </button>
                </div>

                <!-- Right: Next or Finish -->
                <div class="justify-self-end">
                  @if (session.currentIndex < session.mode - 1) {
                    <button
                      type="button"
                      class="nha-btn px-3 sm:px-5"
                      [class]="selectedOptionId()
                        ? 'nha-btn-primary-neutral'
                        : 'nha-btn-secondary'"
                      (click)="next('next')"
                    >
                      <span class="hidden sm:inline">{{ selectedOptionId() ? 'Next Question' : 'Skip to Next' }}</span>
                      <span class="sm:hidden">{{ selectedOptionId() ? 'Next' : 'Skip' }}</span>
                      <mat-icon translate="no" class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]!">arrow_forward</mat-icon>
                    </button>
                  } @else {
                    <button
                      type="button"
                      class="nha-btn nha-btn-primary-neutral px-3 sm:px-5"
                      [disabled]="store.activeAnsweredCount() === 0"
                      (click)="attemptFinish()"
                    >
                      <mat-icon translate="no" class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]!">done_all</mat-icon>
                      <span>Finish</span>
                    </button>
                  }
                </div>
              </div>

              @if (selectedOptionId()) {
                <div class="md:hidden pb-2 text-center">
                  <button
                    type="button"
                    class="text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
                    (click)="clearCurrent()"
                  >
                    Clear Current Answer
                  </button>
                </div>
              }

              <div
                class="w-full py-2 flex items-center justify-center border-t border-hairline/60 cursor-grab active:cursor-grabbing select-none touch-none"
                (pointerdown)="swipe.onPointerDown($event, true)"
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
              You have <strong>{{ unansweredCount() }} unanswered</strong> question(s) out of {{ session.mode }}. Save &amp; finish with {{ store.activeAnsweredCount() }} answered items?
            </p>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                class="nha-btn nha-btn-sm nha-btn-primary-neutral"
                (click)="finalizeQuiz()"
              >
                Finish &amp; Save Run
              </button>
              <button
                type="button"
                class="nha-btn nha-btn-sm nha-btn-secondary"
                (click)="confirmEarlyFinish.set(false); jumpToFirstUnanswered()"
              >
                Jump to First Unanswered
              </button>
            </div>
          </div>
        }

        <!-- Question Navigator Grid (Opened Adaptive History + Remaining Count) -->
        @if (navigatorOpen()) {
          <section class="mt-4 nha-card rounded-2xl p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-hairline">
              <div>
                <h2 class="font-display text-base font-bold text-ink">Opened Questions</h2>
                <div class="nha-meta flex flex-wrap items-center gap-3 mt-1">
                  <span class="inline-flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-sm bg-cat-axes-soft"></span>
                    Done ({{ store.activeAnsweredCount() }})
                  </span>
                  <span class="inline-flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-sm bg-sand"></span>
                    Opened Left ({{ openedUnansweredCount() }})
                  </span>
                  @if (adaptiveRemainingCount() > 0) {
                    <span class="text-ink-faint">+{{ adaptiveRemainingCount() }} adaptive upcoming</span>
                  }
                </div>
              </div>

              <button
                type="button"
                class="nha-btn nha-btn-sm"
                [class]="navFilter() === 'unanswered' ? 'bg-cat-axes text-paper' : 'nha-btn-secondary'"
                [attr.aria-pressed]="navFilter() === 'unanswered'"
                (click)="toggleLeftFilter()"
              >
                Left
              </button>
            </div>

            @if (filteredNavItems().length === 0) {
              <p class="text-xs text-ink-muted py-4 text-center">No opened questions match this filter.</p>
            } @else {
              <div class="grid grid-cols-6 sm:grid-cols-10 gap-2">
                @for (entry of filteredNavItems(); track entry.qId) {
                  <button
                    type="button"
                    class="h-9 text-xs font-display font-semibold tabular-nums rounded-lg transition-colors cursor-pointer"
                    [style.--c]="entry.axisColor"
                    [style.--on]="inkOn(entry.axisColor)"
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
        <div class="w-12 h-12 rounded-xl bg-sand text-ink mx-auto flex items-center justify-center mb-5">
          <mat-icon translate="no" class="notranslate text-[24px]! w-6! h-6! leading-6!">edit_note</mat-icon>
        </div>
        <h1 class="font-display text-2xl font-bold text-ink">No quiz in progress</h1>
        <p class="mt-2.5 text-sm text-ink-muted leading-relaxed">
          Head back to Home and select your preferred question count to begin.
        </p>
        <a
          routerLink="/"
          class="mt-7 nha-btn nha-btn-primary-neutral px-6 h-11"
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
  private readonly deckNav = inject(DeckNavState);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly navigatorOpen = signal(false);
  readonly navFilter = signal<NavFilter>('all');
  readonly confirmEarlyFinish = signal(false);
  readonly slideDirection = signal<SwipeDirection>('next');

  private advanceTimer: ReturnType<typeof setTimeout> | null = null;

  readonly swipe = new SwipeGestureController({
    canSwipe: () => (this.store.activeSession()?.mode ?? 0) > 1,
    canPrev: () => (this.store.activeSession()?.currentIndex ?? 0) > 0,
    canNext: () => {
      const session = this.store.activeSession();
      return Boolean(session && session.currentIndex < session.mode - 1);
    },
    allowVerticalWithoutHandle: () =>
      !this.navigatorOpen() &&
      typeof window !== 'undefined' &&
      document.documentElement.scrollHeight <= window.innerHeight + 24,
    onPrev: (dir) => this.prev(dir),
    onNext: (dir) => this.next(dir),
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.cancelAdvance();
      this.swipe.dispose();
    });
  }

  readonly cardAnimClass = computed(() => {
    if (this.swipe.isDragging() || this.swipe.isSnappingBack() || this.swipe.suppressEnterAnim()) {
      return '';
    }
    const dir = this.slideDirection();
    if (dir === 'up') return 'nha-slide-up';
    if (dir === 'down') return 'nha-slide-down';
    return dir === 'next' ? 'nha-slide-next' : 'nha-slide-prev';
  });

  readonly dragDirectionHint = computed(() => {
    if (!this.swipe.isDragging()) return null;
    const session = this.store.activeSession();
    if (!session) return null;
    const dx = this.swipe.dragOffsetX();
    const dy = this.swipe.dragOffsetY();
    if (Math.abs(dx) > 48) {
      if (dx < 0 && session.currentIndex < session.mode - 1) return 'Next Question →';
      if (dx > 0 && session.currentIndex > 0) return '← Previous Question';
    }
    if (Math.abs(dy) > 48) {
      if (dy < 0 && session.currentIndex < session.mode - 1) return 'Next Question ↑';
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
    return axis ? getGroupColor(axis.chapter) : DEFAULT_FALLBACK_INK;
  });

  readonly currentAxisColor = computed(() => {
    const axis = this.currentAxis();
    return axis ? getAxisColor(axis.id) : DEFAULT_FALLBACK_INK;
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
    if (!session || session.mode <= 0) return 0;
    return Math.round((this.store.activeAnsweredCount() / session.mode) * 100);
  });

  readonly unansweredCount = computed(() => {
    const session = this.store.activeSession();
    if (!session) return 0;
    return Math.max(0, session.mode - this.store.activeAnsweredCount());
  });

  readonly openedUnansweredCount = computed(() => {
    const session = this.store.activeSession();
    if (!session) return 0;
    return session.questionIds.filter((id) => !session.answers[id]).length;
  });

  readonly adaptiveRemainingCount = computed(() => {
    const session = this.store.activeSession();
    if (!session) return 0;
    return Math.max(0, session.mode - session.questionIds.length);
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
        axisColor: q ? getAxisColor(q.axisId) : DEFAULT_FALLBACK_INK,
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
    if (expectedIndex < session.mode - 1) {
      this.advanceTimer = setTimeout(() => {
        const latest = this.store.activeSession();
        if (!latest || latest.currentIndex !== expectedIndex) return;
        this.slideDirection.set('next');
        this.store.advanceNext();
      }, 150);
    }
  }

  swapQuestion(): void {
    this.cancelAdvance();
    this.confirmEarlyFinish.set(false);
    this.swipe.resetOffsets();
    this.slideDirection.set('up');
    this.store.swapCurrentQuestion();
  }

  clearCurrent(): void {
    const q = this.currentQuestion();
    if (!q) return;
    this.cancelAdvance();
    this.store.clearAnswer(q.id);
  }

  prev(dir: SwipeDirection = 'prev'): void {
    const session = this.store.activeSession();
    if (!session || session.currentIndex <= 0) return;
    this.cancelAdvance();
    this.swipe.resetOffsets();
    this.slideDirection.set(dir);
    this.store.goToIndex(session.currentIndex - 1);
  }

  next(dir: SwipeDirection = 'next'): void {
    const session = this.store.activeSession();
    if (!session || session.currentIndex >= session.mode - 1) return;
    this.cancelAdvance();
    this.swipe.resetOffsets();
    this.slideDirection.set(dir);
    this.store.advanceNext();
  }

  jumpTo(index: number): void {
    const session = this.store.activeSession();
    if (!session) return;
    this.cancelAdvance();
    this.swipe.resetOffsets();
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

  viewLiveResults(): void {
    this.cancelAdvance();
    const preview = this.store.openDraftPreview();
    if (preview) {
      void this.router.navigate(['/results'], {queryParams: {preview: '1'}});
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

  toggleLeftFilter(): void {
    this.navFilter.update((curr) => (curr === 'unanswered' ? 'all' : 'unanswered'));
  }

  readonly inkOn = inkOn;

  navButtonClass(qId: string, index: number): string {
    const session = this.store.activeSession();
    if (!session) return 'bg-canvas text-ink-muted';
    const isCurrent = session.currentIndex === index;
    const isAnswered = Boolean(session.answers[qId]);
    if (isCurrent) {
      return 'nha-tint-chip-active font-bold';
    }
    if (isAnswered) {
      return 'nha-tint-chip font-medium';
    }
    return 'bg-canvas text-ink-faint hover:text-ink hover:bg-sand';
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.deckNav.overlayOpen()) return;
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
      if (session.currentIndex < session.mode - 1) {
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

  private cancelAdvance(): void {
    if (this.advanceTimer) {
      clearTimeout(this.advanceTimer);
      this.advanceTimer = null;
    }
  }
}

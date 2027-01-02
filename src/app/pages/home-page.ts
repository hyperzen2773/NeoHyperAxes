import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {DeckSlide, HorizontalDeck} from '../components/horizontal-deck';
import {EmblemIcon} from '../components/emblem-icon';
import {AXES, AXIS_MAP} from '../data/axes';
import {getIdeologyEmblem} from '../data/emblems';
import {
  CATEGORY_COLORS,
  DEFAULT_FALLBACK_INK,
  getAxisColor,
  getAccentStripe,
  getIdeologyColor,
  inkOn,
  getPoleColor,
} from '../data/palette';
import {AxisId, ResultSnapshot} from '../data/models';
import {ALL_QUESTIONS, QUESTION_MAP} from '../data/questions';
import {QuizStore} from '../services/quiz-store';
import {downloadProfileCardPng} from '../services/profile-card-export';
import {
  assessResultConfidence,
  evaluateDerivedValues,
  isBalancedScore,
  matchIdeologies,
} from '../services/scoring';
import {Theme} from '../services/theme';
import {copySnapshotShareLink, formatDateShort, formatDateTime} from '../utils/format';

@Component({
  selector: 'app-home-page',
  imports: [ReactiveFormsModule, MatIconModule, HorizontalDeck, DeckSlide, EmblemIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-horizontal-deck
      [(activeIndex)]="activeSlide"
      [showTabs]="true"
      [showFooterNav]="true"
      ariaLabel="Home pages"
    >
      <!-- Slide 1/3: Start & Custom Question Picker -->
      <ng-template appDeckSlide="Start">
        <section
          class="bg-hero text-hero-ink border-b border-hairline min-h-[calc(100vh-146px)] flex items-center transition-colors duration-200"
          [class.nha-result-hero]="latestAccent() !== null"
          [style.--c]="latestAccent()"
        >
          <div class="w-full max-w-[1200px] mx-auto px-5 sm:px-6 py-10 sm:py-14 space-y-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div class="lg:col-span-6 space-y-4">
                <h1 class="font-display text-4xl sm:text-5xl lg:text-[3.3rem] font-bold leading-[1.06] tracking-[-0.03em] text-hero-ink">
                  Where do you stand when the words are clear?
                </h1>
                <p class="text-sm sm:text-base text-hero-muted leading-relaxed max-w-lg">
                  Pick any length from 1 to {{ maxQuestions }} questions. Opening items sweep across disciplines, then adaptive selection sharpens your closest Ideology match.
                </p>
              </div>

              <!-- Custom 1..120 Question Count Picker (Slider + Numeric Input + Presets) -->
              <div class="lg:col-span-6">
                <div class="nha-card rounded-2xl p-6 sm:p-8">
                  <div class="flex items-center justify-between gap-3 mb-5">
                    <div class="flex items-baseline gap-1.5">
                      <label class="sr-only" for="nha-custom-count-input">Number of questions</label>
                      <input
                        id="nha-custom-count-input"
                        type="number"
                        min="1"
                        [max]="maxQuestions"
                        step="1"
                        [formControl]="countInputControl"
                        (blur)="commitTypedCount()"
                        (keydown.enter)="commitTypedCount()"
                        class="nha-input w-20 h-10 px-2.5 text-center font-display text-xl font-bold text-ink tabular-nums"
                      />
                      <span class="font-display text-sm font-bold text-ink-muted">Q</span>
                    </div>
                    <span class="nha-meta">
                      ~{{ estimatedMinutes() }} min
                    </span>
                  </div>

                  <!-- Full-width range slider -->
                  <div class="w-full">
                    <input
                      type="range"
                      min="1"
                      [max]="maxQuestions"
                      step="1"
                      [formControl]="countControl"
                      aria-label="Slide to choose number of questions"
                      class="w-full accent-brand cursor-pointer h-2 rounded-lg bg-sand"
                    />
                    <div class="flex justify-between nha-meta text-ink-faint mt-1.5">
                      <span>1 Q</span>
                      <span>30 Q</span>
                      <span>60 Q</span>
                      <span>90 Q</span>
                      <span>120 Q</span>
                    </div>
                  </div>

                  <!-- Quick Preset Buttons -->
                  <div class="grid grid-cols-4 gap-2 mt-5" role="group" aria-label="Quick question count presets">
                    @for (preset of presets; track preset.count) {
                      <button
                        type="button"
                        class="py-2.5 px-2 rounded-xl text-center transition-colors cursor-pointer"
                        [class]="selectedCount() === preset.count
                          ? 'bg-brand text-brand-ink'
                          : 'bg-canvas text-ink hover:bg-sand'"
                        (click)="setQuestionCount(preset.count)"
                      >
                        <div class="font-display font-bold text-xs sm:text-sm tabular-nums">{{ preset.count }} Q</div>
                        <div
                          class="nha-meta mt-0.5"
                          [class]="selectedCount() === preset.count ? 'text-brand-ink/80' : 'text-ink-faint'"
                        >
                          {{ preset.label }}
                        </div>
                      </button>
                    }
                  </div>

                  <p class="mt-5 text-center text-xs sm:text-sm text-ink-muted min-h-5">
                    {{ countInsight() }}
                  </p>

                  <button
                    type="button"
                    class="mt-5 w-full nha-btn nha-btn-primary"
                    [style.--c]="latestAccent()"
                    [style.--on]="latestInk()"
                    (click)="startCustomQuiz()"
                  >
                    <span>Start Quiz</span>
                    <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_forward</mat-icon>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ng-template>

      <!-- Slide 2/3: Saved Results Snapshot -->
      <ng-template appDeckSlide="Your Result" [badge]="resultCards().length || null" [accentColor]="catColors.ideologies">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 sm:py-12">
          <div class="mb-7 pb-4 border-b border-hairline">
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink">Your Latest Results</h2>
            <p class="text-sm text-ink-muted mt-1">
              Every completed run displays your axes and Confidence rating. Open any card for the full breakdown.
            </p>
          </div>

          @if (resultCards().length === 0) {
            <section class="nha-card rounded-2xl py-16 px-6 text-center">
              <div class="w-12 h-12 rounded-xl bg-sand text-ink mx-auto flex items-center justify-center mb-4">
                <mat-icon translate="no" class="notranslate text-[24px]! w-6! h-6! leading-6!">analytics</mat-icon>
              </div>
              <h3 class="font-display text-xl font-bold text-ink">No completed results yet</h3>
              <p class="mt-2 text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                Start a quiz on Slide 1/3 or preview an in-progress draft on Slide 3/3 anytime.
              </p>
              <button
                type="button"
                class="mt-6 nha-btn nha-btn-primary-neutral"
                (click)="activeSlide.set(0)"
              >
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_back</mat-icon>
                <span>Go to Start</span>
              </button>
            </section>
          } @else {
            <div class="space-y-5">
              @for (item of resultCards(); track item.id) {
                <article class="nha-card rounded-2xl overflow-hidden">
                  <div class="h-1 w-full" [style.background]="item.stripe" aria-hidden="true"></div>
                  <div class="grid grid-cols-1 lg:grid-cols-12">
                    <div class="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-hairline">
                      <div>
                        <div class="nha-meta flex flex-wrap items-center gap-1.5">
                          <span>{{ item.mode }} Q · {{ item.family }} · {{ item.dateLabel }}</span>
                        </div>
                        <div class="flex items-start gap-3 mt-2">
                          @if (item.topEmblem; as emb) {
                            <div class="w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                              <app-emblem-icon
                                [emblem]="emb"
                                [size]="40"
                                [titleText]="emb.title + ' (' + emb.origin + ')'"
                              />
                            </div>
                          }
                          <h3 class="font-display text-2xl sm:text-[1.9rem] font-bold leading-tight text-ink min-w-0">
                            {{ item.topName }}
                          </h3>
                        </div>
                        <div class="mt-4 flex flex-wrap items-baseline gap-5 font-display tabular-nums">
                          <div>
                            <span class="text-3xl font-bold nha-tint-text" [style.--c]="item.accent">{{ item.similarity }}%</span>
                            <span class="text-xs text-ink-muted ml-1">Match</span>
                          </div>
                          <div class="text-sm font-semibold text-cat-values">
                            {{ item.derivedCount }} Values
                          </div>
                          <div class="nha-meta">
                            {{ item.confidenceLevel }} · {{ item.axesCovered }}/20 axes
                          </div>
                        </div>
                      </div>

                      <div class="mt-7 pt-4 border-t border-hairline flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          class="nha-btn nha-btn-primary"
                          [style.--c]="item.accent"
                          [style.--on]="item.ink"
                          (click)="openResult(item.id)"
                        >
                          <span>View Full Results</span>
                          <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4! shrink-0">arrow_forward</mat-icon>
                        </button>
                        <button
                          type="button"
                          class="nha-btn nha-btn-secondary"
                          (click)="copyShareLink(item.snapshot)"
                        >
                          <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! shrink-0">
                            {{ copiedId() === item.id ? 'check' : 'link' }}
                          </mat-icon>
                          <span>{{ copiedId() === item.id ? 'Share Link Copied' : 'Copy Share Link' }}</span>
                        </button>
                        <button
                          type="button"
                          class="nha-btn nha-btn-secondary"
                          [disabled]="exportingId() === item.id"
                          (click)="saveCard(item.snapshot)"
                        >
                          <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! shrink-0">download</mat-icon>
                          <span>{{ exportingId() === item.id ? 'Creating 2 PNGs...' : 'Download 2 PNGs' }}</span>
                        </button>
                      </div>
                    </div>

                    <!-- Axes Compact Spectrum Strip -->
                    <div class="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                      <div class="flex flex-wrap items-baseline justify-between gap-2">
                        <div class="font-display text-xs font-semibold text-cat-axes">
                          Axes
                        </div>
                        <div class="nha-meta flex items-center gap-3">
                          <span class="text-pole-a">L {{ item.leftCount }}</span>
                          <span class="text-ink">B {{ item.balancedCount }}</span>
                          <span class="text-pole-b">R {{ item.rightCount }}</span>
                        </div>
                      </div>

                      <div class="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3">
                        @for (entry of item.allAxes; track entry.axisId) {
                          <div class="space-y-1">
                            <div class="flex items-baseline justify-between gap-1 text-[11px] tabular-nums">
                              <span class="truncate min-w-0 font-medium" [style.--c]="entry.axisColor" [class]="entry.answered ? 'nha-tint-text' : 'text-ink-muted'">
                                {{ entry.name }}
                              </span>
                              <span
                                class="font-semibold tabular-nums shrink-0"
                                [style.--c]="entry.poleColor"
                                [class]="!entry.answered ? 'text-ink-faint' : entry.balanced ? 'text-ink' : 'nha-tint-text'"
                              >
                                {{ entry.answered ? entry.score : '-' }}
                              </span>
                            </div>
                            <div class="relative h-1.5 rounded-full bg-sand overflow-hidden">
                              <div class="absolute left-1/2 top-0 bottom-0 w-px bg-ink/25 z-10"></div>
                              @if (entry.answered && !entry.balanced) {
                                <div
                                  class="absolute top-0 bottom-0 rounded-full"
                                  [style.background-color]="entry.poleColor"
                                  [style.left.%]="entry.barStart"
                                  [style.width.%]="entry.barWidth"
                                ></div>
                              } @else if (entry.answered) {
                                <div
                                  class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ink"
                                  [style.left.%]="entry.score"
                                ></div>
                              }
                            </div>
                          </div>
                        }
                      </div>

                      <div class="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted tabular-nums">
                        <span>Avg. lean: <strong class="text-ink">{{ item.meanDisplacement }}</strong> pts</span>
                        <span>Answered: <strong class="text-ink">{{ item.answeredCount }} / {{ item.totalQuestions }}</strong></span>
                      </div>
                    </div>
                  </div>
                </article>
              }
            </div>
          }
        </div>
      </ng-template>

      <!-- Slide 3/3: Unfinished / In-Progress Quiz Queue -->
      <ng-template appDeckSlide="In Progress" [badge]="draftCards().length || null" [accentColor]="catColors.axes">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 sm:py-12">
          <div class="mb-7 pb-4 border-b border-hairline">
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink">In Progress</h2>
            <p class="text-sm text-ink-muted mt-1">
              Every unfinished quiz stays saved here so you can resume, preview live results, or keep multiple lengths side by side.
            </p>
          </div>

          @if (draftCards().length === 0) {
            <section class="nha-card rounded-2xl py-16 px-6 text-center">
              <div class="w-12 h-12 rounded-xl bg-sand text-ink mx-auto flex items-center justify-center mb-4">
                <mat-icon translate="no" class="notranslate text-[24px]! w-6! h-6! leading-6!">edit_note</mat-icon>
              </div>
              <h3 class="font-display text-xl font-bold text-ink">No unfinished quizzes</h3>
              <p class="mt-2 text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                Whenever you pause mid-quiz or start multiple runs, they appear right here on Slide 3/3.
              </p>
              <button
                type="button"
                class="mt-6 nha-btn nha-btn-primary-neutral"
                (click)="activeSlide.set(0)"
              >
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">play_arrow</mat-icon>
                <span>Start a Quiz</span>
              </button>
            </section>
          } @else {
            <div class="space-y-4">
              @for (draft of draftCards(); track draft.id) {
                <article class="nha-card rounded-2xl p-5 sm:p-6 space-y-4">
                  <div class="flex flex-wrap items-start justify-between gap-4">
                    <div class="flex items-start gap-3.5 min-w-0">
                      <div class="w-11 h-11 rounded-xl bg-sand text-ink flex items-center justify-center shrink-0">
                        <mat-icon translate="no" class="notranslate text-[20px]! w-5! h-5! leading-5!">edit_note</mat-icon>
                      </div>
                      <div class="min-w-0">
                        <div class="nha-meta flex flex-wrap items-center gap-x-1.5">
                          <span>{{ draft.targetCount }} Q Target</span>
                          <span>·</span>
                          <span>{{ draft.axesCovered }}/20 axes touched</span>
                          <span>·</span>
                          <span>Updated {{ draft.updatedLabel }}</span>
                        </div>
                        <h3 class="font-display text-lg sm:text-xl font-bold text-ink mt-1 tabular-nums">
                          {{ draft.answeredCount }} / {{ draft.targetCount }} answered ({{ draft.pct }}%)
                        </h3>
                      </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                      <button
                        type="button"
                        class="nha-btn nha-btn-primary-neutral"
                        (click)="resumeDraft(draft.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! shrink-0">play_arrow</mat-icon>
                        <span>Resume</span>
                      </button>

                      @if (draft.answeredCount > 0) {
                        <button
                          type="button"
                          class="nha-btn nha-btn-secondary"
                          (click)="previewDraft(draft.id)"
                        >
                          <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4! shrink-0">analytics</mat-icon>
                          <span>View Results</span>
                        </button>
                      }

                      <button
                        type="button"
                        class="nha-btn nha-btn-danger"
                        (click)="discardDraft(draft.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4! shrink-0">delete_outline</mat-icon>
                        <span>Discard</span>
                      </button>
                    </div>
                  </div>

                  <div class="h-2 rounded-full bg-sand overflow-hidden">
                    <div
                      class="h-full rounded-full bg-cat-axes transition-[width] duration-200"
                      [style.width.%]="draft.pct"
                    ></div>
                  </div>
                </article>
              }
            </div>
          }
        </div>
      </ng-template>
    </app-horizontal-deck>
  `,
})
export class HomePage {
  readonly store = inject(QuizStore);
  private readonly theme = inject(Theme);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  readonly maxQuestions = ALL_QUESTIONS.length;
  readonly catColors = CATEGORY_COLORS;
  readonly activeSlide = signal(0);
  readonly selectedCount = signal(30);
  readonly copiedId = signal<string | null>(null);
  readonly exportingId = signal<string | null>(null);

  readonly countControl = new FormControl(30, {nonNullable: true});
  readonly countInputControl = new FormControl<number | null>(30);

  readonly presets = [
    {count: 15, label: 'Express'},
    {count: 30, label: 'Quick'},
    {count: 60, label: 'Standard'},
    {count: 120, label: 'Full'},
  ] as const;

  constructor() {
    this.countControl.valueChanges.pipe(takeUntilDestroyed()).subscribe((val) => {
      const clamped = this.clampCount(val);
      this.selectedCount.set(clamped);
      if (this.countInputControl.value !== clamped) {
        this.countInputControl.setValue(clamped, {emitEvent: false});
      }
    });

    this.countInputControl.valueChanges.pipe(takeUntilDestroyed()).subscribe((val) => {
      if (val !== null && typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= this.maxQuestions) {
        const rounded = Math.round(val);
        this.selectedCount.set(rounded);
        if (this.countControl.value !== rounded) {
          this.countControl.setValue(rounded, {emitEvent: false});
        }
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.copyTimer) {
        clearTimeout(this.copyTimer);
        this.copyTimer = null;
      }
    });
  }

  readonly estimatedMinutes = computed(() => Math.max(1, Math.round(this.selectedCount() * 0.23)));

  readonly latestAccent = computed(() => {
    const cards = this.resultCards();
    return cards.length > 0 ? cards[0].accent : null;
  });

  readonly latestInk = computed(() => {
    const accent = this.latestAccent();
    return accent ? inkOn(accent) : null;
  });

  readonly countInsight = computed(() => {
    const n = this.selectedCount();
    if (n < 10) {
      return `Rapid probe (${n} Q): high-splitter opening across groups for a preliminary Ideology signal.`;
    }
    if (n < 28) {
      return `Focused adaptive run (${n} Q): sweeps across groups then narrows top Ideologies.`;
    }
    if (n < 60) {
      return `Balanced adaptive run (${n} Q): broad axis coverage with strong Ideology tie-breaking.`;
    }
    if (n < this.maxQuestions) {
      return `Deep adaptive run (${n} Q): high confidence across axes and derived Values.`;
    }
    return `Complete archive (${this.maxQuestions} Q): every question for maximum Ideology and Value precision.`;
  });

  readonly resultCards = computed(() => {
    const history = this.store.history();
    const current = this.store.currentResult();
    const snapshots: ResultSnapshot[] =
      history.length > 0 ? [...history] : current ? [current] : [];

    return snapshots.map((res) => {
      const ideologies = matchIdeologies(res);
      const top = ideologies[0] ?? null;
      const derived = evaluateDerivedValues(res);
      const confidence = assessResultConfidence(res, top);
      let leftCount = 0;
      let balancedCount = 0;
      let rightCount = 0;

      const allAxes = AXES.map((axis) => {
        const entry = res.scores[axis.id];
        const answered = entry.sampleCount > 0;
        const score = entry.score;
        const balanced = answered && isBalancedScore(score);
        if (answered) {
          if (balanced) balancedCount += 1;
          else if (score < 50) leftCount += 1;
          else rightCount += 1;
        }
        return {
          axisId: axis.id,
          name: axis.name,
          axisColor: getAxisColor(axis.id),
          poleColor: balanced ? null : getPoleColor(axis.id, score < 50 ? 'a' : 'b'),
          score,
          answered,
          balanced,
          barStart: Math.min(50, score),
          barWidth: Math.max(balanced ? 0 : 3, Math.abs(score - 50)),
        };
      });

      return {
        id: res.id,
        snapshot: res,
        mode: res.mode,
        topName: top ? top.ideology.name : 'No Match Yet',
        topEmblem: top ? getIdeologyEmblem(top.ideology.id) : null,
        family: top ? top.ideology.family : '20-Axis Summary',
        accent: top ? getIdeologyColor(top.ideology.id) : DEFAULT_FALLBACK_INK,
        ink: inkOn(top ? getIdeologyColor(top.ideology.id) : DEFAULT_FALLBACK_INK),
        stripe: top
          ? getAccentStripe(top.ideology.id, getIdeologyColor(top.ideology.id))
          : DEFAULT_FALLBACK_INK,
        similarity: top ? top.similarity : 0,
        derivedCount: derived.length,
        confidenceLevel: confidence.level,
        axesCovered: confidence.axesCovered,
        meanDisplacement: res.meanDisplacement.toFixed(1),
        answeredCount: res.answeredCount,
        totalQuestions: res.totalQuestions,
        leftCount,
        balancedCount,
        rightCount,
        dateLabel: formatDateShort(res.completedAt),
        allAxes,
      };
    });
  });

  readonly draftCards = computed(() =>
    this.store.drafts().map((draft) => {
      const answeredIds = Object.keys(draft.answers);
      const touchedAxes = new Set<AxisId>();
      for (const qId of answeredIds) {
        const q = QUESTION_MAP[qId];
        if (q) touchedAxes.add(AXIS_MAP[q.axisId].id);
      }
      const pct = draft.mode > 0 ? Math.round((answeredIds.length / draft.mode) * 100) : 0;
      return {
        id: draft.id,
        targetCount: draft.mode,
        answeredCount: answeredIds.length,
        axesCovered: touchedAxes.size,
        pct,
        updatedLabel: formatDateTime(draft.updatedAt),
      };
    }),
  );

  setQuestionCount(count: number): void {
    const clamped = this.clampCount(count);
    this.selectedCount.set(clamped);
    this.countControl.setValue(clamped, {emitEvent: false});
    this.countInputControl.setValue(clamped, {emitEvent: false});
  }

  commitTypedCount(): void {
    const raw = this.countInputControl.value;
    const clamped = raw === null ? this.selectedCount() : this.clampCount(raw);
    this.setQuestionCount(clamped);
  }

  startCustomQuiz(): void {
    this.commitTypedCount();
    this.store.startNewSession(this.selectedCount());
    void this.router.navigate(['/quiz']);
  }

  resumeDraft(draftId: string): void {
    const resumed = this.store.resumeDraft(draftId);
    if (resumed) {
      void this.router.navigate(['/quiz']);
    }
  }

  previewDraft(draftId: string): void {
    const preview = this.store.openDraftPreview(draftId);
    if (preview) {
      void this.router.navigate(['/results'], {queryParams: {preview: '1'}});
    }
  }

  discardDraft(draftId: string): void {
    this.store.discardDraft(draftId);
  }

  openResult(id: string): void {
    this.store.selectRunAsCurrent(id);
    void this.router.navigate(['/results']);
  }

  async copyShareLink(snapshot: ResultSnapshot): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const copied = await copySnapshotShareLink(snapshot);
      if (!copied) {
        this.store.notify('Clipboard access is unavailable in this browser.');
        return;
      }
      this.copiedId.set(snapshot.id);
      this.store.notify('Share link copied.');
      if (this.copyTimer) {
        clearTimeout(this.copyTimer);
      }
      this.copyTimer = setTimeout(() => {
        this.copyTimer = null;
        if (this.copiedId() === snapshot.id) this.copiedId.set(null);
      }, 2200);
    } catch {
      this.store.notify('Could not copy share link automatically.');
    }
  }

  async saveCard(snapshot: ResultSnapshot): Promise<void> {
    if (this.exportingId()) return;
    this.exportingId.set(snapshot.id);
    try {
      await downloadProfileCardPng(
        snapshot,
        matchIdeologies(snapshot),
        evaluateDerivedValues(snapshot),
        this.theme.mode(),
      );
      this.store.notify('Saved both PNG cards (1080×1920 and 1920×1080).');
    } catch {
      this.store.notify('Could not create the image in this browser.');
    } finally {
      this.exportingId.set(null);
    }
  }

  private clampCount(raw: number): number {
    if (!Number.isFinite(raw)) return this.selectedCount();
    return Math.max(1, Math.min(this.maxQuestions, Math.round(raw)));
  }
}

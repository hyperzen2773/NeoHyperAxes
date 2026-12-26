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
import {Router} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {DeckSlide, HorizontalDeck} from '../components/horizontal-deck';
import {AXES} from '../data/axes';
import {
  CATEGORY_COLORS,
  getAxisColor,
  getIdeologyColor,
  getPoleColor,
} from '../data/palette';
import {QuizMode, ResultSnapshot} from '../data/models';
import {QuizStore} from '../services/quiz-store';
import {downloadProfileCardPng} from '../services/profile-card-export';
import {
  evaluateDerivedValues,
  isBalancedScore,
  matchIdeologies,
} from '../services/scoring';
import {Theme} from '../services/theme';
import {buildShareUrl} from '../services/share-codec';

interface EditionSpec {
  readonly mode: QuizMode;
  readonly title: string;
  readonly perAxis: string;
  readonly minutes: string;
  readonly summary: string;
}

@Component({
  selector: 'app-home-page',
  imports: [MatIconModule, HorizontalDeck, DeckSlide],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-horizontal-deck
      [(activeIndex)]="activeSlide"
      [showTabs]="resultCards().length > 0"
      [showFooterNav]="resultCards().length > 0"
      ariaLabel="Home pages"
    >
      <!-- Slide 1: Start & 3-Column Quiz Length Picker -->
      <ng-template appDeckSlide="Start">
        <section class="bg-hero text-hero-ink border-b border-hairline min-h-[calc(100vh-50px)] flex items-center">
          <div class="w-full max-w-[1200px] mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div class="lg:col-span-6 space-y-4">
                <h1 class="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.06] tracking-[-0.03em] text-hero-ink">
                  Where do you stand when the words are clear?
                </h1>
                <p class="text-sm sm:text-base text-hero-muted leading-relaxed max-w-lg">
                  Choose a length on the right to map your views across 20 core axes.
                </p>
              </div>

              <!-- Uniform Minimal B&W 3-Column Quiz Length Picker (Standard pre-selected) -->
              <div class="lg:col-span-6">
                <div class="nha-card rounded-2xl p-6 sm:p-8">
                  <div class="font-display text-xs font-semibold tracking-[0.1em] uppercase text-ink-muted mb-5">
                    Select Your Length
                  </div>

                  <div class="grid grid-cols-3 gap-2.5 sm:gap-3" role="radiogroup" aria-label="Select your quiz length">
                    @for (edition of editions; track edition.mode) {
                      <button
                        type="button"
                        role="radio"
                        [attr.aria-checked]="selectedMode() === edition.mode"
                        class="flex flex-col items-center justify-center text-center px-2 py-4 sm:py-5 rounded-xl border transition-colors duration-150 cursor-pointer"
                        [class]="selectedMode() === edition.mode
                          ? 'bg-brand text-brand-ink border-brand'
                          : 'bg-canvas text-ink border-hairline hover:bg-sand'"
                        (click)="selectedMode.set(edition.mode)"
                      >
                        <span class="font-display font-bold text-sm sm:text-base leading-tight">
                          {{ edition.title }}
                        </span>
                        <span
                          class="text-xs font-mono tabular-nums mt-1.5 font-semibold"
                          [class]="selectedMode() === edition.mode
                            ? 'text-brand-ink'
                            : 'text-ink-muted'"
                        >
                          {{ edition.mode }} Q
                        </span>
                        <span
                          class="text-[11px] font-mono tabular-nums mt-1"
                          [class]="selectedMode() === edition.mode
                            ? 'text-brand-ink/80'
                            : 'text-ink-muted'"
                        >
                          {{ edition.perAxis }}
                        </span>
                        <span
                          class="text-[11px] font-mono tabular-nums mt-0.5"
                          [class]="selectedMode() === edition.mode
                            ? 'text-brand-ink/70'
                            : 'text-ink-faint'"
                        >
                          {{ edition.minutes }}
                        </span>
                      </button>
                    }
                  </div>

                  <p class="mt-5 text-center text-sm text-ink-muted min-h-5">
                    {{ activeEdition().summary }}
                  </p>

                  <button
                    type="button"
                    class="mt-5 w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-brand text-brand-ink font-display text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    (click)="beginSelectedMode()"
                  >
                    <span>Start Quiz</span>
                    <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_forward</mat-icon>
                  </button>
                </div>
              </div>
            </div>

            @if (pendingOverwriteMode(); as mode) {
              <section class="nha-card rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <p class="text-sm text-ink min-w-0 flex-1 basis-60">
                  Starting a new <strong>{{ mode }}-question run</strong> replaces the {{ store.activeSession()?.mode }}-question run currently in progress.
                </p>
                <div class="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    class="px-4 py-2 bg-brand text-brand-ink text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                    (click)="confirmOverwrite()"
                  >
                    Start New &amp; Replace Saved
                  </button>
                  <button
                    type="button"
                    class="px-4 py-2 border border-hairline bg-paper text-ink text-xs font-medium rounded-lg hover:bg-sand transition-colors cursor-pointer"
                    (click)="pendingOverwriteMode.set(null)"
                  >
                    Keep Saved Quiz
                  </button>
                </div>
              </section>
            }

            @if (store.activeSession(); as saved) {
              <section class="nha-card rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 overflow-hidden">
                <div class="flex items-center gap-4 min-w-0 flex-1 basis-60">
                  <div class="w-10 h-10 rounded-xl bg-sand border border-hairline text-ink flex items-center justify-center shrink-0">
                    <mat-icon translate="no" class="notranslate text-[20px]! w-5! h-5! leading-5!">edit_note</mat-icon>
                  </div>
                  <div class="min-w-0">
                    <div class="text-xs font-mono uppercase tracking-[0.08em] text-ink-faint">
                      In Progress
                    </div>
                    <div class="font-display text-base sm:text-lg font-bold text-ink mt-0.5 tabular-nums">
                      {{ saved.mode }}-question run · {{ store.activeAnsweredCount() }} / {{ saved.questionIds.length }} answered
                    </div>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    class="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2 rounded-xl bg-brand text-brand-ink text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    (click)="resumeSession()"
                  >
                    <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! shrink-0">play_arrow</mat-icon>
                    <span>Resume Saved Quiz</span>
                  </button>
                  <button
                    type="button"
                    class="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2 rounded-xl border border-hairline bg-paper text-ink-muted text-sm hover:text-ink hover:bg-sand transition-colors cursor-pointer"
                    (click)="discardSession()"
                  >
                    <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! shrink-0">delete_outline</mat-icon>
                    <span>Discard Saved Quiz</span>
                  </button>
                </div>
              </section>
            }
          </div>
        </section>
      </ng-template>

      <!-- Slide 2: Full-Data Saved Results Snapshot (all 20 axes plotted per card, NO delete button) -->
      @if (resultCards().length > 0) {
        <ng-template appDeckSlide="Your Result" [badge]="resultCards().length" [accentColor]="catColors.ideologies">
          <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 sm:py-12">
            <div class="mb-7 pb-4 border-b border-hairline">
              <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink">Your Latest Results</h2>
              <p class="text-sm text-ink-muted mt-1">
                Every saved run shows all 20 axes at a glance — open any card for the complete breakdown.
              </p>
            </div>

            <div class="space-y-5">
              @for (item of resultCards(); track item.id) {
                <article class="nha-card rounded-2xl overflow-hidden">
                  <div class="h-1 w-full" [style.background-color]="item.accent" aria-hidden="true"></div>
                  <div class="grid grid-cols-1 lg:grid-cols-12">
                    <div class="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-hairline">
                      <div>
                        <div class="text-xs font-mono text-ink-faint">
                          {{ item.mode }} Q · {{ item.family }} · {{ item.dateLabel }}
                        </div>
                        <h3 class="font-display text-2xl sm:text-[1.9rem] font-bold leading-tight text-ink mt-2">
                          {{ item.topName }}
                        </h3>
                        <div class="mt-4 flex items-baseline gap-5 font-display tabular-nums">
                          <div>
                            <span class="text-3xl font-bold nha-tint-text" [style.--c]="item.accent">{{ item.similarity }}%</span>
                            <span class="text-xs text-ink-muted ml-1">Match</span>
                          </div>
                          <div class="text-sm font-semibold text-cat-values">
                            {{ item.derivedCount }} Values
                          </div>
                        </div>
                      </div>

                      <div class="mt-7 pt-4 border-t border-hairline flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          class="inline-flex items-center gap-1.5 min-h-9 px-4 py-1.5 rounded-lg bg-brand text-brand-ink text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                          (click)="openResult(item.id)"
                        >
                          <span>View Full Results</span>
                          <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4! shrink-0">arrow_forward</mat-icon>
                        </button>
                        <button
                          type="button"
                          class="inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 rounded-lg border border-hairline bg-paper text-ink text-xs font-semibold hover:bg-sand transition-colors cursor-pointer"
                          (click)="copyShareLink(item.snapshot)"
                        >
                          <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! shrink-0">
                            {{ copiedId() === item.id ? 'check' : 'link' }}
                          </mat-icon>
                          <span>{{ copiedId() === item.id ? 'Share Link Copied' : 'Copy Share Link' }}</span>
                        </button>
                        <button
                          type="button"
                          class="inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 rounded-lg border border-hairline bg-paper text-ink text-xs font-semibold hover:bg-sand transition-colors cursor-pointer disabled:opacity-50"
                          [disabled]="exportingId() === item.id"
                          (click)="saveCard(item.snapshot)"
                        >
                          <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! shrink-0">download</mat-icon>
                          <span>{{ exportingId() === item.id ? 'Creating 2 PNGs...' : 'Download 2 PNGs (9:16 + 16:9)' }}</span>
                        </button>
                      </div>
                    </div>

                    <!-- All 20 Axes Compact Spectrum Strip (zero truncation) -->
                    <div class="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                      <div class="flex flex-wrap items-baseline justify-between gap-2">
                        <div class="font-display text-xs font-semibold tracking-[0.08em] uppercase text-cat-axes flex items-center gap-1.5">
                          <span class="w-2 h-2 rounded-full bg-cat-axes shrink-0" aria-hidden="true"></span>
                          <span>Axes 20</span>
                        </div>
                        <div class="text-xs font-mono tabular-nums text-ink-muted flex items-center gap-3">
                          <span class="text-pole-a">L {{ item.leftCount }}</span>
                          <span class="text-ink">B {{ item.balancedCount }}</span>
                          <span class="text-pole-b">R {{ item.rightCount }}</span>
                        </div>
                      </div>

                      <div class="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3">
                        @for (entry of item.allAxes; track entry.axisId) {
                          <div class="space-y-1">
                            <div class="flex items-baseline justify-between gap-1 text-[11px] tabular-nums">
                              <span class="truncate inline-flex items-center gap-1 min-w-0 text-ink-muted">
                                <span class="w-1.5 h-1.5 rounded-full shrink-0" [style.background-color]="entry.axisColor" aria-hidden="true"></span>
                                <span class="truncate">{{ entry.name }}</span>
                              </span>
                              <span
                                class="font-mono font-semibold shrink-0"
                                [style.--c]="entry.poleColor"
                                [class]="!entry.answered ? 'text-ink-faint' : entry.balanced ? 'text-ink' : 'nha-tint-text'"
                              >
                                {{ entry.answered ? entry.score : '—' }}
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
          </div>
        </ng-template>
      }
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

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyTimer) {
        clearTimeout(this.copyTimer);
        this.copyTimer = null;
      }
    });
  }

  readonly catColors = CATEGORY_COLORS;
  readonly activeSlide = signal(0);
  readonly selectedMode = signal<QuizMode>(60);
  readonly pendingOverwriteMode = signal<QuizMode | null>(null);
  readonly copiedId = signal<string | null>(null);
  readonly exportingId = signal<string | null>(null);

  readonly editions: readonly EditionSpec[] = [
    {
      mode: 30,
      title: 'Quick',
      perAxis: '1–2 / axis',
      minutes: '~6 min',
      summary: 'Fast snapshot covering all 20 axes.',
    },
    {
      mode: 60,
      title: 'Standard',
      perAxis: '3 / axis',
      minutes: '~14 min',
      summary: 'Balanced coverage across all 20 axes.',
    },
    {
      mode: 120,
      title: 'Deep',
      perAxis: '6 / axis',
      minutes: '~28 min',
      summary: 'Every question for maximum precision.',
    },
  ];

  readonly activeEdition = computed<EditionSpec>(
    () => this.editions.find((e) => e.mode === this.selectedMode()) ?? this.editions[1],
  );

  readonly resultCards = computed(() => {
    const history = this.store.history();
    const current = this.store.currentResult();
    const snapshots: ResultSnapshot[] =
      history.length > 0 ? [...history] : current ? [current] : [];

    return snapshots.map((res) => {
      const ideologies = matchIdeologies(res);
      const top = ideologies[0];
      const derived = evaluateDerivedValues(res);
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
        topName: top ? top.ideology.name : 'Custom Synthesis',
        family: top ? top.ideology.family : '20-Axis Summary',
        accent: top ? getIdeologyColor(top.ideology.id) : '#111111',
        similarity: top ? top.similarity : 0,
        derivedCount: derived.length,
        meanDisplacement: res.meanDisplacement.toFixed(1),
        answeredCount: res.answeredCount,
        totalQuestions: res.totalQuestions,
        leftCount,
        balancedCount,
        rightCount,
        dateLabel: new Date(res.completedAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        allAxes,
      };
    });
  });

  beginSelectedMode(): void {
    const mode = this.selectedMode();
    if (this.store.hasActiveSession() && this.store.activeAnsweredCount() > 0) {
      this.pendingOverwriteMode.set(mode);
      return;
    }
    this.store.startNewSession(mode);
    void this.router.navigate(['/quiz']);
  }

  confirmOverwrite(): void {
    const mode = this.pendingOverwriteMode();
    if (!mode) return;
    this.pendingOverwriteMode.set(null);
    this.store.startNewSession(mode);
    void this.router.navigate(['/quiz']);
  }

  resumeSession(): void {
    void this.router.navigate(['/quiz']);
  }

  discardSession(): void {
    this.store.discardActiveSession();
    this.pendingOverwriteMode.set(null);
  }

  openResult(id: string): void {
    this.store.selectRunAsCurrent(id);
    void this.router.navigate(['/results']);
  }

  async copyShareLink(snapshot: ResultSnapshot): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const url = buildShareUrl(snapshot, window.document.baseURI || window.location.origin);
      await navigator.clipboard.writeText(url);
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
}

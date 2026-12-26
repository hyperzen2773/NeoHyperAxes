import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AXES, AXIS_CHAPTERS} from '../data/axes';
import {
  AXIS_ICON_MAP,
  getAxisColor,
  getGroupColor,
  getGroupIcon,
  getPoleColor,
} from '../data/palette';
import {AxisChapter, AxisDef, AxisId, AxisScore} from '../data/models';
import {QUESTION_MAP} from '../data/questions';
import {getDominantPoleLabel, getIntensityLabel, isBalancedScore} from '../services/scoring';

type SortKey = 'chapter' | 'displacement' | 'divergence';

interface LedgerRow {
  readonly axis: AxisDef;
  readonly icon: string;
  readonly axisColor: string;
  readonly poleAColor: string;
  readonly poleBColor: string;
  readonly dominantPoleColor: string;
  readonly chapterColor: string;
  readonly score: number;
  readonly balanced: boolean;
  readonly sampleCount: number;
  readonly compareScore: number | null;
  readonly referenceScore: number | null;
  readonly referenceGap: number | null;
  readonly divergence: number;
  readonly dominant: string;
  readonly intensity: string;
  readonly barStartPct: number;
  readonly barWidthPct: number;
  readonly answeredEntries: readonly {
    readonly questionId: string;
    readonly prompt: string;
    readonly answerLabel: string;
    readonly note: string;
    readonly value: number;
  }[];
}

interface LedgerGroup {
  readonly key: string;
  readonly chapter: AxisChapter | null;
  readonly color: string | null;
  readonly icon: string | null;
  readonly avgScore: number | null;
  readonly answeredCount: number;
  readonly rows: readonly LedgerRow[];
}

@Component({
  selector: 'app-bipolar-ledger',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="nha-card rounded-2xl overflow-hidden">
      <!-- Header & Segmented Sort Controls -->
      <div class="p-5 sm:p-6 border-b border-hairline flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 class="font-display text-lg sm:text-xl font-bold text-ink flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-cat-axes shrink-0" aria-hidden="true"></span>
            <span>All 20 Axes</span>
          </h3>
          <p class="text-xs sm:text-sm text-ink-muted mt-1">
            Tap any row to read both poles and see which answers shaped your score. Scores between 43 and 57 count as Balanced.
          </p>
        </div>

        <div class="inline-flex items-center gap-1 bg-sand border border-hairline p-1 rounded-xl" role="group" aria-label="Sort axes">
          <button
            type="button"
            class="px-3 py-1.5 text-xs font-display font-semibold whitespace-nowrap shrink-0 rounded-lg transition-colors cursor-pointer"
            [class]="sortBy() === 'chapter' ? 'bg-cat-groups text-white border border-cat-groups' : 'text-ink-muted hover:text-cat-groups border border-transparent'"
            (click)="sortBy.set('chapter')"
          >
            By Group
          </button>
          <button
            type="button"
            class="px-3 py-1.5 text-xs font-display font-semibold whitespace-nowrap shrink-0 rounded-lg transition-colors cursor-pointer"
            [class]="sortBy() === 'displacement' ? 'bg-cat-axes text-white border border-cat-axes' : 'text-ink-muted hover:text-cat-axes border border-transparent'"
            (click)="sortBy.set('displacement')"
          >
            Strongest
          </button>
          @if (compareScores()) {
            <button
              type="button"
              class="px-3 py-1.5 text-xs font-display font-semibold whitespace-nowrap shrink-0 rounded-lg transition-colors cursor-pointer"
              [class]="sortBy() === 'divergence' ? 'bg-cat-profiles text-white border border-cat-profiles' : 'text-ink-muted hover:text-cat-profiles border border-transparent'"
              (click)="sortBy.set('divergence')"
            >
              Largest Diff
            </button>
          } @else if (referenceScores()) {
            <button
              type="button"
              class="px-3 py-1.5 text-xs font-display font-semibold whitespace-nowrap shrink-0 rounded-lg transition-colors cursor-pointer"
              [class]="sortBy() === 'divergence' ? 'bg-cat-profiles text-white border border-cat-profiles' : 'text-ink-muted hover:text-cat-profiles border border-transparent'"
              (click)="sortBy.set('divergence')"
            >
              Largest Gap
            </button>
          }
        </div>
      </div>

      @if (compareScores()) {
        <div class="flex flex-wrap items-center gap-6 px-5 sm:px-6 py-3 bg-canvas border-b border-hairline text-xs font-mono text-ink-muted">
          <span class="inline-flex items-center gap-2">
            <span class="inline-block w-2.5 h-2.5 rounded-full bg-pole-a"></span>
            {{ primaryLabel() }}
          </span>
          <span class="inline-flex items-center gap-2">
            <span class="inline-block w-2.5 h-2.5 rounded-full bg-pole-b"></span>
            {{ compareLabel() }}
          </span>
        </div>
      } @else if (referenceScores()) {
        <div class="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-3 bg-canvas border-b border-hairline text-xs font-mono text-ink-muted">
          <div class="flex flex-wrap items-center gap-6">
            <span class="inline-flex items-center gap-2">
              <span class="inline-block w-2.5 h-2.5 rounded-full bg-ink"></span>
              You
            </span>
            <span class="inline-flex items-center gap-2">
              <span
                class="inline-block w-2.5 h-2.5 rounded-full bg-paper border-2"
                [style.border-color]="referenceColor()"
              ></span>
              <span class="nha-tint-text font-semibold" [style.--c]="referenceColor()">{{ referenceLabel() }}</span>
            </span>
          </div>
          @if (expandedAxisId()) {
            <button
              type="button"
              class="text-xs font-display font-semibold text-ink hover:underline cursor-pointer"
              (click)="expandedAxisId.set(null)"
            >
              Collapse Axis
            </button>
          }
        </div>
      }

      <!-- Ledger Groups & Rows (all 20 axes always rendered) -->
      <div>
        @for (group of groups(); track group.key) {
          @if (group.chapter) {
            <div class="px-5 sm:px-6 py-2.5 border-y border-hairline first:border-t-0 flex items-center justify-between gap-3 nha-tint-card" [style.--c]="group.color">
              <div class="flex items-center gap-2.5 text-xs font-display font-bold tracking-[0.06em] uppercase nha-tint-text">
                <span
                  class="w-5 h-5 rounded-md flex items-center justify-center text-white shrink-0"
                  [style.background-color]="group.color"
                >
                  <mat-icon translate="no" class="notranslate text-[13px]! w-[13px]! h-[13px]! leading-[13px]!">{{ group.icon }}</mat-icon>
                </span>
                <span>{{ group.chapter }}</span>
              </div>
              <div class="text-xs font-mono tabular-nums text-ink-muted">
                {{ group.answeredCount }}/{{ group.rows.length }} axes
                @if (group.avgScore !== null) {
                  <span class="ml-2 text-ink font-semibold">Avg {{ group.avgScore }}</span>
                }
              </div>
            </div>
          }

          <div class="divide-y divide-hairline">
            @for (row of group.rows; track row.axis.id) {
              <div [attr.id]="'nha-axis-' + row.axis.id">
                <button
                  type="button"
                  class="w-full py-4 sm:py-5 px-5 sm:px-6 text-left hover:bg-canvas transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-[-2px]"
                  [attr.aria-expanded]="expandedAxisId() === row.axis.id"
                  (click)="toggleExpand(row.axis.id)"
                >
                  <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-center">
                    <!-- Axis Icon & Meta -->
                    <div class="lg:col-span-3 flex items-center gap-3 min-w-0">
                      <span
                        class="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
                        [style.background-color]="row.axisColor"
                      >
                        <mat-icon translate="no" class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]!">
                          {{ row.icon }}
                        </mat-icon>
                      </span>
                      <div class="min-w-0">
                        <div class="font-display text-[0.95rem] font-bold text-ink truncate">
                          {{ row.axis.name }}
                        </div>
                        <div class="text-xs text-ink-muted truncate">
                          <span class="font-semibold nha-tint-text" [style.--c]="row.chapterColor">{{ row.axis.chapter }}</span> ·
                          <span class="font-mono tabular-nums">
                            @if (row.sampleCount > 0) {
                              {{ row.sampleCount }} Q
                            } @else {
                              unanswered
                            }
                          </span>
                        </div>
                      </div>
                    </div>

                    <!-- Pole A | Rail | Pole B -->
                    <div class="lg:col-span-6 grid grid-cols-12 gap-2.5 items-center">
                      <div class="col-span-4 sm:col-span-3 text-right pr-1">
                        <span
                          class="text-xs sm:text-[13px] truncate block"
                          [style.--c]="row.poleAColor"
                          [class]="row.sampleCount > 0 && !row.balanced && row.score < 50 ? 'nha-tint-text font-bold' : 'text-ink-muted'"
                        >
                          {{ row.axis.poleA.term }}
                        </span>
                      </div>

                      <div class="col-span-4 sm:col-span-6 relative h-6 flex items-center">
                        <div class="w-full h-1.5 rounded-full bg-sand"></div>
                        <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-4 bg-ink/35 z-10"></div>

                        @if (row.sampleCount <= 0 && row.compareScore === null) {
                          <span
                            class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-dashed border-ink-faint bg-paper z-20"
                            aria-hidden="true"
                          ></span>
                        } @else if (row.compareScore !== null) {
                          <div
                            class="absolute top-1/2 -translate-y-1/2 h-1 rounded-full bg-ink/25"
                            [style.left.%]="minCompare(row.score, row.compareScore)"
                            [style.width.%]="absCompare(row.score, row.compareScore)"
                          ></div>
                          <span
                            class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-pole-b border-2 border-paper z-10"
                            [style.left.%]="row.compareScore"
                          ></span>
                          <span
                            class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-pole-a border-2 border-paper z-20"
                            [style.left.%]="row.score"
                          ></span>
                        } @else {
                          @if (!row.balanced) {
                            <div
                              class="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full"
                              [style.background-color]="row.dominantPoleColor"
                              [style.left.%]="row.barStartPct"
                              [style.width.%]="row.barWidthPct"
                            ></div>
                          }
                          @if (row.referenceScore !== null) {
                            <span
                              class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-paper border-2 z-10"
                              [style.border-color]="referenceColor()"
                              [style.left.%]="row.referenceScore"
                              [attr.title]="referenceLabel() + ': ' + row.referenceScore"
                            ></span>
                          }
                          <span
                            class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-paper z-20"
                            [style.background-color]="row.balanced ? 'var(--nha-ink)' : row.dominantPoleColor"
                            [style.left.%]="row.score"
                          ></span>
                        }
                      </div>

                      <div class="col-span-4 sm:col-span-3 text-left pl-1">
                        <span
                          class="text-xs sm:text-[13px] truncate block"
                          [style.--c]="row.poleBColor"
                          [class]="row.sampleCount > 0 && !row.balanced && row.score > 50 ? 'nha-tint-text font-bold' : 'text-ink-muted'"
                        >
                          {{ row.axis.poleB.term }}
                        </span>
                      </div>
                    </div>

                    <!-- Numeric Readout -->
                    <div class="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3">
                      @if (row.compareScore !== null) {
                        <div class="font-mono text-xs tabular-nums flex items-center gap-2">
                          <span class="text-pole-a font-bold">{{ row.score }}</span>
                          <span class="text-ink-faint">vs</span>
                          <span class="text-pole-b font-bold">{{ row.compareScore }}</span>
                          <span class="text-ink-muted">(Δ{{ row.divergence }})</span>
                        </div>
                      } @else if (row.sampleCount <= 0) {
                        <div class="text-right">
                          <div class="font-display text-sm font-semibold text-ink-faint">
                            Unanswered
                          </div>
                          <div class="text-xs text-ink-faint">
                            Excluded from match
                          </div>
                        </div>
                      } @else {
                        <div class="text-right">
                          <div
                            class="font-display text-sm font-bold tabular-nums"
                            [style.--c]="row.dominantPoleColor"
                            [class]="row.balanced ? 'text-ink' : 'nha-tint-text'"
                          >
                            {{ row.score }}<span class="text-ink-faint font-normal text-xs"> / 100</span>
                            @if (row.referenceGap !== null) {
                              <span class="text-ink-faint font-mono font-normal text-[11px] ml-1.5">Δ{{ row.referenceGap }}</span>
                            }
                          </div>
                          <div class="text-xs text-ink-muted">
                            @if (row.balanced) {
                              Balanced
                            } @else {
                              {{ row.intensity }} · {{ row.dominant }}
                            }
                          </div>
                        </div>
                      }
                      <mat-icon translate="no" class="notranslate text-ink-faint text-[18px]! w-[18px]! h-[18px]! leading-[18px]! shrink-0">
                        {{ expandedAxisId() === row.axis.id ? 'expand_less' : 'expand_more' }}
                      </mat-icon>
                    </div>
                  </div>
                </button>

                <!-- Expanded Detail Drawer -->
                @if (expandedAxisId() === row.axis.id) {
                  <div class="px-5 sm:px-6 pb-6 pt-4 bg-canvas border-t border-hairline">
                    <p class="text-xs text-ink-muted mb-4">
                      {{ row.axis.discipline }} · {{ row.axis.scopeNote }}
                      @if (row.referenceScore !== null && row.compareScore === null) {
                        <span class="font-mono text-ink ml-1">({{ referenceLabel() }}: {{ row.referenceScore }} / 100)</span>
                      }
                    </p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
                      <div
                        class="rounded-xl p-4 nha-tint-card nha-tint-border"
                        [style.--c]="row.poleAColor"
                      >
                        <div class="flex items-center justify-between gap-2 mb-1">
                          <span class="text-xs font-mono font-semibold nha-tint-text">Left pole · 0</span>
                          <span class="w-2.5 h-2.5 rounded-full shrink-0" [style.background-color]="row.poleAColor" aria-hidden="true"></span>
                        </div>
                        <div class="font-display text-sm font-bold text-ink">{{ row.axis.poleA.term }}</div>
                        <p class="text-xs sm:text-sm text-ink-2 leading-relaxed mt-1">{{ row.axis.poleA.summary }}</p>
                      </div>
                      <div
                        class="rounded-xl p-4 nha-tint-card nha-tint-border"
                        [style.--c]="row.poleBColor"
                      >
                        <div class="flex items-center justify-between gap-2 mb-1">
                          <span class="text-xs font-mono font-semibold nha-tint-text">Right pole · 100</span>
                          <span class="w-2.5 h-2.5 rounded-full shrink-0" [style.background-color]="row.poleBColor" aria-hidden="true"></span>
                        </div>
                        <div class="font-display text-sm font-bold text-ink">{{ row.axis.poleB.term }}</div>
                        <p class="text-xs sm:text-sm text-ink-2 leading-relaxed mt-1">{{ row.axis.poleB.summary }}</p>
                      </div>
                    </div>

                    @if (row.answeredEntries.length > 0) {
                      <div>
                        <div class="text-xs font-display font-semibold tracking-[0.08em] uppercase text-ink-muted mb-3">
                          Your Answers ({{ row.answeredEntries.length }})
                        </div>
                        <div class="space-y-2.5">
                          @for (entry of row.answeredEntries; track entry.questionId) {
                            <div class="rounded-xl border border-hairline bg-paper p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                              <div class="max-w-2xl">
                                <div class="text-sm font-semibold text-ink">{{ entry.prompt }}</div>
                                <p class="text-sm text-ink-muted mt-0.5 leading-relaxed">{{ entry.answerLabel }}</p>
                                <div class="text-xs text-ink-faint mt-1">{{ entry.note }}</div>
                              </div>
                              <span
                                class="font-mono text-xs font-semibold tabular-nums shrink-0"
                                [style.--c]="entry.value < 0 ? row.poleAColor : entry.value > 0 ? row.poleBColor : null"
                                [class]="entry.value === 0 ? 'text-ink-muted' : 'nha-tint-text'"
                              >
                                {{ entry.value > 0 ? '+' + entry.value : entry.value }}
                              </span>
                            </div>
                          }
                        </div>
                      </div>
                    } @else {
                      <p class="text-xs text-ink-muted">
                        Individual answer details are unavailable for skipped axes or legacy score-only share links.
                      </p>
                    }
                  </div>
                }
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class BipolarLedger {
  readonly scores = input.required<Readonly<Record<AxisId, AxisScore>>>();
  readonly answers = input<Readonly<Record<string, string>>>({});
  readonly compareScores = input<Readonly<Record<AxisId, AxisScore>> | null>(null);
  readonly referenceScores = input<Readonly<Record<AxisId, number>> | null>(null);
  readonly referenceLabel = input<string>('Top Match');
  readonly referenceColor = input<string>('#245a73');
  readonly primaryLabel = input<string>('Run A');
  readonly compareLabel = input<string>('Run B');
  readonly focusAxisId = input<AxisId | null>(null);
  readonly focusNonce = input<number>(0);

  readonly sortBy = signal<SortKey>('chapter');
  readonly expandedAxisId = signal<AxisId | null>(null);

  constructor() {
    effect(() => {
      const axisId = this.focusAxisId();
      const nonce = this.focusNonce();
      if (!axisId || nonce <= 0) return;
      this.expandedAxisId.set(axisId);
      if (typeof document !== 'undefined') {
        setTimeout(() => {
          const el = document.getElementById(`nha-axis-${axisId}`);
          el?.scrollIntoView({behavior: 'smooth', block: 'center'});
        }, 120);
      }
    });
  }

  readonly rows = computed<readonly LedgerRow[]>(() => {
    const scoreMap = this.scores();
    const compareMap = this.compareScores();
    const refMap = this.referenceScores();
    const answerMap = this.answers();

    const base: LedgerRow[] = AXES.map((axis) => {
      const s = scoreMap[axis.id];
      const score = s.score;
      const balanced = isBalancedScore(score);
      const compareScore = compareMap ? compareMap[axis.id].score : null;
      const referenceScore = refMap && !compareMap ? refMap[axis.id] : null;
      const referenceGap = referenceScore !== null && s.sampleCount > 0 ? Math.abs(score - referenceScore) : null;
      const divergence = compareScore !== null ? Math.abs(score - compareScore) : referenceGap ?? 0;
      const barStartPct = Math.min(50, score);
      const barWidthPct = Math.max(balanced ? 0 : 1.5, Math.abs(score - 50));
      const axisColor = getAxisColor(axis.id);
      const poleAColor = getPoleColor(axis.id, 'a');
      const poleBColor = getPoleColor(axis.id, 'b');
      const dominantPoleColor = score < 50 ? poleAColor : poleBColor;

      const answeredEntries = Object.entries(answerMap)
        .map(([qId, optId]) => {
          const q = QUESTION_MAP[qId];
          if (!q || q.axisId !== axis.id) return null;
          const opt = q.options.find((o) => o.id === optId);
          if (!opt) return null;
          return {
            questionId: q.id,
            prompt: q.prompt,
            answerLabel: opt.label,
            note: opt.note,
            value: opt.axisValue,
          };
        })
        .filter((e): e is NonNullable<typeof e> => e !== null);

      return {
        axis,
        icon: AXIS_ICON_MAP[axis.id],
        axisColor,
        poleAColor,
        poleBColor,
        dominantPoleColor,
        chapterColor: getGroupColor(axis.chapter),
        score,
        balanced,
        sampleCount: s.sampleCount,
        compareScore,
        referenceScore,
        referenceGap,
        divergence,
        dominant: getDominantPoleLabel(axis.id, score),
        intensity: getIntensityLabel(score),
        barStartPct,
        barWidthPct,
        answeredEntries,
      };
    });

    const mode = this.sortBy();
    if (mode === 'displacement') {
      return [...base].sort((a, b) => {
        const aAnswered = a.sampleCount > 0 ? 1 : 0;
        const bAnswered = b.sampleCount > 0 ? 1 : 0;
        if (aAnswered !== bAnswered) return bAnswered - aAnswered;
        return Math.abs(b.score - 50) - Math.abs(a.score - 50);
      });
    }
    if (mode === 'divergence' && (compareMap || refMap)) {
      return [...base].sort((a, b) => b.divergence - a.divergence);
    }
    return base;
  });

  readonly groups = computed<readonly LedgerGroup[]>(() => {
    const list = this.rows();
    if (this.sortBy() !== 'chapter') {
      return [
        {
          key: 'flat',
          chapter: null,
          color: null,
          icon: null,
          avgScore: null,
          answeredCount: list.filter((r) => r.sampleCount > 0).length,
          rows: list,
        },
      ];
    }

    return AXIS_CHAPTERS.map((chapter) => {
      const chRows = list.filter((r) => r.axis.chapter === chapter);
      const answered = chRows.filter((r) => r.sampleCount > 0);
      const avgScore =
        answered.length > 0
          ? Math.round(answered.reduce((acc, r) => acc + r.score, 0) / answered.length)
          : null;
      return {
        key: chapter,
        chapter,
        color: getGroupColor(chapter),
        icon: getGroupIcon(chapter),
        avgScore,
        answeredCount: answered.length,
        rows: chRows,
      };
    });
  });

  toggleExpand(axisId: AxisId): void {
    this.expandedAxisId.update((curr) => (curr === axisId ? null : axisId));
  }

  minCompare(a: number, b: number): number {
    return Math.min(a, b);
  }

  absCompare(a: number, b: number): number {
    return Math.abs(a - b);
  }
}

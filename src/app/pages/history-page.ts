import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BipolarLedger} from '../components/bipolar-ledger';
import {EmblemIcon} from '../components/emblem-icon';
import {DeckSlide, HorizontalDeck} from '../components/horizontal-deck';
import {getIdeologyEmblem} from '../data/emblems';
import {CATEGORY_COLORS, DEFAULT_FALLBACK_INK, getIdeologyColor, inkOn} from '../data/palette';
import {QuizStore} from '../services/quiz-store';
import {matchIdeologies} from '../services/scoring';
import {formatDateTime} from '../utils/format';

@Component({
  selector: 'app-history-page',
  imports: [RouterLink, MatIconModule, HorizontalDeck, DeckSlide, BipolarLedger, EmblemIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Minimal B&W Header Band -->
    <section class="bg-hero text-hero-ink border-b border-hairline">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 class="font-display text-3xl sm:text-4xl font-bold text-hero-ink leading-tight">
            History
          </h1>
          <p class="mt-2 text-sm sm:text-base text-hero-muted leading-relaxed max-w-2xl">
            Open any saved result, delete old runs, or select two runs to compare side by side.
          </p>
        </div>

        @if (store.history().length > 0) {
          <button
            type="button"
            class="nha-btn nha-btn-sm nha-btn-secondary"
            (click)="confirmClear.set(true)"
          >
            <mat-icon translate="no" class="notranslate text-[16px]! w-4! h-4! leading-4!">delete_sweep</mat-icon>
            <span>Delete All Runs</span>
          </button>
        }
      </div>
    </section>

    @if (runs().length === 0) {
      <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 sm:py-14">
        <section class="nha-card rounded-2xl py-16 px-6 text-center">
          <div class="w-12 h-12 rounded-xl bg-sand text-ink mx-auto flex items-center justify-center mb-4">
            <mat-icon translate="no" class="notranslate text-[24px]! w-6! h-6! leading-6!">history</mat-icon>
          </div>
          <h2 class="font-display text-2xl font-bold text-ink">Your history is empty</h2>
          <p class="mt-2 text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
            Finish any custom 1–120 question test and your saved results will appear here.
          </p>
          <a
            routerLink="/"
            class="mt-7 nha-btn nha-btn-primary-neutral px-6 h-11"
          >
            <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">edit_note</mat-icon>
            <span>Start Your First Test</span>
          </a>
        </section>
      </div>
    } @else {
      <app-horizontal-deck
        [(activeIndex)]="activeSlide"
        [showTabs]="true"
        ariaLabel="History slides"
      >
        <!-- Slide 1: Saved Runs -->
        <ng-template appDeckSlide="Runs" [badge]="runs().length" [accentColor]="catColors.ideologies">
          <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
            @if (confirmClear()) {
              <div class="nha-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                <p class="text-sm text-ink min-w-0 flex-1 basis-56">
                  Delete all <strong>{{ store.history().length }}</strong> saved runs from this browser?
                </p>
                <div class="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    class="nha-btn nha-btn-sm bg-danger text-paper hover:opacity-90"
                    (click)="clearAll()"
                  >
                    Confirm Delete All
                  </button>
                  <button
                    type="button"
                    class="nha-btn nha-btn-sm nha-btn-secondary"
                    (click)="confirmClear.set(false)"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            }

            <div class="space-y-3">
              @for (run of runs(); track run.id) {
                <article class="nha-card rounded-2xl overflow-hidden flex items-stretch">
                  <div class="w-1 shrink-0" [style.background-color]="run.accent" aria-hidden="true"></div>
                  <div class="flex-1 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 min-w-0">
                    <div class="flex items-center gap-3.5 min-w-0">
                      @if (run.emblem; as emb) {
                        <div class="w-11 h-11 rounded-full flex items-center justify-center shrink-0">
                          <app-emblem-icon
                            [emblem]="emb"
                            [size]="44"
                            [titleText]="emb.title + ' (' + emb.origin + ')'"
                          />
                        </div>
                      } @else {
                        <span
                          class="w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-xs tabular-nums shrink-0"
                          [style.background-color]="run.accent"
                          [style.color]="run.ink"
                        >
                          {{ run.similarity }}%
                        </span>
                      }
                      <div class="min-w-0">
                        <div class="flex flex-wrap items-baseline gap-2 min-w-0">
                          <span class="font-display text-base sm:text-lg font-bold text-ink truncate">
                            {{ run.topIdeologyName }}
                          </span>
                          @if (run.emblem) {
                            <span class="font-display text-xs font-bold tabular-nums nha-tint-text" [style.--c]="run.accent">
                              {{ run.similarity }}%
                            </span>
                          }
                        </div>
                        <div class="text-xs text-ink-muted tabular-nums mt-0.5">
                          {{ run.mode }} Q · {{ run.answeredCount }}/{{ run.totalQuestions }} answered · avg. lean {{ run.meanDisplacement.toFixed(1) }} · {{ run.dateLabel }}
                        </div>
                      </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                      @if (runs().length >= 2) {
                        <button
                          type="button"
                          class="nha-btn nha-btn-sm"
                          [class]="primaryId() === run.id
                            ? 'bg-pole-a text-paper'
                            : 'nha-btn-secondary'"
                          (click)="setPrimary(run.id)"
                        >
                          Set Run A
                        </button>
                        <button
                          type="button"
                          class="nha-btn nha-btn-sm"
                          [class]="compareId() === run.id
                            ? 'bg-pole-b text-paper'
                            : 'nha-btn-secondary'"
                          (click)="setCompare(run.id)"
                        >
                          Set Run B
                        </button>
                      }

                      <button
                        type="button"
                        class="nha-btn nha-btn-sm nha-btn-secondary"
                        (click)="openRun(run.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">open_in_new</mat-icon>
                        <span>View Results</span>
                      </button>

                      <button
                        type="button"
                        class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sand text-ink-faint hover:text-danger hover:bg-danger-soft transition-colors cursor-pointer"
                        [attr.aria-label]="'Delete ' + run.mode + '-question run from ' + run.dateLabel"
                        (click)="deleteRun(run.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">delete_outline</mat-icon>
                      </button>
                    </div>
                  </div>
                </article>
              }
            </div>

            @if (runs().length >= 2) {
              <div class="pt-2 flex justify-end">
                <button
                  type="button"
                  class="nha-btn nha-btn-primary-neutral"
                  (click)="activeSlide.set(1)"
                >
                  <span>Compare Run A &amp; Run B</span>
                  <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_forward</mat-icon>
                </button>
              </div>
            } @else {
              <p class="text-xs text-ink-muted">
                Complete one more test to unlock side-by-side comparison.
              </p>
            }
          </div>
        </ng-template>

        <!-- Slide 2: Compare Two Runs -->
        @if (comparePair(); as pair) {
          <ng-template appDeckSlide="Compare" [accentColor]="catColors.axes">
            <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
              <div>
                <h2 class="font-display text-2xl font-bold text-ink">Compare Two Runs</h2>
                <p class="text-sm text-ink-muted mt-1">
                  Return to the Runs slide anytime to change which runs are assigned to Run A and Run B.
                </p>
              </div>
              <app-bipolar-ledger
                [scores]="pair.primary.scores"
                [compareScores]="pair.secondary.scores"
                [primaryLabel]="'Run A · ' + pair.primary.mode + ' Q'"
                [compareLabel]="'Run B · ' + pair.secondary.mode + ' Q'"
              />
            </div>
          </ng-template>
        }
      </app-horizontal-deck>
    }
  `,
})
export class HistoryPage {
  readonly store = inject(QuizStore);
  private readonly router = inject(Router);

  readonly catColors = CATEGORY_COLORS;
  readonly activeSlide = signal(0);
  readonly confirmClear = signal(false);
  readonly primaryId = signal<string | null>(null);
  readonly compareId = signal<string | null>(null);

  readonly runs = computed(() =>
    this.store.history().map((snapshot) => {
      const top = matchIdeologies(snapshot)[0];
      return {
        ...snapshot,
        topIdeologyName: top ? top.ideology.name : 'No Match Yet',
        emblem: top ? getIdeologyEmblem(top.ideology.id) : null,
        similarity: top ? top.similarity : 0,
        accent: top ? getIdeologyColor(top.ideology.id) : DEFAULT_FALLBACK_INK,
        ink: inkOn(top ? getIdeologyColor(top.ideology.id) : DEFAULT_FALLBACK_INK),
        dateLabel: formatDateTime(snapshot.completedAt),
      };
    }),
  );

  readonly comparePair = computed(() => {
    const list = this.store.history();
    if (list.length < 2) return null;
    const primary = list.find((r) => r.id === this.primaryId()) ?? list[0];
    const secondary =
      list.find((r) => r.id === this.compareId() && r.id !== primary.id) ??
      list.find((r) => r.id !== primary.id) ??
      null;
    if (!secondary) return null;
    return {primary, secondary};
  });

  setPrimary(id: string): void {
    this.primaryId.set(id);
    if (this.compareId() === id) {
      this.compareId.set(null);
    }
  }

  setCompare(id: string): void {
    this.compareId.set(id);
    if (this.primaryId() === id) {
      this.primaryId.set(null);
    }
  }

  openRun(id: string): void {
    const selected = this.store.selectRunAsCurrent(id);
    if (selected) {
      void this.router.navigate(['/results']);
    }
  }

  deleteRun(id: string): void {
    this.store.deleteRun(id);
    if (this.primaryId() === id) this.primaryId.set(null);
    if (this.compareId() === id) this.compareId.set(null);
    if (this.store.history().length < 2) {
      this.activeSlide.set(0);
    }
  }

  clearAll(): void {
    this.store.clearAllHistory();
    this.confirmClear.set(false);
    this.primaryId.set(null);
    this.compareId.set(null);
    this.activeSlide.set(0);
  }
}

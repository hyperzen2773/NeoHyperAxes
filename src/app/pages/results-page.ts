import {isPlatformBrowser, NgTemplateOutlet} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BipolarLedger} from '../components/bipolar-ledger';
import {DistributionStrip} from '../components/distribution-strip';
import {DeckSlide, HorizontalDeck} from '../components/horizontal-deck';
import {AXES, AXIS_CHAPTERS, AXIS_MAP, AXIS_ORDER} from '../data/axes';
import {
  CATEGORY_COLORS,
  getAxisColor,
  getGroupColor,
  getGroupIcon,
  getIdeologyColor,
  getPoleColor,
  getValueColor,
} from '../data/palette';
import {AxisChapter, AxisId, IdeologyDef} from '../data/models';
import {QUESTION_MAP} from '../data/questions';
import {QuizStore} from '../services/quiz-store';
import {downloadProfileCardPng} from '../services/profile-card-export';
import {
  compareIdeologyWithAnswers,
  computeSummaryMetrics,
  evaluateDerivedValues,
  findClosestByGroup,
  findContradictions,
  getIntensityLabel,
  isBalancedScore,
  matchIdeologies,
} from '../services/scoring';
import {Theme} from '../services/theme';
import {buildShareUrl} from '../services/share-codec';

type ViewMode = 'slides' | 'full';

@Component({
  selector: 'app-results-page',
  imports: [
    NgTemplateOutlet,
    ReactiveFormsModule,
    RouterLink,
    MatIconModule,
    HorizontalDeck,
    DeckSlide,
    DistributionStrip,
    BipolarLedger,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (snapshot(); as res) {
      <!-- Persistent Compact Hero Header -->
      <section class="bg-hero text-hero-ink border-b border-hairline">
        <div class="h-1 w-full" [style.background-color]="topAccent()" aria-hidden="true"></div>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-11">
          <div class="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-ink-faint mb-4">
            <span>
              {{ editionTitle() }} · {{ res.answeredCount }} / {{ res.totalQuestions }} answered
              @if (isSharedLink()) {
                <span> · Shared link</span>
              }
            </span>
            <span class="tabular-nums">{{ formattedDate() }}</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div class="lg:col-span-7 min-w-0">
              <div class="text-xs font-display font-semibold tracking-[0.08em] uppercase nha-tint-text mb-1.5" [style.--c]="topAccent()">
                Closest Ideology Match
              </div>
              @if (topIdeology(); as top) {
                <h1 class="font-display text-3xl sm:text-5xl font-bold text-hero-ink leading-[1.06]">
                  {{ top.ideology.name }}
                </h1>
                <p class="mt-2.5 text-sm sm:text-base text-hero-muted leading-relaxed max-w-2xl">
                  <span
                    class="inline-block w-2 h-2 rounded-full mr-2 align-middle"
                    [style.background-color]="topAccent()"
                    aria-hidden="true"
                  ></span>
                  <strong class="font-semibold text-hero-ink">{{ top.ideology.family }}</strong>
                  <span class="text-ink-faint mx-1.5">·</span>
                  <span>{{ top.ideology.summary }}</span>
                </p>
                <div class="mt-5 flex flex-wrap items-center gap-6 sm:gap-8 tabular-nums">
                  <div>
                    <div class="font-display text-3xl font-bold nha-tint-text" [style.--c]="topAccent()">{{ top.similarity }}%</div>
                    <div class="text-xs text-hero-muted">Answer Match</div>
                  </div>
                  <div>
                    <div class="font-display text-3xl font-bold text-cat-axes">{{ top.exactMatches }}/{{ top.evaluatedQuestions }}</div>
                    <div class="text-xs text-hero-muted">Exact Qs</div>
                  </div>
                  <div>
                    <div class="font-display text-3xl font-bold text-cat-values">{{ derivedValues().length }}</div>
                    <div class="text-xs text-hero-muted">Values</div>
                  </div>
                </div>
              } @else {
                <h1 class="font-display text-3xl sm:text-5xl font-bold text-hero-ink leading-[1.06]">
                  No Match Yet
                </h1>
                <p class="mt-2.5 text-sm sm:text-base text-hero-muted leading-relaxed max-w-2xl">
                  {{ res.isSharedSnapshot
                    ? 'This legacy share link stores only 20-axis scores. Answer-based Ideology matching and Values require a current link.'
                    : 'Answer quiz questions to match against all 360 Ideologies and 120 Values.' }}
                </p>
              }
            </div>

            <div class="lg:col-span-5 flex flex-wrap lg:justify-end gap-2 no-print">
              <div class="inline-flex items-center gap-1 bg-sand border border-hairline p-1 rounded-xl" role="group" aria-label="Results view mode">
                <button
                  type="button"
                  class="px-3 h-8 text-xs font-display font-semibold rounded-lg transition-colors cursor-pointer"
                  [class]="viewMode() === 'slides' ? 'bg-paper text-ink border border-hairline' : 'text-ink-muted hover:text-ink border border-transparent'"
                  (click)="viewMode.set('slides')"
                >
                  Slides
                </button>
                <button
                  type="button"
                  class="px-3 h-8 text-xs font-display font-semibold rounded-lg transition-colors cursor-pointer"
                  [class]="viewMode() === 'full' ? 'bg-paper text-ink border border-hairline' : 'text-ink-muted hover:text-ink border border-transparent'"
                  (click)="viewMode.set('full')"
                >
                  Full Page
                </button>
              </div>

              <button
                type="button"
                class="inline-flex items-center gap-2 min-h-10 px-4 py-2 rounded-xl bg-brand text-brand-ink text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-60"
                [disabled]="exporting()"
                (click)="exportCard()"
              >
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! shrink-0">download</mat-icon>
                <span>{{ exporting() ? 'Creating 2 PNGs...' : 'Download 2 PNGs (9:16 + 16:9)' }}</span>
              </button>

              <button
                type="button"
                class="inline-flex items-center gap-2 min-h-10 px-4 py-2 rounded-xl border border-hairline bg-paper text-ink text-sm font-semibold hover:bg-sand transition-colors cursor-pointer"
                (click)="copyShareLink()"
              >
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! shrink-0">
                  {{ copiedLink() ? 'check' : 'link' }}
                </mat-icon>
                <span>{{ copiedLink() ? 'Share Link Copied' : 'Copy Share Link' }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Reusable section templates (single source of truth for both Slides and Full Page modes) -->
      <ng-template #matchSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-6">
          @if (ideologies().length > 0) {
            <!-- Closest by Group (5 Groups, strictly answer-matched per Group's questions) -->
            @if (groupMatches().length > 0) {
              <section class="nha-card rounded-2xl p-5 sm:p-6">
                <div class="mb-4">
                  <h2 class="font-display text-base sm:text-lg font-bold text-ink">
                    Closest Ideology by Group
                  </h2>
                  <p class="text-xs text-ink-muted mt-0.5">
                    Closest distinct Ideology evaluated strictly on the answered questions within each Group (excluding #1 overall).
                  </p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  @for (item of groupMatches(); track item.chapter) {
                    <button
                      type="button"
                      class="rounded-xl bg-canvas border border-hairline p-4 text-left flex flex-col justify-between hover:bg-sand transition-colors cursor-pointer"
                      [style.--c]="ideologyColor(item.match.ideology.id)"
                      (click)="inspectIdeologyFromGroup(item.match.ideology)"
                    >
                      <div>
                        <div class="text-xs font-mono uppercase tracking-[0.06em] nha-tint-text font-semibold" [style.--c]="chapterColor(item.chapter)">
                          {{ item.chapter }}
                        </div>
                        <div class="font-display text-sm font-bold text-ink mt-1.5 flex items-center gap-2">
                          <span
                            class="w-2 h-2 rounded-full shrink-0"
                            [style.background-color]="ideologyColor(item.match.ideology.id)"
                            aria-hidden="true"
                          ></span>
                          <span class="truncate">{{ item.match.ideology.name }}</span>
                        </div>
                        <div class="text-xs text-ink-muted mt-0.5 truncate">{{ item.match.ideology.family }}</div>
                      </div>
                      <div class="mt-3 pt-2.5 border-t border-hairline flex items-baseline justify-between tabular-nums">
                        <span class="font-display text-lg font-bold nha-tint-text">{{ item.match.similarity }}%</span>
                        <span class="text-[11px] font-mono text-ink-faint">{{ item.match.exactMatches }}/{{ item.match.evaluatedQuestions }} Q</span>
                      </div>
                    </button>
                  }
                </div>
              </section>
            }

            <!-- All 360 Ideologies Ranked Table with Answer Proof Inspection -->
            <section id="nha-ideology-ranking" class="nha-card rounded-2xl overflow-hidden">
              <div class="p-5 sm:p-6 border-b border-hairline space-y-4">
                <div class="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h2 class="font-display text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
                      <span class="w-2.5 h-2.5 rounded-full bg-cat-profiles shrink-0" aria-hidden="true"></span>
                      <span>All {{ ideologies().length }} Ideology Matches</span>
                    </h2>
                    <p class="text-sm text-ink-muted mt-1">
                      Ranked directly by how closely your individual quiz answers match each Ideology's criteria questions. Tap any row to compare question by question.
                    </p>
                  </div>
                  <span class="text-xs font-mono text-ink-faint tabular-nums">
                    Showing {{ visibleIdeologies().length }} of {{ filteredIdeologies().length }}
                  </span>
                </div>

                <!-- Search + Group filter -->
                <div class="flex flex-wrap items-center gap-2.5 no-print">
                  <div class="relative flex-1 min-w-[200px]">
                    <mat-icon
                      translate="no"
                      class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    >search</mat-icon>
                    <input
                      type="search"
                      [formControl]="ideologySearch"
                      placeholder="Filter 360 Ideologies by name or family..."
                      aria-label="Filter Ideology matches"
                      class="w-full h-9 pl-9 pr-3 rounded-xl border border-hairline bg-canvas text-sm text-ink placeholder:text-ink-faint focus:bg-paper"
                    />
                  </div>

                  <div class="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      class="h-8 px-2.5 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
                      [class]="ideologyChapter() === 'All'
                        ? 'bg-cat-profiles text-white border-cat-profiles'
                        : 'bg-paper text-cat-profiles border-cat-profiles/35 hover:bg-cat-profiles-soft'"
                      (click)="setIdeologyChapter('All')"
                    >
                      All ({{ ideologies().length }})
                    </button>
                    @for (ch of chapters; track ch) {
                      <button
                        type="button"
                        class="h-8 px-2.5 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
                        [style.background-color]="ideologyChapter() === ch ? chapterColor(ch) : null"
                        [style.border-color]="ideologyChapter() === ch ? chapterColor(ch) : null"
                        [class]="ideologyChapter() === ch
                          ? 'text-white'
                          : 'bg-paper text-ink-muted border-hairline hover:text-ink hover:bg-sand'"
                        (click)="setIdeologyChapter(ch)"
                      >
                        {{ ch }}
                      </button>
                    }
                  </div>
                </div>
              </div>

              @if (visibleIdeologies().length === 0) {
                <div class="p-8 text-center text-sm text-ink-muted">
                  No Ideologies match your filter.
                </div>
              } @else {
                <div class="divide-y divide-hairline">
                  @for (entry of visibleIdeologies(); track entry.match.ideology.id) {
                    <div [attr.id]="'nha-ideology-' + entry.match.ideology.id">
                      <button
                        type="button"
                        class="w-full px-5 sm:px-6 py-4 text-left grid grid-cols-12 gap-3 items-center transition-colors hover:bg-canvas cursor-pointer"
                        [style.--c]="ideologyColor(entry.match.ideology.id)"
                        [class]="expandedIdeologyId() === entry.match.ideology.id ? 'nha-tint-card' : ''"
                        (click)="toggleIdeologyInspect(entry.match.ideology.id)"
                      >
                        <div class="col-span-2 sm:col-span-1 font-mono text-xs tabular-nums text-ink-faint">
                          #{{ entry.rank }}
                        </div>
                        <div class="col-span-6 sm:col-span-5 min-w-0 flex items-center gap-2.5">
                          <span
                            class="w-2.5 h-2.5 rounded-full shrink-0"
                            [style.background-color]="ideologyColor(entry.match.ideology.id)"
                            aria-hidden="true"
                          ></span>
                          <div class="min-w-0">
                            <div class="font-display text-sm font-bold text-ink truncate">
                              {{ entry.match.ideology.name }}
                            </div>
                            <div class="text-xs text-ink-muted truncate">
                              {{ entry.match.ideology.chapter }} · {{ entry.match.ideology.family }}
                            </div>
                          </div>
                        </div>
                        <div class="hidden sm:block sm:col-span-3">
                          <div class="h-1.5 rounded-full bg-sand overflow-hidden">
                            <div
                              class="h-full rounded-full"
                              [style.width.%]="entry.match.similarity"
                              [style.background-color]="ideologyColor(entry.match.ideology.id)"
                            ></div>
                          </div>
                        </div>
                        <div class="col-span-4 sm:col-span-3 text-right font-mono tabular-nums flex items-baseline justify-end gap-2">
                          <span class="hidden sm:inline text-xs text-ink-faint">{{ entry.match.exactMatches }}/{{ entry.match.evaluatedQuestions }} exact</span>
                          <span class="text-sm font-bold nha-tint-text w-11">{{ entry.match.similarity }}%</span>
                        </div>
                      </button>

                      @if (expandedIdeologyId() === entry.match.ideology.id) {
                        <div class="px-5 sm:px-6 pb-5 pt-4 bg-canvas border-t border-hairline space-y-3">
                          <p class="text-xs sm:text-sm text-ink-muted leading-relaxed">
                            {{ entry.match.ideology.summary }}
                          </p>
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            @for (crit of inspectIdeology(entry.match.ideology); track crit.questionId) {
                              <div class="rounded-xl border border-hairline bg-paper p-3 text-xs space-y-1.5">
                                <div class="flex items-center justify-between gap-2">
                                  <span class="font-mono text-[11px] nha-tint-text font-semibold" [style.--c]="axisColor(crit.axisId)">
                                    {{ axisName(crit.axisId) }} · {{ crit.questionId }}
                                  </span>
                                  <span
                                    class="px-2 py-0.5 rounded-md font-display font-semibold text-[11px]"
                                    [class]="crit.status === 'exact'
                                      ? 'bg-cat-values-soft text-cat-values'
                                      : crit.status === 'close'
                                        ? 'bg-cat-profiles-soft text-cat-profiles'
                                        : crit.status === 'different'
                                          ? 'bg-cat-pole-soft text-cat-pole'
                                          : 'bg-sand text-ink-faint'"
                                  >
                                    {{ crit.status === 'exact' ? 'Exact Match' : crit.status === 'close' ? 'Close Match' : crit.status === 'different' ? 'Different' : 'Not in Mode' }}
                                  </span>
                                </div>
                                <div class="font-semibold text-ink">{{ crit.prompt }}</div>
                                @if (crit.userAnswerLabel) {
                                  <div class="text-ink-muted">
                                    <span class="font-semibold text-ink">You:</span> {{ crit.userAnswerLabel }}
                                  </div>
                                }
                                <div class="text-ink-muted">
                                  <span class="font-semibold text-ink">Ideology:</span> {{ crit.expectedLabels.join(' OR ') }}
                                </div>
                              </div>
                            }
                          </div>
                        </div>
                      }
                    </div>
                  }
                </div>

                @if (visibleIdeologies().length < filteredIdeologies().length) {
                  <div class="p-4 border-t border-hairline flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      class="h-9 px-4 rounded-xl border border-hairline bg-paper text-xs font-display font-semibold text-ink hover:bg-sand transition-colors cursor-pointer"
                      (click)="showMoreIdeologies()"
                    >
                      Show 25 More ({{ filteredIdeologies().length - visibleIdeologies().length }} remaining)
                    </button>
                    <button
                      type="button"
                      class="h-9 px-3 text-xs font-display font-semibold text-ink-muted hover:text-ink transition-colors cursor-pointer"
                      (click)="ideologyLimit.set(filteredIdeologies().length)"
                    >
                      Show All ({{ filteredIdeologies().length }})
                    </button>
                  </div>
                }
              }
            </section>
          } @else {
            <div class="nha-card rounded-2xl p-8 text-center">
              <p class="text-sm text-ink-muted">
                {{ res.isSharedSnapshot
                  ? 'Legacy score-only share links cannot compute answer-based Ideology matches.'
                  : 'No answered questions were found to rank Ideologies.' }}
              </p>
            </div>
          }
        </div>
      </ng-template>

      <ng-template #overviewSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-6">
          <div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink">
              20-Axis Overview
            </h2>
            <p class="text-sm text-ink-muted mt-1">
              Summary across all answered axes grouped by domain. Click any axis row below to jump directly to it on Axes {{ answeredAxesCount() }}.
            </p>
          </div>

          <app-distribution-strip
            [scores]="res.scores"
            [meanDisplacement]="summaryMetrics().meanDisplacement"
            [strongCount]="summaryMetrics().strongAxisCount"
          />

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            @for (group of axesOverviewByGroup(); track group.chapter) {
              <section class="nha-card rounded-2xl overflow-hidden">
                <div class="h-1.5 w-full" [style.background-color]="chapterColor(group.chapter)" aria-hidden="true"></div>
                <div class="p-4 sm:p-5 space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-2 font-display text-sm font-bold nha-tint-text" [style.--c]="chapterColor(group.chapter)">
                      <mat-icon translate="no" class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]!">
                        {{ chapterIcon(group.chapter) }}
                      </mat-icon>
                      <span>{{ group.chapter }}</span>
                    </span>
                    <span class="text-xs font-mono text-ink-faint">{{ group.axes.length }} axes</span>
                  </div>

                  <div class="divide-y divide-hairline">
                    @for (item of group.axes; track item.axis.id) {
                      <button
                        type="button"
                        class="w-full py-2.5 text-left flex items-center justify-between gap-2 hover:bg-canvas rounded-lg px-1.5 -mx-1.5 transition-colors cursor-pointer"
                        (click)="focusAxis(item.axis.id)"
                      >
                        <div class="min-w-0">
                          <div class="font-display text-sm font-semibold text-ink truncate flex items-center gap-1.5">
                            <span class="w-1.5 h-1.5 rounded-full shrink-0" [style.background-color]="axisColor(item.axis.id)" aria-hidden="true"></span>
                            <span class="truncate">{{ item.axis.name }}</span>
                          </div>
                          <div class="text-xs text-ink-muted truncate">
                            {{ item.answered ? item.statusLabel : 'Unanswered' }}
                          </div>
                        </div>
                        <span
                          class="font-mono text-xs font-bold tabular-nums shrink-0"
                          [style.--c]="item.poleColor"
                          [class]="!item.answered ? 'text-ink-faint' : item.balanced ? 'text-ink' : 'nha-tint-text'"
                        >
                          {{ item.answered ? item.score : '—' }}
                        </span>
                      </button>
                    }
                  </div>
                </div>
              </section>
            }
          </div>
        </div>
      </ng-template>

      <ng-template #axesSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <app-bipolar-ledger
            [scores]="res.scores"
            [answers]="res.answers"
            [focusAxisId]="focusedAxisId()"
            [focusNonce]="focusNonce()"
          />
        </div>
      </ng-template>

      <ng-template #valuesSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <div class="mb-6">
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink flex items-center gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-cat-values shrink-0" aria-hidden="true"></span>
              <span>Your Values ({{ derivedValues().length }})</span>
            </h2>
            <p class="text-sm text-ink-muted mt-1">
              Core stances out of 120 Values reflected directly in your answers.
            </p>
          </div>

          @if (res.isSharedSnapshot) {
            <div class="nha-card rounded-2xl p-8 text-center">
              <p class="text-sm text-ink-muted max-w-md mx-auto">
                This older share link only stores your 20 axis scores. Generate a new Share Link from a full run to include every exact answer, Ideology match, and Value.
              </p>
            </div>
          } @else if (derivedValues().length === 0) {
            <div class="nha-card rounded-2xl p-8 text-center">
              <p class="text-sm text-ink-muted">
                No defining Value answers matched on this run. Use Axes {{ answeredAxesCount() }} to inspect every score directly.
              </p>
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (item of derivedValues(); track item.rule.id) {
                <article class="nha-card rounded-2xl overflow-hidden" [style.--c]="valueColor(item.rule.id)">
                  <div class="h-1.5 w-full" [style.background-color]="valueColor(item.rule.id)" aria-hidden="true"></div>
                  <div class="p-5 flex items-start gap-3.5">
                    <span
                      class="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                      [style.background-color]="valueColor(item.rule.id)"
                    >
                      <mat-icon translate="no" class="notranslate text-[20px]! w-5! h-5! leading-5!">
                        {{ chapterIcon(item.rule.chapter) }}
                      </mat-icon>
                    </span>
                    <div class="min-w-0 flex-1">
                      <div class="text-xs font-mono text-ink-faint flex flex-wrap items-center gap-1.5">
                        <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(item.rule.chapter)">{{ item.rule.chapter }}</span>
                        @for (refId of item.rule.axisRefs; track refId) {
                          <span>·</span>
                          <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>
                        }
                      </div>
                      <h3 class="font-display text-base font-bold text-ink mt-0.5">
                        {{ item.rule.name }}
                      </h3>
                      <p class="text-sm text-ink-muted leading-relaxed mt-1.5">
                        {{ item.rule.summary }}
                      </p>

                      <button
                        type="button"
                        class="mt-3 inline-flex items-center gap-1 text-xs font-display font-semibold nha-tint-text hover:underline cursor-pointer"
                        [style.--c]="valueColor(item.rule.id)"
                        [attr.aria-expanded]="openEvidenceId() === item.rule.id"
                        (click)="toggleEvidence(item.rule.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">
                          {{ openEvidenceId() === item.rule.id ? 'expand_less' : 'visibility' }}
                        </mat-icon>
                        <span>{{ openEvidenceId() === item.rule.id ? 'Hide Answer Proof' : 'Show Answer Proof' }}</span>
                      </button>

                      @if (openEvidenceId() === item.rule.id) {
                        <div class="mt-3 pt-3 border-t border-hairline space-y-2.5">
                          @for (ev of item.evidence; track ev.questionId) {
                            <div class="text-xs rounded-lg bg-canvas border border-hairline p-3">
                              <div class="font-mono text-ink-faint mb-1">{{ ev.questionId }} · {{ axisName(ev.axisId) }}</div>
                              <div class="font-semibold text-ink">{{ ev.label }}</div>
                              <p class="text-ink-muted mt-1 leading-relaxed">“{{ ev.detail }}”</p>
                            </div>
                          }
                        </div>
                      }
                    </div>
                  </div>
                </article>
              }
            </div>
          }
        </div>
      </ng-template>

      <ng-template #contradictionsSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <div class="mb-6">
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink flex items-center gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-cat-pole shrink-0" aria-hidden="true"></span>
              <span>Contradictions ({{ contradictions().length }})</span>
            </h2>
            <p class="text-sm text-ink-muted mt-1">
              Pairs of your explicit question answers that are rarely combined together among all 360 Ideologies.
            </p>
          </div>
          @if (contradictions().length === 0) {
            <div class="nha-card rounded-2xl p-8 text-center">
              <p class="text-sm text-ink-muted">
                No rare answer pairings triggered this run. Your strongest answers tend to co-occur in existing Ideologies.
              </p>
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (item of contradictions(); track item.questionA + '-' + item.questionB) {
                <article class="nha-card rounded-2xl p-5 flex items-stretch gap-4">
                  <div class="w-1.5 rounded-full overflow-hidden flex flex-col shrink-0" aria-hidden="true">
                    <span class="flex-1" [style.background-color]="poleColor(item.axisA, item.axisValueA < 0 ? 'a' : 'b')"></span>
                    <span class="flex-1" [style.background-color]="poleColor(item.axisB, item.axisValueB < 0 ? 'a' : 'b')"></span>
                  </div>
                  <div class="min-w-0 flex-1 space-y-2">
                    <div class="text-xs font-mono tabular-nums flex flex-wrap items-center gap-1.5">
                      <span class="font-semibold nha-tint-text" [style.--c]="axisColor(item.axisA)">{{ axisName(item.axisA) }} ({{ item.questionA }})</span>
                      <span class="text-ink-faint">+</span>
                      <span class="font-semibold nha-tint-text" [style.--c]="axisColor(item.axisB)">{{ axisName(item.axisB) }} ({{ item.questionB }})</span>
                    </div>
                    <div class="text-xs sm:text-sm text-ink space-y-1">
                      <p>
                        <span class="font-semibold nha-tint-text" [style.--c]="poleColor(item.axisA, item.axisValueA < 0 ? 'a' : 'b')">A:</span>
                        {{ item.answerA }}
                      </p>
                      <p>
                        <span class="font-semibold nha-tint-text" [style.--c]="poleColor(item.axisB, item.axisValueB < 0 ? 'a' : 'b')">B:</span>
                        {{ item.answerB }}
                      </p>
                    </div>
                    <p class="text-xs text-ink-muted leading-relaxed pt-1 border-t border-hairline">
                      @if (item.sharedCount > 0) {
                        Combined in <strong class="text-ink">{{ item.sharedCount }} / {{ item.totalIdeologies }}</strong> Ideologies: {{ item.sharedNames.join(', ') }}@if (item.sharedCount > item.sharedNames.length) {<span>, …</span>}.
                      } @else {
                        Combined in <strong class="text-ink">0 / {{ item.totalIdeologies }}</strong> Ideologies — a distinctly personal synthesis.
                      }
                    </p>
                  </div>
                </article>
              }
            </div>
          }
        </div>
      </ng-template>

      <ng-template #answerLogSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <section class="nha-card rounded-2xl p-5 sm:p-7">
            <div class="pb-5 border-b border-hairline space-y-4">
              <div class="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h2 class="font-display text-2xl font-bold text-ink">
                    Your Answer Log
                  </h2>
                  <p class="text-sm text-ink-muted mt-1">
                    Showing {{ filteredAuditList().length }} of {{ auditList().length }} answers and their exact weight on each axis.
                  </p>
                </div>

                @if (valueTriggeredQuestionIds().size > 0) {
                  <button
                    type="button"
                    class="h-8 px-3 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    [class]="logValuesOnly()
                      ? 'bg-cat-values text-white border-cat-values'
                      : 'bg-paper text-cat-values border-cat-values/35 hover:bg-cat-values-soft'"
                    (click)="logValuesOnly.set(!logValuesOnly())"
                  >
                    Filter: Value Triggers Only ({{ valueTriggeredQuestionIds().size }})
                  </button>
                }
              </div>

              <div class="flex flex-wrap items-center gap-2 no-print">
                <div class="relative flex-1 min-w-[200px]">
                  <mat-icon
                    translate="no"
                    class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  >search</mat-icon>
                  <input
                    type="search"
                    [formControl]="logSearch"
                    placeholder="Search questions or answers..."
                    aria-label="Search answer log"
                    class="w-full h-9 pl-9 pr-3 rounded-xl border border-hairline bg-canvas text-sm text-ink placeholder:text-ink-faint focus:bg-paper"
                  />
                </div>

                <div class="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    class="h-8 px-2.5 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
                    [class]="logChapter() === 'All'
                      ? 'bg-cat-groups text-white border-cat-groups'
                      : 'bg-paper text-cat-groups border-cat-groups/30 hover:bg-cat-groups-soft'"
                    (click)="logChapter.set('All')"
                  >
                    All
                  </button>
                  @for (ch of chapters; track ch) {
                    <button
                      type="button"
                      class="h-8 px-2.5 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
                      [style.background-color]="logChapter() === ch ? chapterColor(ch) : null"
                      [style.border-color]="logChapter() === ch ? chapterColor(ch) : null"
                      [class]="logChapter() === ch
                        ? 'text-white'
                        : 'bg-paper text-ink-muted border-hairline hover:text-ink hover:bg-sand'"
                      (click)="logChapter.set(ch)"
                    >
                      {{ ch }}
                    </button>
                  }
                </div>
              </div>
            </div>

            @if (filteredAuditList().length === 0) {
              <p class="py-8 text-center text-sm text-ink-muted">No answers match your filter.</p>
            } @else {
              <div class="divide-y divide-hairline">
                @for (item of filteredAuditList(); track item.questionId) {
                  <div class="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div class="max-w-2xl">
                      <div class="flex flex-wrap items-center gap-1.5 text-xs font-mono text-ink-faint">
                        <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(item.chapter)">{{ item.chapter }}</span>
                        <span>·</span>
                        <span class="font-semibold nha-tint-text" [style.--c]="axisColor(item.axisId)">{{ item.axisName }}</span>
                        <span>· {{ item.questionId }}</span>
                        @for (val of item.values; track val.id) {
                          <span
                            class="font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                            [style.--c]="valueColor(val.id)"
                          >
                            {{ val.name }}
                          </span>
                        }
                      </div>
                      <div class="text-sm font-semibold text-ink mt-0.5">{{ item.prompt }}</div>
                      <p class="text-sm text-ink-muted leading-relaxed mt-1">{{ item.answer }}</p>
                    </div>
                    <span
                      class="font-mono text-xs font-semibold tabular-nums shrink-0"
                      [style.--c]="item.value < 0 ? poleColor(item.axisId, 'a') : item.value > 0 ? poleColor(item.axisId, 'b') : null"
                      [class]="item.value === 0 ? 'text-ink-muted' : 'nha-tint-text'"
                    >
                      {{ item.value > 0 ? '+' + item.value : item.value }}
                    </span>
                  </div>
                }
              </div>
            }
          </section>
        </div>
      </ng-template>

      <!-- Mode Switch: Slides Deck OR Full Vertical Page -->
      @if (viewMode() === 'slides') {
        <app-horizontal-deck
          [(activeIndex)]="activeSlide"
          [showTabs]="true"
          ariaLabel="Your results slides"
        >
          <ng-template appDeckSlide="Ideologies" [badge]="ideologies().length" [accentColor]="catColors.ideologies">
            <ng-container [ngTemplateOutlet]="matchSection" />
          </ng-template>

          <ng-template appDeckSlide="Overview" [accentColor]="catColors.groups">
            <ng-container [ngTemplateOutlet]="overviewSection" />
          </ng-template>

          <ng-template appDeckSlide="Axes" [badge]="answeredAxesCount()" [accentColor]="catColors.axes">
            <ng-container [ngTemplateOutlet]="axesSection" />
          </ng-template>

          <ng-template appDeckSlide="Values" [badge]="derivedValues().length" [accentColor]="catColors.values">
            <ng-container [ngTemplateOutlet]="valuesSection" />
          </ng-template>

          <ng-template appDeckSlide="Contradictions" [badge]="contradictions().length" [accentColor]="catColors.pole">
            <ng-container [ngTemplateOutlet]="contradictionsSection" />
          </ng-template>

          @if (!res.isSharedSnapshot && auditList().length > 0) {
            <ng-template appDeckSlide="Answer Log" [badge]="auditList().length" [accentColor]="catColors.axes">
              <ng-container [ngTemplateOutlet]="answerLogSection" />
            </ng-template>
          }
        </app-horizontal-deck>
      } @else {
        <div class="divide-y divide-hairline">
          <ng-container [ngTemplateOutlet]="matchSection" />
          <ng-container [ngTemplateOutlet]="overviewSection" />
          <ng-container [ngTemplateOutlet]="axesSection" />
          <ng-container [ngTemplateOutlet]="valuesSection" />
          <ng-container [ngTemplateOutlet]="contradictionsSection" />
          @if (!res.isSharedSnapshot && auditList().length > 0) {
            <ng-container [ngTemplateOutlet]="answerLogSection" />
          }
        </div>
      }

      <!-- Bottom Quick Actions -->
      <div class="max-w-[1200px] mx-auto px-5 sm:px-6 pb-12 pt-4 flex flex-wrap items-center justify-between gap-4 no-print">
        <button
          type="button"
          class="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-brand text-brand-ink text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          (click)="retake()"
        >
          <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">home</mat-icon>
          <span>Go to Start Screen</span>
        </button>
        <a
          routerLink="/history"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline"
        >
          <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">history</mat-icon>
          <span>View Saved History</span>
        </a>
      </div>
    } @else {
      <div class="max-w-lg mx-auto px-6 py-20 text-center">
        <div class="w-12 h-12 rounded-xl bg-sand text-ink mx-auto flex items-center justify-center mb-5 border border-hairline">
          <mat-icon translate="no" class="notranslate text-[24px]! w-6! h-6! leading-6!">analytics</mat-icon>
        </div>
        <h1 class="font-display text-2xl font-bold text-ink">No results saved yet</h1>
        <p class="mt-2.5 text-sm text-ink-muted leading-relaxed">
          Finish a 30-, 60-, or 120-question test—or open a friend’s shared link—to view your breakdown here.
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
export class ResultsPage implements OnInit {
  readonly store = inject(QuizStore);
  private readonly theme = inject(Theme);
  private readonly route = inject(ActivatedRoute);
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
  readonly chapters = AXIS_CHAPTERS;
  readonly activeSlide = signal(0);
  readonly viewMode = signal<ViewMode>('slides');
  readonly exporting = signal(false);
  readonly copiedLink = signal(false);
  readonly openEvidenceId = signal<string | null>(null);
  readonly expandedIdeologyId = signal<string | null>(null);
  readonly ideologyChapter = signal<'All' | AxisChapter>('All');
  readonly ideologyLimit = signal(25);
  readonly focusedAxisId = signal<AxisId | null>(null);
  readonly focusNonce = signal(0);
  readonly logChapter = signal<'All' | AxisChapter>('All');
  readonly logValuesOnly = signal(false);

  readonly ideologySearch = new FormControl('', {nonNullable: true});
  private readonly ideologySearchValue = toSignal(this.ideologySearch.valueChanges, {initialValue: ''});

  readonly logSearch = new FormControl('', {nonNullable: true});
  private readonly logSearchValue = toSignal(this.logSearch.valueChanges, {initialValue: ''});

  readonly snapshot = computed(() => this.store.currentResult());
  readonly isSharedLink = computed(() => {
    const res = this.snapshot();
    return Boolean(res && (res.isSharedSnapshot || res.id.startsWith('shared-')));
  });

  readonly summaryMetrics = computed(() => {
    const res = this.snapshot();
    return res
      ? computeSummaryMetrics(res.scores)
      : {meanDisplacement: 0, strongAxisCount: 0};
  });

  readonly answeredAxesCount = computed(() => {
    const res = this.snapshot();
    if (!res) return 0;
    return AXIS_ORDER.filter((id) => res.scores[id].sampleCount > 0).length;
  });

  readonly ideologies = computed(() => {
    const res = this.snapshot();
    return res ? matchIdeologies(res) : [];
  });

  readonly topIdeology = computed(() => this.ideologies()[0] ?? null);

  readonly groupMatches = computed(() => {
    const res = this.snapshot();
    const top = this.topIdeology();
    return res ? findClosestByGroup(res, top?.ideology.id) : [];
  });

  readonly filteredIdeologies = computed(() => {
    const ch = this.ideologyChapter();
    const q = this.ideologySearchValue().trim().toLowerCase();
    return this.ideologies()
      .map((match, idx) => ({rank: idx + 1, match}))
      .filter((entry) => {
        if (ch !== 'All' && entry.match.ideology.chapter !== ch) return false;
        if (q) {
          const hay = `${entry.match.ideology.name} ${entry.match.ideology.family} ${entry.match.ideology.chapter} ${entry.match.ideology.summary}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  });

  readonly visibleIdeologies = computed(() =>
    this.filteredIdeologies().slice(0, this.ideologyLimit()),
  );

  readonly axesOverviewByGroup = computed(() => {
    const res = this.snapshot();
    if (!res) return [];
    return AXIS_CHAPTERS.map((chapter) => ({
      chapter,
      axes: AXES.filter((a) => a.chapter === chapter).map((axis) => {
        const entry = res.scores[axis.id];
        const answered = entry.sampleCount > 0;
        const score = entry.score;
        const balanced = answered && isBalancedScore(score);
        const poleSide: 'a' | 'b' = score < 50 ? 'a' : 'b';
        const poleColor = balanced ? null : getPoleColor(axis.id, poleSide);
        const statusLabel = !answered
          ? 'Unanswered'
          : balanced
            ? 'Balanced'
            : `${poleSide === 'a' ? axis.poleA.term : axis.poleB.term} · ${getIntensityLabel(score)}`;
        return {axis, answered, score, balanced, poleColor, statusLabel};
      }),
    }));
  });

  readonly topAccent = computed(() => {
    const top = this.topIdeology();
    return top ? getIdeologyColor(top.ideology.id) : '#111111';
  });

  readonly derivedValues = computed(() => {
    const res = this.snapshot();
    return res ? evaluateDerivedValues(res) : [];
  });

  readonly valueTriggeredQuestionIds = computed(() => {
    const ids = new Set<string>();
    for (const item of this.derivedValues()) {
      for (const ev of item.evidence) {
        ids.add(ev.questionId);
      }
    }
    return ids;
  });

  readonly valuesByQuestion = computed(() => {
    const map = new Map<string, {id: string; name: string}[]>();
    for (const item of this.derivedValues()) {
      for (const ev of item.evidence) {
        const list = map.get(ev.questionId) ?? [];
        list.push({id: item.rule.id, name: item.rule.name});
        map.set(ev.questionId, list);
      }
    }
    return map;
  });

  readonly contradictions = computed(() => {
    const res = this.snapshot();
    return res ? findContradictions(res) : [];
  });

  readonly editionTitle = computed(() => {
    const res = this.snapshot();
    if (!res) return '';
    return res.mode === 30
      ? 'Quick · 30 Q'
      : res.mode === 60
        ? 'Standard · 60 Q'
        : 'Deep · 120 Q';
  });

  readonly formattedDate = computed(() => {
    const res = this.snapshot();
    if (!res) return '';
    return new Date(res.completedAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  });

  readonly auditList = computed(() => {
    const res = this.snapshot();
    if (!res || res.isSharedSnapshot) return [];
    const valueMap = this.valuesByQuestion();
    return Object.entries(res.answers)
      .map(([qId, optId]) => {
        const q = QUESTION_MAP[qId];
        if (!q) return null;
        const opt = q.options.find((o) => o.id === optId);
        if (!opt) return null;
        const axis = AXIS_MAP[q.axisId];
        return {
          questionId: q.id,
          axisId: q.axisId,
          chapter: axis.chapter,
          axisName: axis.name,
          prompt: q.prompt,
          answer: opt.label,
          value: opt.axisValue,
          values: valueMap.get(q.id) ?? [],
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  });

  readonly filteredAuditList = computed(() => {
    const ch = this.logChapter();
    const valuesOnly = this.logValuesOnly();
    const q = this.logSearchValue().trim().toLowerCase();
    return this.auditList().filter((item) => {
      if (ch !== 'All' && item.chapter !== ch) return false;
      if (valuesOnly && item.values.length === 0) return false;
      if (q) {
        const haystack = `${item.prompt} ${item.answer} ${item.axisName} ${item.values.map((v) => v.name).join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  });

  ngOnInit(): void {
    const shareParam = this.route.snapshot.queryParamMap.get('s');
    if (shareParam) {
      this.store.loadSharedCode(shareParam);
    }
  }

  axisName(id: AxisId): string {
    return AXIS_MAP[id].name;
  }

  axisColor(id: AxisId): string {
    return getAxisColor(id);
  }

  poleColor(id: AxisId, side: 'a' | 'b'): string {
    return getPoleColor(id, side);
  }

  valueColor(id: string): string {
    return getValueColor(id);
  }

  ideologyColor(id: string): string {
    return getIdeologyColor(id);
  }

  chapterColor(chapter: AxisChapter): string {
    return getGroupColor(chapter);
  }

  chapterIcon(chapter: AxisChapter): string {
    return getGroupIcon(chapter);
  }

  toggleEvidence(ruleId: string): void {
    this.openEvidenceId.update((curr) => (curr === ruleId ? null : ruleId));
  }

  setIdeologyChapter(ch: 'All' | AxisChapter): void {
    this.ideologyChapter.set(ch);
    this.ideologyLimit.set(25);
  }

  showMoreIdeologies(): void {
    this.ideologyLimit.update((n) => n + 25);
  }

  toggleIdeologyInspect(id: string): void {
    this.expandedIdeologyId.update((curr) => (curr === id ? null : id));
  }

  inspectIdeologyFromGroup(ideology: IdeologyDef): void {
    this.ideologyChapter.set('All');
    this.ideologySearch.setValue('');
    const idx = this.ideologies().findIndex((m) => m.ideology.id === ideology.id);
    if (idx >= this.ideologyLimit()) {
      this.ideologyLimit.set(idx + 10);
    }
    this.expandedIdeologyId.set(ideology.id);
    if (typeof document !== 'undefined') {
      setTimeout(() => {
        document.getElementById(`nha-ideology-${ideology.id}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 60);
    }
  }

  inspectIdeology(ideology: IdeologyDef) {
    const res = this.snapshot();
    return res ? compareIdeologyWithAnswers(ideology, res.answers) : [];
  }

  focusAxis(axisId: AxisId): void {
    this.focusedAxisId.set(axisId);
    this.focusNonce.update((n) => n + 1);
    if (this.viewMode() === 'slides') {
      this.activeSlide.set(2);
    }
  }

  async exportCard(): Promise<void> {
    const res = this.snapshot();
    if (!res || this.exporting()) return;
    this.exporting.set(true);
    try {
      await downloadProfileCardPng(
        res,
        this.ideologies(),
        this.derivedValues(),
        this.theme.mode(),
      );
      this.store.notify('Saved both PNG cards (1080×1920 and 1920×1080).');
    } catch {
      this.store.notify('Could not create the image in this browser.');
    } finally {
      this.exporting.set(false);
    }
  }

  async copyShareLink(): Promise<void> {
    const res = this.snapshot();
    if (!res || !isPlatformBrowser(this.platformId)) return;
    try {
      const url = buildShareUrl(res, window.document.baseURI || window.location.origin);
      await navigator.clipboard.writeText(url);
      this.copiedLink.set(true);
      this.store.notify('Share link copied with all answers, scores, Ideologies, and Values.');
      if (this.copyTimer) {
        clearTimeout(this.copyTimer);
      }
      this.copyTimer = setTimeout(() => {
        this.copyTimer = null;
        this.copiedLink.set(false);
      }, 2400);
    } catch {
      this.store.notify('Could not copy automatically. Copy the URL from your address bar.');
    }
  }

  retake(): void {
    void this.router.navigate(['/']);
  }
}

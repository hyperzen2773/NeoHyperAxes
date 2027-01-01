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
  viewChildren,
} from '@angular/core';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BipolarLedger} from '../components/bipolar-ledger';
import {CustomSelect, SelectFilterConfig, SelectOption} from '../components/custom-select';
import {DistributionStrip} from '../components/distribution-strip';
import {EmblemIcon} from '../components/emblem-icon';
import {DeckSlide, HorizontalDeck} from '../components/horizontal-deck';
import {ATOM_MAP} from '../data/atoms';
import {AXES, AXIS_GROUPS, AXIS_MAP, AXIS_ORDER} from '../data/axes';
import {EmblemSpec, getAtomEmblem, getIdeologyEmblem, getValueEmblem} from '../data/emblems';
import {IDEOLOGIES, IDEOLOGIES_ALPHABETICAL, IDEOLOGY_FAMILIES} from '../data/ideologies';
import {
  CATEGORY_COLORS,
  DEFAULT_FALLBACK_INK,
  getAccentStripe,
  getAtomColor,
  getAxisColor,
  getGroupColor,
  getGroupIcon,
  getIdeologyColor,
  getPoleColor,
  getValueColor,
} from '../data/palette';
import {AxisGroup, AxisId, IdeologyDef, ResultSnapshot, ValueRule} from '../data/models';
import {QUESTION_MAP} from '../data/questions';
import {QuizStore} from '../services/quiz-store';
import {downloadProfileCardPng} from '../services/profile-card-export';
import {
  assessResultConfidence,
  compareIdeologyWithAnswers,
  computeIdeologyReferenceScores,
  computeSummaryMetrics,
  doesIdeologyBelongToCategory,
  doesIdeologyBelongToFamily,
  doesValueBelongToCategory,
  evaluateAtoms,
  evaluateDerivedValues,
  findClosestByGroup,
  findContradictions,
  getIntensityLabel,
  isBalancedScore,
  matchIdeologies,
  resolveIdeologyContext,
  resolveValueContext,
} from '../services/scoring';
import {Theme} from '../services/theme';
import {decodeShareCode, extractShareCodeFromInput} from '../services/share-codec';
import {copySnapshotShareLink, formatDateLong, formatEditionLabel} from '../utils/format';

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
    CustomSelect,
    EmblemIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (snapshot(); as res) {
      <!-- Persistent Compact Hero Header -->
      <section class="bg-hero text-hero-ink border-b border-hairline nha-result-hero" [style.--c]="topAccent()">
        <div class="h-2 w-full" [style.background]="topStripe()" aria-hidden="true"></div>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-11 space-y-5">
          @if (isPreviewMode()) {
            <div class="rounded-xl bg-cat-axes-soft px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
              <div class="text-xs sm:text-sm text-ink flex items-center gap-2 min-w-0">
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! text-cat-axes shrink-0">visibility</mat-icon>
                <span>
                  <strong>Live Draft Preview</strong> · {{ res.answeredCount }} / {{ res.totalQuestions }} answered (not saved to History yet)
                </span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <a
                  routerLink="/quiz"
                  class="nha-btn nha-btn-sm bg-paper text-ink hover:bg-sand"
                >
                  <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">arrow_back</mat-icon>
                  <span>Continue Quiz</span>
                </a>
                <button
                  type="button"
                  class="nha-btn nha-btn-sm nha-btn-primary-neutral"
                  (click)="finishPreviewedDraft()"
                >
                  <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">done_all</mat-icon>
                  <span>Finish &amp; Save Run</span>
                </button>
              </div>
            </div>
          }

          <div class="nha-meta flex flex-wrap items-center justify-between gap-3">
            <span>
              {{ editionTitle() }} · {{ res.answeredCount }} / {{ res.totalQuestions }} answered
              @if (isSharedLink()) {
                <span> · Shared link</span>
              }
            </span>
            <span>{{ formattedDate() }}</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div class="lg:col-span-7 min-w-0">
              <div class="nha-meta font-semibold nha-tint-text mb-1.5" [style.--c]="topAccent()">
                Closest Ideology Match
              </div>
              @if (topIdeology(); as top) {
                <div class="flex items-start gap-3.5 sm:gap-4">
                  <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <app-emblem-icon [emblem]="ideologyEmblem(top.ideology.id)" [size]="56" />
                  </div>
                  <div class="min-w-0 flex-1">
                    <h1 class="font-display text-3xl sm:text-5xl font-bold text-hero-ink leading-[1.06]">
                      {{ top.ideology.name }}
                    </h1>
                  </div>
                </div>
                <p class="mt-2.5 text-sm sm:text-base text-hero-muted leading-relaxed max-w-2xl">
                  {{ top.ideology.summary }}
                </p>
                <div class="nha-meta mt-3 space-y-1">
                  <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span class="text-ink-faint">ID:</span>
                    <span class="text-ink">{{ top.ideology.id }}</span>
                    <span class="text-ink-faint">·</span>
                    <span class="text-ink-faint">Group:</span>
                    <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(top.ideology.chapter)">{{ top.ideology.chapter }}</span>
                    <span class="text-ink-faint">·</span>
                    <span class="text-ink-faint">Families:</span>
                    <span class="font-semibold nha-tint-text" [style.--c]="topAccent()">{{ top.ideology.families.join(', ') }}</span>
                    <span class="text-ink-faint">·</span>
                    <span class="text-ink-faint">Criteria:</span>
                    <span class="text-ink">{{ top.ideology.criteria.length }} questions ({{ ideologyAxisIds(top.ideology).length }} axes)</span>
                  </div>
                  <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span class="text-ink-faint">Axes:</span>
                    @for (refId of ideologyAxisIds(top.ideology); track refId; let last = $last) {
                      <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                    }
                  </div>
                  <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span class="text-ink-faint">Atoms:</span>
                    @for (atomId of top.ideology.atomIds; track atomId; let last = $last) {
                      <span class="font-medium nha-tint-text" [style.--c]="atomColor(atomId)">{{ atomName(atomId) }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                    }
                  </div>
                </div>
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
                  <div>
                    <div class="nha-meta text-ink font-semibold">
                      <span>{{ confidence().level }} Confidence</span>
                      <span class="text-ink-muted font-normal"> · {{ confidence().axesCovered }}/20 axes</span>
                    </div>
                    <div class="text-[11px] text-hero-muted mt-1">
                      {{ confidence().criteriaEvaluated }}/{{ confidence().totalCriteria }} Ideology criteria ({{ confidence().criteriaCoveragePct }}%)
                    </div>
                  </div>
                </div>
              } @else {
                <h1 class="font-display text-3xl sm:text-5xl font-bold text-hero-ink leading-[1.06]">
                  No Match Yet
                </h1>
                <p class="mt-2.5 text-sm sm:text-base text-hero-muted leading-relaxed max-w-2xl">
                  {{ res.isSharedSnapshot
                    ? 'This legacy share link stores only axis scores. Answer-based Ideology matching and Values require a current link.'
                    : 'Answer quiz questions to match against Ideologies and Values.' }}
                </p>
              }
            </div>

            <div class="lg:col-span-5 flex flex-wrap lg:justify-end gap-2 no-print">
              <button
                type="button"
                class="nha-btn"
                [class]="viewMode() === 'full' ? 'nha-btn-primary-neutral' : 'nha-btn-secondary'"
                [attr.aria-pressed]="viewMode() === 'full'"
                (click)="toggleViewMode()"
              >
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! shrink-0">
                  {{ viewMode() === 'full' ? 'view_carousel' : 'view_agenda' }}
                </mat-icon>
                <span>Full Page</span>
              </button>

              <button
                type="button"
                class="nha-btn nha-btn-primary-neutral"
                [disabled]="exporting()"
                (click)="exportCard()"
              >
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! shrink-0">download</mat-icon>
                <span>{{ exporting() ? 'Exporting Results...' : 'Download Results' }}</span>
              </button>

              <button
                type="button"
                class="nha-btn nha-btn-secondary"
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

      <!-- Reusable section templates -->
      <ng-template #matchSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-6">
          @if (ideologies().length > 0) {
            <!-- Closest by Group -->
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
                      class="rounded-xl bg-canvas p-4 text-left flex flex-col justify-between hover:bg-sand transition-colors cursor-pointer"
                      [style.--c]="ideologyColor(item.match.ideology.id)"
                      (click)="inspectIdeologyFromGroup(item.match.ideology)"
                    >
                      @let gCtx = resolveIdeologyCard(item.match.ideology, item.chapter);
                      <div class="space-y-1.5">
                        <div class="flex items-center justify-between gap-2">
                          <div class="nha-meta nha-tint-text font-semibold" [style.--c]="chapterColor(item.chapter)">
                            {{ item.chapter }}
                          </div>
                          <div class="w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                            <app-emblem-icon [emblem]="ideologyEmblem(item.match.ideology.id)" [size]="28" />
                          </div>
                        </div>
                        <div class="nha-tint-text font-display text-sm font-bold leading-snug" [style.--c]="ideologyColor(item.match.ideology.id)">
                          {{ gCtx.name }}
                        </div>
                        <div class="nha-meta">
                          Family: {{ gCtx.family }}
                        </div>
                        <div class="nha-meta">
                          {{ item.match.ideology.criteria.length }} criteria · {{ item.match.ideology.atomIds.length }} atoms
                        </div>
                      </div>
                      <div class="mt-3 pt-2.5 border-t border-hairline flex items-baseline justify-between tabular-nums">
                        <span class="font-display text-lg font-bold nha-tint-text">{{ item.match.similarity }}%</span>
                        <span class="nha-meta">{{ item.match.exactMatches }}/{{ item.match.evaluatedQuestions }} Q</span>
                      </div>
                    </button>
                  }
                </div>
              </section>
            }

            <!-- All Ideologies Ranked Table with Answer Proof Inspection & Pin Compare -->
            <section id="nha-ideology-ranking" class="nha-card rounded-2xl overflow-hidden">
              <div class="p-5 sm:p-6 border-b border-hairline space-y-4">
                <div class="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h2 class="font-display text-xl sm:text-2xl font-bold text-ink">
                      All Ideology Matches
                    </h2>
                    <p class="text-sm text-ink-muted mt-1">
                      Ranked by exact/close question matches. Tap any row to compare question by question, or pin it to overlay on your Axes.
                    </p>
                  </div>
                  <span class="nha-meta">
                    Showing {{ visibleIdeologies().length }} of {{ filteredIdeologies().length }}
                  </span>
                </div>

                <!-- Search + Group + Family + Axis dropdown filters -->
                <div class="flex flex-wrap items-center gap-2.5 no-print">
                  <div class="relative flex-1 min-w-[200px]">
                    <mat-icon
                      translate="no"
                      class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    >search</mat-icon>
                    <input
                      type="search"
                      [formControl]="ideologySearch"
                      placeholder="Filter Ideologies by name, ID, family, axis, or question..."
                      aria-label="Filter Ideology matches"
                      class="nha-input w-full pl-9 pr-3"
                    />
                  </div>

                  <app-custom-select
                    [options]="groupOptions"
                    [multiple]="true"
                    [values]="ideologyChapter()"
                    (valuesChange)="setIdeologyChapterFromSelect($event)"
                    ariaLabel="Filter ideology matches by group"
                    placeholder="All Groups"
                    [tintSelected]="true"
                  />

                  <app-custom-select
                    [options]="ideologyFamilyOptions()"
                    [multiple]="true"
                    [values]="ideologyFamily()"
                    (valuesChange)="setIdeologyFamilyFromSelect($event)"
                    ariaLabel="Filter ideology matches by family"
                    placeholder="All Families"
                    [searchable]="true"
                    searchPlaceholder="Search families..."
                  />

                  <app-custom-select
                    [options]="ideologyAxisOptions()"
                    [multiple]="true"
                    [values]="ideologyAxis()"
                    (valuesChange)="setIdeologyAxisFromSelect($event)"
                    ariaLabel="Filter ideology matches by axis"
                    placeholder="All Axes"
                    [searchable]="true"
                    searchPlaceholder="Search axes..."
                    [tintSelected]="true"
                  />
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
                        class="w-full px-5 sm:px-6 py-4 text-left grid grid-cols-12 gap-3 items-start transition-colors hover:bg-canvas cursor-pointer"
                        [style.--c]="ideologyColor(entry.match.ideology.id)"
                        [class]="expandedIdeologyId() === entry.match.ideology.id ? 'nha-tint-card' : ''"
                        (click)="toggleIdeologyInspect(entry.match.ideology.id)"
                      >
                        <div class="col-span-2 sm:col-span-1 nha-meta pt-0.5">
                          #{{ entry.rank }}
                        </div>
                        <div class="col-span-6 sm:col-span-5 min-w-0 space-y-1">
                          <div class="flex items-center gap-2.5">
                            <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                              <app-emblem-icon [emblem]="ideologyEmblem(entry.match.ideology.id)" [size]="32" />
                            </div>
                            <div class="nha-tint-text font-display text-sm font-bold leading-snug min-w-0" [style.--c]="ideologyColor(entry.match.ideology.id)">
                              {{ entry.ctx.name }}
                            </div>
                          </div>
                          <div class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            <span>ID: {{ entry.match.ideology.id }}</span>
                            <span class="text-ink-faint">·</span>
                            <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(entry.ctx.category)">{{ entry.ctx.category }}</span>
                            <span class="text-ink-faint">·</span>
                            <span>{{ entry.ctx.family }}</span>
                            @if (ideologySecondaryFamilies(entry.match.ideology, entry.ctx.family).length > 0) {
                              <span class="text-ink-faint">({{ ideologySecondaryFamilies(entry.match.ideology, entry.ctx.family).join(', ') }})</span>
                            }
                          </div>
                          <div class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            <span>Criteria: {{ entry.match.ideology.criteria.length }} Q</span>
                            <span class="text-ink-faint">·</span>
                            <span>{{ entry.match.ideology.atomIds.length }} Atoms</span>
                            <span class="text-ink-faint">·</span>
                            <span>Axes:</span>
                            @for (refId of ideologyAxisIds(entry.match.ideology); track refId; let last = $last) {
                              <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                            }
                          </div>
                        </div>
                        <div class="hidden sm:block sm:col-span-3 pt-2">
                          <div class="h-1.5 rounded-full bg-sand overflow-hidden">
                            <div
                              class="h-full rounded-full"
                              [style.width.%]="entry.match.similarity"
                              [style.background-color]="ideologyColor(entry.match.ideology.id)"
                            ></div>
                          </div>
                        </div>
                        <div class="col-span-4 sm:col-span-3 text-right tabular-nums flex items-baseline justify-end gap-2 pt-0.5">
                          <span class="hidden sm:inline nha-meta">{{ entry.match.exactMatches }}/{{ entry.match.evaluatedQuestions }} exact</span>
                          <span class="font-display text-sm font-bold nha-tint-text w-11">{{ entry.match.similarity }}%</span>
                        </div>
                      </button>

                      @if (expandedIdeologyId() === entry.match.ideology.id) {
                        <div class="px-5 sm:px-6 pb-5 pt-4 bg-canvas border-t border-hairline space-y-3">
                          <div class="flex flex-wrap items-center justify-between gap-3">
                            <p class="text-xs sm:text-sm text-ink-muted leading-relaxed flex-1 min-w-[220px]">
                              {{ entry.ctx.summary }}
                            </p>
                            <button
                              type="button"
                              class="nha-btn nha-btn-sm nha-btn-secondary shrink-0 no-print"
                              (click)="compareWithIdeology(entry.match.ideology)"
                            >
                              <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">compare_arrows</mat-icon>
                              <span>Overlay on Axes</span>
                            </button>
                          </div>
                          <div class="flex flex-wrap items-center gap-1.5 nha-meta">
                            <span class="text-ink-faint">Atoms:</span>
                            @for (atomId of entry.match.ideology.atomIds; track atomId) {
                              <span
                                class="inline-flex items-center gap-1 font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                                [style.--c]="atomColor(atomId)"
                              >
                                <app-emblem-icon [emblem]="atomEmblem(atomId)" [size]="12" />
                                <span>{{ atomName(atomId) }}</span>
                              </span>
                            }
                          </div>
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            @for (crit of inspectIdeology(entry.match.ideology); track crit.questionId) {
                              <div class="rounded-xl bg-paper p-3 text-xs space-y-1.5">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                  <span class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                    <span class="font-semibold nha-tint-text" [style.--c]="axisColor(crit.axisId)">{{ axisName(crit.axisId) }}</span>
                                    <span class="text-ink-faint">·</span>
                                    <span>{{ questionDiscipline(crit.questionId) }}</span>
                                    <span class="text-ink-faint">·</span>
                                    <span>{{ crit.questionId }}</span>
                                    <span class="text-ink-faint">·</span>
                                    <span>Tier {{ questionTier(crit.questionId) }}</span>
                                  </span>
                                  <span
                                    class="px-2 py-0.5 rounded-md font-display font-semibold text-[11px]"
                                    [class]="crit.status === 'exact'
                                      ? 'bg-cat-values-soft text-cat-values'
                                      : crit.status === 'close'
                                        ? 'bg-cat-ideologies-soft text-cat-ideologies'
                                        : crit.status === 'different'
                                          ? 'bg-cat-pole-soft text-cat-pole'
                                          : 'bg-sand text-ink-faint'"
                                  >
                                    {{ crit.status === 'exact' ? 'Exact Match' : crit.status === 'close' ? 'Close Match' : crit.status === 'different' ? 'Different' : 'Not Answered' }}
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
                      class="nha-btn nha-btn-sm nha-btn-secondary"
                      (click)="showMoreIdeologies()"
                    >
                      Show 25 More ({{ filteredIdeologies().length - visibleIdeologies().length }} remaining)
                    </button>
                    <button
                      type="button"
                      class="nha-btn nha-btn-sm text-ink-muted hover:text-ink bg-transparent"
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
              Axis Overview
            </h2>
            <p class="text-sm text-ink-muted mt-1">
              Summary across all answered axes grouped by domain. Click any axis row below to jump directly to it on the Axes tab.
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
                    <span class="nha-meta">{{ group.axes.length }} axes</span>
                  </div>

                  <div class="divide-y divide-hairline">
                    @for (item of group.axes; track item.axis.id) {
                      <button
                        type="button"
                        class="w-full py-2.5 text-left flex items-center justify-between gap-2 hover:bg-canvas rounded-lg px-1.5 -mx-1.5 transition-colors cursor-pointer"
                        (click)="focusAxis(item.axis.id)"
                      >
                        <div class="min-w-0">
                          <div class="nha-tint-text font-display text-sm font-semibold truncate" [style.--c]="axisColor(item.axis.id)">
                            {{ item.axis.name }}
                          </div>
                          <div class="nha-meta">
                            {{ item.axis.discipline }} · {{ item.answered ? item.statusLabel : 'Unanswered' }}
                          </div>
                        </div>
                        <span
                          class="nha-meta font-bold shrink-0 transition-transform"
                          [style.--c]="item.poleColor"
                          [class]="!item.answered
                            ? 'text-ink-faint'
                            : item.balanced
                              ? 'text-ink-muted font-medium'
                              : item.isStrong
                                ? 'nha-tint-chip px-2 py-0.5 rounded font-bold text-xs'
                                : 'nha-tint-text font-bold'"
                        >
                          {{ item.answered ? item.score : '-' }}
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
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
          <!-- Comparison Toolbar: Compare with Friend Link OR Target Ideology -->
          <section class="nha-card rounded-2xl p-5 sm:p-6 space-y-4 no-print">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 class="font-display text-base sm:text-lg font-bold text-ink flex items-center gap-2">
                  <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! text-cat-ideologies">compare_arrows</mat-icon>
                  <span>Compare With a Friend or Target Ideology</span>
                </h2>
                <p class="text-xs text-ink-muted mt-0.5">
                  Paste a friend’s share link to compare side by side, or overlay any Ideology on your Axes.
                </p>
              </div>
              @if (friendSnapshot() || pinnedIdeology()) {
                <button
                  type="button"
                  class="nha-btn nha-btn-sm nha-btn-secondary"
                  (click)="clearComparisons()"
                >
                  Clear Comparison
                </button>
              }
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <!-- Friend Share Link Input -->
              <div class="lg:col-span-7 flex flex-wrap sm:flex-nowrap items-center gap-2">
                <div class="relative flex-1 min-w-[200px]">
                  <mat-icon
                    translate="no"
                    class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  >link</mat-icon>
                  <input
                    type="text"
                    [formControl]="friendLinkControl"
                    (keydown.enter)="applyFriendLink()"
                    placeholder="Paste friend's ?s=... share link or code..."
                    aria-label="Friend share link or code"
                    class="nha-input w-full pl-9 pr-3 text-xs sm:text-sm"
                  />
                </div>
                <button
                  type="button"
                  class="nha-btn nha-btn-sm nha-btn-primary-neutral"
                  (click)="applyFriendLink()"
                >
                  Compare Friend
                </button>
              </div>

              <!-- Target Ideology Overlay Selector -->
              <div class="lg:col-span-5 flex items-center gap-2 min-w-0">
                <app-custom-select
                  class="w-full min-w-0"
                  [options]="overlayIdeologyOptions"
                  [value]="pinnedIdeologyId() ?? ''"
                  (valueChange)="setPinnedIdeology($event)"
                  placeholder="Overlay a Target Ideology..."
                  ariaLabel="Compare against target ideology"
                  [searchable]="true"
                  searchPlaceholder="Search ideologies, IDs, families, or axes..."
                  [filters]="overlayIdeologyFilters"
                  [allowClear]="true"
                  clearLabel="None (Hide Overlay)"
                  [fullWidth]="true"
                  [alignRight]="true"
                  [tintSelected]="true"
                />
              </div>
            </div>

            @if (friendError(); as err) {
              <p class="text-xs text-danger font-medium">{{ err }}</p>
            }

            @if (friendSnapshot(); as friend) {
              <div class="rounded-xl bg-canvas p-4 flex flex-wrap items-center justify-between gap-3">
                <div class="text-xs sm:text-sm text-ink">
                  Comparing with <strong>{{ friendTopName() }}</strong>
                  <span class="nha-meta ml-1.5">({{ friend.mode }} Q · {{ friend.answeredCount }} answered)</span>
                </div>
                @if (sharedQuestionDiffs().length > 0) {
                  <button
                    type="button"
                    class="text-xs font-display font-semibold text-cat-ideologies hover:underline cursor-pointer"
                    (click)="showQuestionDiffs.set(!showQuestionDiffs())"
                  >
                    {{ showQuestionDiffs() ? 'Hide' : 'Show' }} {{ sharedQuestionDiffs().length }} Shared Question Differences
                  </button>
                }
              </div>

              @if (showQuestionDiffs() && sharedQuestionDiffs().length > 0) {
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  @for (diff of sharedQuestionDiffs().slice(0, 8); track diff.questionId) {
                    <div class="rounded-xl bg-paper p-3 text-xs space-y-1.5">
                      <div class="nha-meta flex flex-wrap items-center justify-between gap-2">
                        <span class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                          <span class="font-semibold nha-tint-text" [style.--c]="axisColor(diff.axisId)">{{ diff.axisName }}</span>
                          <span class="text-ink-faint">·</span>
                          <span>{{ questionDiscipline(diff.questionId) }}</span>
                          <span class="text-ink-faint">·</span>
                          <span>{{ diff.questionId }}</span>
                          <span class="text-ink-faint">·</span>
                          <span>Tier {{ questionTier(diff.questionId) }}</span>
                        </span>
                        <span class="text-ink-faint">Gap {{ diff.gap }}</span>
                      </div>
                      <div class="font-semibold text-ink">{{ diff.prompt }}</div>
                      <div class="text-ink-muted"><strong class="text-pole-a">You:</strong> {{ diff.userAnswer }}</div>
                      <div class="text-ink-muted"><strong class="text-pole-b">Friend:</strong> {{ diff.friendAnswer }}</div>
                    </div>
                  }
                </div>
              }
            } @else if (pinnedIdeology(); as target) {
              <div class="rounded-xl bg-canvas p-4 space-y-3">
                <div class="space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 text-xs sm:text-sm text-ink">
                      <div class="w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                        <app-emblem-icon [emblem]="ideologyEmblem(target.id)" [size]="28" />
                      </div>
                      <span>
                        Overlaying <strong class="nha-tint-text" [style.--c]="ideologyColor(target.id)">{{ target.name }}</strong>
                      </span>
                    </div>
                    @if (pinnedActionableDiffs().length > 0) {
                      <span class="nha-meta">
                        {{ pinnedActionableDiffs().length }} diverging answer(s)
                      </span>
                    }
                  </div>
                  <div class="nha-meta space-y-1">
                    <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span>ID: {{ target.id }}</span>
                      <span class="text-ink-faint">·</span>
                      <span>Group:</span>
                      <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(target.chapter)">{{ target.chapter }}</span>
                      <span class="text-ink-faint">·</span>
                      <span>Family: {{ target.family }}</span>
                      <span class="text-ink-faint">·</span>
                      <span>Criteria: {{ target.criteria.length }} questions</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span>Axes:</span>
                      @for (refId of ideologyAxisIds(target); track refId; let last = $last) {
                        <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                      }
                    </div>
                  </div>
                </div>

                @if (pinnedActionableDiffs().length > 0) {
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                    @for (row of pinnedActionableDiffs().slice(0, 6); track row.questionId) {
                      <div class="rounded-lg bg-paper p-3 text-xs space-y-1">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <span class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            <span class="font-semibold nha-tint-text" [style.--c]="axisColor(row.axisId)">{{ axisName(row.axisId) }}</span>
                            <span class="text-ink-faint">·</span>
                            <span>{{ questionDiscipline(row.questionId) }}</span>
                            <span class="text-ink-faint">·</span>
                            <span>{{ row.questionId }}</span>
                            <span class="text-ink-faint">·</span>
                            <span>Tier {{ questionTier(row.questionId) }}</span>
                          </span>
                          <span class="px-1.5 py-0.5 rounded bg-cat-pole-soft text-cat-pole font-display font-semibold text-[10px]">
                            {{ row.status === 'close' ? 'Close' : 'Different' }}
                          </span>
                        </div>
                        <div class="font-semibold text-ink">{{ row.prompt }}</div>
                        @if (row.userAnswerLabel) {
                          <div class="text-ink-muted"><strong>You:</strong> {{ row.userAnswerLabel }}</div>
                        }
                        <div class="text-ink-muted"><strong>{{ target.name }}:</strong> {{ row.expectedLabels.join(' OR ') }}</div>
                      </div>
                    }
                  </div>
                }
              </div>
            }
          </section>

          <app-bipolar-ledger
            [scores]="res.scores"
            [answers]="res.answers"
            [compareScores]="friendSnapshot()?.scores ?? null"
            [primaryLabel]="'You (' + res.mode + ' Q)'"
            [compareLabel]="friendTopName() || 'Friend'"
            [referenceScores]="pinnedReferenceScores()"
            [referenceLabel]="pinnedIdeology()?.name ?? 'Target Ideology'"
            [referenceColor]="pinnedIdeology() ? ideologyColor(pinnedIdeology()!.id) : defaultReferenceColor"
            [focusAxisId]="focusedAxisId()"
            [focusNonce]="focusNonce()"
          />
        </div>
      </ng-template>

      <ng-template #valuesSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
          <div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink">
              Your Values
            </h2>
            <p class="text-sm text-ink-muted mt-1">
              Core stances reflected directly in your answers.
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
                No defining Value answers matched on this run. Switch to the Axes tab to inspect every score directly.
              </p>
            </div>
          } @else {
            <div class="flex flex-wrap items-center gap-2.5 no-print">
              <div class="relative flex-1 min-w-[200px]">
                <mat-icon
                  translate="no"
                  class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                >search</mat-icon>
                <input
                  type="search"
                  [formControl]="valueSearch"
                  placeholder="Filter Values by name, ID, axis, or summary..."
                  aria-label="Filter your values"
                  class="nha-input w-full pl-9 pr-3"
                />
              </div>

              <app-custom-select
                [options]="groupOptions"
                [multiple]="true"
                [values]="valueChapter()"
                (valuesChange)="setValueChapterFromSelect($event)"
                ariaLabel="Filter your values by group"
                placeholder="All Groups"
                [tintSelected]="true"
              />

              <app-custom-select
                [options]="valueAxisOptions()"
                [multiple]="true"
                [values]="valueAxis()"
                (valuesChange)="setValueAxisFromSelect($event)"
                ariaLabel="Filter your values by axis"
                placeholder="All Axes"
                [searchable]="true"
                searchPlaceholder="Search axes..."
                [tintSelected]="true"
              />
            </div>

            @if (filteredDerivedValues().length === 0) {
              <div class="nha-card rounded-2xl p-8 text-center text-sm text-ink-muted">
                No Values match your filter.
              </div>
            } @else {
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                @for (row of filteredDerivedValues(); track row.item.rule.id) {
                  <article class="nha-card rounded-2xl overflow-hidden" [style.--c]="valueColor(row.item.rule.id)">
                    <div class="h-1.5 w-full" [style.background]="stripe(row.item.rule.id, valueColor(row.item.rule.id))" aria-hidden="true"></div>
                    <div class="p-5 space-y-4">
                      <div class="flex items-start gap-3.5">
                        <div class="w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                          <app-emblem-icon [emblem]="valueEmblem(row.item.rule.id)" [size]="40" />
                        </div>
                        <div class="min-w-0 flex-1 space-y-1.5">
                          <h3 class="font-display text-base font-bold text-ink leading-snug">
                            {{ row.ctx.name }}
                          </h3>
                          <p class="text-sm text-ink-muted leading-relaxed">
                            {{ row.ctx.summary }}
                          </p>
                        </div>
                      </div>

                      <div class="nha-meta pt-3 border-t border-hairline space-y-1.5">
                        <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span class="text-ink-faint">ID:</span>
                          <span class="text-ink">{{ row.item.rule.id }}</span>
                          <span class="text-ink-faint">·</span>
                          <span class="text-ink-faint">Group:</span>
                          <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(row.ctx.category)">{{ row.ctx.category }}</span>
                          @if (valueSecondaryCategories(row.item.rule, row.ctx.category).length > 0) {
                            <span class="text-ink-faint">·</span>
                            <span class="text-ink-faint">Also in:</span>
                            @for (extraCat of valueSecondaryCategories(row.item.rule, row.ctx.category); track extraCat; let last = $last) {
                              <span class="font-medium nha-tint-text" [style.--c]="chapterColor(extraCat)">{{ extraCat }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                            }
                          }
                          <span class="text-ink-faint">·</span>
                          <span class="text-ink-faint">Evidence:</span>
                          <span class="text-ink">{{ row.item.evidence.length }} answer{{ row.item.evidence.length === 1 ? '' : 's' }}</span>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="text-ink-faint">Atoms:</span>
                          @for (atomId of row.item.rule.atomIds; track atomId) {
                            <span
                              class="inline-flex items-center gap-1 font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                              [style.--c]="atomColor(atomId)"
                            >
                              <app-emblem-icon [emblem]="atomEmblem(atomId)" [size]="12" />
                              <span>{{ atomName(atomId) }}</span>
                            </span>
                          }
                        </div>
                        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                          <span class="text-ink-faint">Axes:</span>
                          @for (refId of row.item.rule.axisRefs; track refId; let last = $last) {
                            <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                          }
                        </div>
                      </div>

                      <div class="flex items-center">
                        <button
                          type="button"
                          class="inline-flex items-center gap-1 text-xs font-display font-semibold nha-tint-text hover:underline cursor-pointer"
                          [style.--c]="valueColor(row.item.rule.id)"
                          [attr.aria-expanded]="openEvidenceId() === row.item.rule.id"
                          (click)="toggleEvidence(row.item.rule.id)"
                        >
                          <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">
                            {{ openEvidenceId() === row.item.rule.id ? 'expand_less' : 'visibility' }}
                          </mat-icon>
                          <span>{{ openEvidenceId() === row.item.rule.id ? 'Hide Answer Proof' : 'Show Answer Proof' }}</span>
                        </button>
                      </div>

                      @if (openEvidenceId() === row.item.rule.id) {
                        <div class="pt-3 border-t border-hairline space-y-2.5 w-full">
                          @for (ev of row.item.evidence; track ev.questionId) {
                            <div class="text-xs rounded-xl bg-canvas p-3.5 w-full">
                              <div class="nha-meta mb-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                <span>{{ ev.questionId }}</span>
                                <span class="text-ink-faint">·</span>
                                <span class="font-semibold nha-tint-text" [style.--c]="axisColor(ev.axisId)">{{ axisName(ev.axisId) }}</span>
                                <span class="text-ink-faint">·</span>
                                <span>{{ questionDiscipline(ev.questionId) }}</span>
                                <span class="text-ink-faint">·</span>
                                <span>Tier {{ questionTier(ev.questionId) }}</span>
                              </div>
                              <div class="font-semibold text-ink">{{ ev.label }}</div>
                              <p class="text-ink-muted mt-1 leading-relaxed">“{{ ev.detail }}”</p>
                            </div>
                          }
                        </div>
                      }
                    </div>
                  </article>
                }
              </div>
            }
          }
        </div>
      </ng-template>

      <ng-template #contradictionsSection>
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <div class="mb-6">
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink">
              Contradictions
            </h2>
            <p class="text-sm text-ink-muted mt-1">
              Pairs of your explicit question answers that are rarely combined together across Ideologies.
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
                    <div class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span class="font-semibold nha-tint-text" [style.--c]="axisColor(item.axisA)">{{ axisName(item.axisA) }}</span>
                      <span>({{ questionGroup(item.questionA) }} · {{ questionDiscipline(item.questionA) }} · {{ item.questionA }} · Tier {{ questionTier(item.questionA) }})</span>
                      <span class="text-ink-faint">+</span>
                      <span class="font-semibold nha-tint-text" [style.--c]="axisColor(item.axisB)">{{ axisName(item.axisB) }}</span>
                      <span>({{ questionGroup(item.questionB) }} · {{ questionDiscipline(item.questionB) }} · {{ item.questionB }} · Tier {{ questionTier(item.questionB) }})</span>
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
                        Combined in <strong class="text-ink">0 / {{ item.totalIdeologies }}</strong> Ideologies, creating a distinctly personal synthesis.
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
              </div>

              <div class="space-y-3 no-print">
                <div class="flex flex-wrap items-center gap-2.5">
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
                      class="nha-input w-full pl-9 pr-3"
                    />
                  </div>

                  <app-custom-select
                    [options]="groupOptions"
                    [multiple]="true"
                    [values]="logChapter()"
                    (valuesChange)="setLogChapterFromSelect($event)"
                    ariaLabel="Filter answer log by group"
                    placeholder="All Groups"
                    [tintSelected]="true"
                  />

                  <app-custom-select
                    [options]="logAxisOptions()"
                    [multiple]="true"
                    [values]="logAxis()"
                    (valuesChange)="setLogAxisFromSelect($event)"
                    ariaLabel="Filter answer log by axis"
                    placeholder="All Axes"
                    [searchable]="true"
                    searchPlaceholder="Search axes..."
                    [tintSelected]="true"
                  />

                  <app-custom-select
                    [options]="tierOptions"
                    [multiple]="true"
                    [values]="logTier()"
                    (valuesChange)="setLogTierFromSelect($event)"
                    ariaLabel="Filter answer log by tier"
                    placeholder="All Tiers"
                  />
                </div>

                @if (valueTriggeredQuestionIds().size > 0) {
                  <div>
                    <button
                      type="button"
                      class="nha-btn nha-btn-sm"
                      [class]="logValuesOnly()
                        ? 'bg-cat-values text-paper'
                        : 'bg-cat-values-soft text-cat-values hover:opacity-90'"
                      [attr.aria-pressed]="logValuesOnly()"
                      (click)="logValuesOnly.set(!logValuesOnly())"
                    >
                      Filter: Value Triggers Only
                    </button>
                  </div>
                }
              </div>
            </div>

            @if (filteredAuditList().length === 0) {
              <p class="py-8 text-center text-sm text-ink-muted">No answers match your filter.</p>
            } @else {
              <div class="divide-y divide-hairline">
                @for (item of filteredAuditList(); track item.questionId) {
                  <div class="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div class="max-w-2xl space-y-1">
                      <div class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-1">
                        <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(item.chapter)">{{ item.chapter }}</span>
                        <span class="text-ink-faint">·</span>
                        <span class="font-semibold nha-tint-text" [style.--c]="axisColor(item.axisId)">{{ item.axisName }}</span>
                        <span class="text-ink-faint">·</span>
                        <span>{{ item.discipline }}</span>
                        <span class="text-ink-faint">·</span>
                        <span>{{ item.questionId }}</span>
                        <span class="text-ink-faint">·</span>
                        <span>Tier {{ item.tier }}</span>
                        @for (atom of item.atoms; track atom.id) {
                          <span
                            class="inline-flex items-center gap-1 font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                            [style.--c]="atomColor(atom.id)"
                          >
                            <app-emblem-icon [emblem]="atomEmblem(atom.id)" [size]="12" />
                            <span>{{ atom.name }}</span>
                          </span>
                        }
                        @for (val of item.values; track val.id) {
                          <span
                            class="inline-flex items-center gap-1 font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                            [style.--c]="valueColor(val.id)"
                          >
                            <app-emblem-icon [emblem]="valueEmblem(val.id)" [size]="12" />
                            <span>{{ val.name }}</span>
                          </span>
                        }
                      </div>
                      <div class="text-sm font-semibold text-ink">{{ item.prompt }}</div>
                      <p class="text-sm text-ink-muted leading-relaxed">{{ item.answer }}</p>
                    </div>
                    <span
                      class="nha-meta font-semibold shrink-0"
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

          <ng-template appDeckSlide="Overview" [badge]="totalAxesCount" [accentColor]="catColors.groups">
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
          class="nha-btn nha-btn-primary-neutral"
          (click)="retake()"
        >
          <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">home</mat-icon>
          <span>Go to Home</span>
        </button>
        <a
          routerLink="/history"
          class="nha-btn nha-btn-secondary"
        >
          <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">history</mat-icon>
          <span>View Saved History</span>
        </a>
      </div>
    } @else {
      <div class="max-w-lg mx-auto px-6 py-20 text-center">
        <div class="w-12 h-12 rounded-xl bg-sand text-ink mx-auto flex items-center justify-center mb-5">
          <mat-icon translate="no" class="notranslate text-[24px]! w-6! h-6! leading-6!">analytics</mat-icon>
        </div>
        <h1 class="font-display text-2xl font-bold text-ink">No results saved yet</h1>
        <p class="mt-2.5 text-sm text-ink-muted leading-relaxed">
          Finish a custom quiz or open a friend’s shared link to view your breakdown here.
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
export class ResultsPage implements OnInit {
  readonly store = inject(QuizStore);
  private readonly theme = inject(Theme);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly slides = viewChildren(DeckSlide);
  private copyTimer: ReturnType<typeof setTimeout> | null = null;
  private scrollTimer: ReturnType<typeof setTimeout> | null = null;

  readonly catColors = CATEGORY_COLORS;
  readonly chapters = AXIS_GROUPS;
  readonly totalAxesCount = AXES.length;
  readonly defaultReferenceColor = getGroupColor('Governance');

  readonly groupOptions: readonly SelectOption[] = [
    {value: 'All', label: 'All Groups'},
    ...AXIS_GROUPS.map((ch) => ({
      value: ch,
      label: ch,
      color: getGroupColor(ch),
      icon: getGroupIcon(ch),
    })),
  ];

  readonly tierOptions: readonly SelectOption[] = [
    {value: 'All', label: 'All Tiers'},
    {value: '1', label: 'Tier 1'},
    {value: '2', label: 'Tier 2'},
    {value: '3', label: 'Tier 3'},
  ];

  private readonly allAxisFilterOptions: readonly SelectOption[] = [
    {value: 'All', label: 'All Axes'},
    ...AXES.map((a) => ({
      value: a.id,
      label: a.name,
      meta: `${a.chapter} · ${a.discipline}`,
      group: a.chapter,
      color: getAxisColor(a.id),
    })),
  ];

  private readonly allFamilyFilterOptions: readonly SelectOption[] = [
    {value: 'All', label: 'All Families'},
    ...IDEOLOGY_FAMILIES.map((fam) => {
      const sample = IDEOLOGIES.find((i) => doesIdeologyBelongToFamily(i, fam));
      return {
        value: fam,
        label: fam,
        group: sample?.chapter,
      };
    }),
  ];

  readonly overlayIdeologyFilters: readonly SelectFilterConfig[] = [
    {
      key: 'chapter',
      placeholder: 'All Groups',
      ariaLabel: 'Filter target ideologies by group',
      options: this.groupOptions,
      tintSelected: true,
      multiple: true,
    },
    {
      key: 'family',
      placeholder: 'All Families',
      ariaLabel: 'Filter target ideologies by family',
      options: this.allFamilyFilterOptions,
      searchable: true,
      searchPlaceholder: 'Search families...',
      dependsOn: 'chapter',
      multiple: true,
    },
    {
      key: 'axis',
      placeholder: 'All Axes',
      ariaLabel: 'Filter target ideologies by axis',
      options: this.allAxisFilterOptions,
      searchable: true,
      searchPlaceholder: 'Search axes...',
      tintSelected: true,
      dependsOn: 'chapter',
      multiple: true,
    },
  ];

  readonly overlayIdeologyOptions: readonly SelectOption[] = IDEOLOGIES_ALPHABETICAL.map((idg) => {
    const axisIds = this.ideologyAxisIds(idg);
    const axisNames = axisIds.map((id) => AXIS_MAP[id].name).join(', ');
    const allCats = [...new Set([idg.chapter, ...idg.contexts.map((c) => c.category)])];
    return {
      value: idg.id,
      label: idg.name,
      metaLines: [
        `ID: ${idg.id} · Group: ${allCats.join(', ')} · Families: ${idg.families.join(', ')}`,
        `Criteria: ${idg.criteria.length} questions · Axes: ${axisNames}`,
      ],
      group: idg.chapter,
      filters: {
        chapter: allCats,
        family: idg.families,
        axis: axisIds,
      },
      color: getIdeologyColor(idg.id),
      emblem: getIdeologyEmblem(idg.id),
    };
  });

  readonly activeSlide = signal(0);
  readonly viewMode = signal<ViewMode>('slides');
  readonly exporting = signal(false);
  readonly copiedLink = signal(false);
  readonly openEvidenceId = signal<string | null>(null);
  readonly expandedIdeologyId = signal<string | null>(null);
  readonly ideologyChapter = signal<readonly AxisGroup[]>([]);
  readonly ideologyFamily = signal<readonly string[]>([]);
  readonly ideologyAxis = signal<readonly string[]>([]);
  readonly ideologyLimit = signal(25);
  readonly valueChapter = signal<readonly AxisGroup[]>([]);
  readonly valueAxis = signal<readonly string[]>([]);
  readonly focusedAxisId = signal<AxisId | null>(null);
  readonly focusNonce = signal(0);
  readonly logChapter = signal<readonly AxisGroup[]>([]);
  readonly logAxis = signal<readonly string[]>([]);
  readonly logTier = signal<readonly string[]>([]);
  readonly logValuesOnly = signal(false);
  readonly isPreviewMode = signal(false);
  readonly isSharedRoute = signal(false);

  readonly friendLinkControl = new FormControl('', {nonNullable: true});
  readonly friendSnapshot = signal<ResultSnapshot | null>(null);
  readonly friendError = signal<string | null>(null);
  readonly showQuestionDiffs = signal(false);
  readonly pinnedIdeologyId = signal<string | null>(null);

  readonly ideologySearch = new FormControl('', {nonNullable: true});
  private readonly ideologySearchValue = toSignal(this.ideologySearch.valueChanges, {initialValue: ''});

  readonly valueSearch = new FormControl('', {nonNullable: true});
  private readonly valueSearchValue = toSignal(this.valueSearch.valueChanges, {initialValue: ''});

  readonly logSearch = new FormControl('', {nonNullable: true});
  private readonly logSearchValue = toSignal(this.logSearch.valueChanges, {initialValue: ''});

  readonly ideologyFamilyOptions = computed<readonly SelectOption[]>(() => {
    const chs = this.ideologyChapter();
    let list: readonly string[] = IDEOLOGY_FAMILIES;
    if (chs.length > 0) {
      const set = new Set<string>();
      for (const idg of IDEOLOGIES) {
        if (!chs.some((ch) => doesIdeologyBelongToCategory(idg, ch))) continue;
        for (const fam of idg.families) set.add(fam);
        for (const ctx of idg.contexts) {
          if (chs.includes(ctx.category) && ctx.family) set.add(ctx.family);
        }
      }
      list = [...set].sort();
    }
    return [
      {value: 'All', label: 'All Families'},
      ...list.map((fam) => ({value: fam, label: fam})),
    ];
  });

  readonly ideologyAxisOptions = computed<readonly SelectOption[]>(() => {
    const chs = this.ideologyChapter();
    const list = chs.length === 0 ? AXES : AXES.filter((a) => chs.includes(a.chapter));
    return [
      {value: 'All', label: 'All Axes'},
      ...list.map((a) => ({
        value: a.id,
        label: a.name,
        meta: `${a.chapter} · ${a.discipline}`,
        group: a.chapter,
        color: getAxisColor(a.id),
      })),
    ];
  });

  readonly valueAxisOptions = computed<readonly SelectOption[]>(() => {
    const chs = this.valueChapter();
    const list = chs.length === 0 ? AXES : AXES.filter((a) => chs.includes(a.chapter));
    return [
      {value: 'All', label: 'All Axes'},
      ...list.map((a) => ({
        value: a.id,
        label: a.name,
        meta: `${a.chapter} · ${a.discipline}`,
        group: a.chapter,
        color: getAxisColor(a.id),
      })),
    ];
  });

  readonly logAxisOptions = computed<readonly SelectOption[]>(() => {
    const chs = this.logChapter();
    const list = chs.length === 0 ? AXES : AXES.filter((a) => chs.includes(a.chapter));
    return [
      {value: 'All', label: 'All Axes'},
      ...list.map((a) => ({
        value: a.id,
        label: a.name,
        meta: `${a.chapter} · ${a.discipline}`,
        group: a.chapter,
        color: getAxisColor(a.id),
      })),
    ];
  });

  constructor() {

    this.destroyRef.onDestroy(() => {
      if (this.copyTimer) {
        clearTimeout(this.copyTimer);
        this.copyTimer = null;
      }
      if (this.scrollTimer) {
        clearTimeout(this.scrollTimer);
        this.scrollTimer = null;
      }
    });
  }

  readonly snapshot = computed(() => {
    if (this.isPreviewMode()) return this.store.previewSnapshot();
    if (this.isSharedRoute()) return this.store.sharedResult();
    return this.store.currentResult();
  });

  readonly isSharedLink = computed(() => {
    const res = this.snapshot();
    return Boolean(res && (this.isSharedRoute() || res.isSharedSnapshot || res.id.startsWith('shared-')));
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

  readonly confidence = computed(() => {
    const res = this.snapshot();
    if (!res) {
      return {
        level: 'Preliminary' as const,
        axesCovered: 0,
        totalAxes: 20,
        criteriaEvaluated: 0,
        totalCriteria: 0,
        criteriaCoveragePct: 0,
        summary: '',
      };
    }
    return assessResultConfidence(res, this.topIdeology());
  });

  readonly friendTopName = computed(() => {
    const friend = this.friendSnapshot();
    if (!friend) return '';
    return matchIdeologies(friend)[0]?.ideology.name ?? `Friend (${friend.mode} Q)`;
  });

  readonly pinnedIdeology = computed(() => {
    const id = this.pinnedIdeologyId();
    return id ? IDEOLOGIES.find((i) => i.id === id) ?? null : null;
  });

  readonly pinnedReferenceScores = computed(() => {
    const idg = this.pinnedIdeology();
    return idg ? computeIdeologyReferenceScores(idg) : null;
  });

  readonly pinnedActionableDiffs = computed(() => {
    const res = this.snapshot();
    const idg = this.pinnedIdeology();
    if (!res || !idg) return [];
    return compareIdeologyWithAnswers(idg, res.answers).filter(
      (row) => row.status === 'different' || row.status === 'close',
    );
  });

  readonly sharedQuestionDiffs = computed(() => {
    const res = this.snapshot();
    const friend = this.friendSnapshot();
    if (!res || !friend || res.isSharedSnapshot || friend.isSharedSnapshot) return [];
    const diffs: {
      readonly questionId: string;
      readonly axisId: AxisId;
      readonly axisName: string;
      readonly prompt: string;
      readonly userAnswer: string;
      readonly friendAnswer: string;
      readonly gap: number;
    }[] = [];

    for (const [qId, optId] of Object.entries(res.answers)) {
      const friendOptId = friend.answers[qId];
      if (!friendOptId || friendOptId === optId) continue;
      const q = QUESTION_MAP[qId];
      if (!q) continue;
      const userOpt = q.options.find((o) => o.id === optId);
      const friendOpt = q.options.find((o) => o.id === friendOptId);
      if (!userOpt || !friendOpt) continue;
      diffs.push({
        questionId: qId,
        axisId: q.axisId,
        axisName: AXIS_MAP[q.axisId].name,
        prompt: q.prompt,
        userAnswer: userOpt.label,
        friendAnswer: friendOpt.label,
        gap: Math.abs(userOpt.axisValue - friendOpt.axisValue),
      });
    }
    return diffs.sort((a, b) => b.gap - a.gap);
  });

  readonly groupMatches = computed(() => {
    const res = this.snapshot();
    const top = this.topIdeology();
    return res ? findClosestByGroup(res, top?.ideology.id) : [];
  });

  readonly filteredIdeologies = computed(() => {
    const chs = this.ideologyChapter();
    const fams = this.ideologyFamily();
    const axes = this.ideologyAxis();
    const q = this.ideologySearchValue().trim().toLowerCase();
    return this.ideologies()
      .map((match, idx) => ({
        rank: idx + 1,
        match,
        ctx: resolveIdeologyContext(match.ideology, chs),
      }))
      .filter((entry) => {
        const idg = entry.match.ideology;
        if (chs.length > 0 && !chs.some((ch) => doesIdeologyBelongToCategory(idg, ch))) return false;
        if (fams.length > 0 && !fams.some((fam) => doesIdeologyBelongToFamily(idg, fam))) return false;
        const axisIds = this.ideologyAxisIds(idg);
        if (axes.length > 0 && !axes.some((ax) => axisIds.includes(ax as AxisId))) return false;
        if (q) {
          const axesText = axisIds.map((id) => AXIS_MAP[id].name).join(' ');
          const critText = idg.criteria.map((c) => c.questionId).join(' ');
          const atomsText = idg.atomIds.map((id) => ATOM_MAP[id]?.name ?? id).join(' ');
          const ctxText = idg.contexts.map((c) => `${c.category} ${c.family ?? ''} ${c.name ?? ''} ${c.summary ?? ''}`).join(' ');
          const hay = `${idg.id} ${idg.name} ${idg.families.join(' ')} ${idg.chapter} ${idg.summary} ${axesText} ${critText} ${atomsText} ${ctxText}`.toLowerCase();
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
    return AXIS_GROUPS.map((chapter) => ({
      chapter,
      axes: AXES.filter((a) => a.chapter === chapter).map((axis) => {
        const entry = res.scores[axis.id];
        const answered = entry.sampleCount > 0;
        const score = entry.score;
        const balanced = answered && isBalancedScore(score);
        const poleSide: 'a' | 'b' = score < 50 ? 'a' : 'b';
        const poleColor = balanced ? null : getPoleColor(axis.id, poleSide);
        const intensity = getIntensityLabel(score);
        const isStrong = answered && !balanced && (intensity === 'Strong' || intensity === 'Very Strong');
        const statusLabel = !answered
          ? 'Unanswered'
          : balanced
            ? 'Balanced'
            : `${poleSide === 'a' ? axis.poleA.term : axis.poleB.term} · ${intensity}`;
        return {axis, answered, score, balanced, poleColor, statusLabel, isStrong};
      }),
    }));
  });

  readonly topStripe = computed(() => {
    const top = this.topIdeology();
    return top ? getAccentStripe(top.ideology.id, this.topAccent()) : this.topAccent();
  });

  readonly topAccent = computed(() => {
    const top = this.topIdeology();
    return top ? getIdeologyColor(top.ideology.id) : DEFAULT_FALLBACK_INK;
  });

  readonly matchedAtoms = computed(() => {
    const res = this.snapshot();
    return res ? evaluateAtoms(res) : [];
  });

  readonly derivedValues = computed(() => {
    const res = this.snapshot();
    return res ? evaluateDerivedValues(res) : [];
  });

  readonly filteredDerivedValues = computed(() => {
    const chs = this.valueChapter();
    const axes = this.valueAxis();
    const q = this.valueSearchValue().trim().toLowerCase();
    return this.derivedValues()
      .filter((item) => {
        const rule = item.rule;
        if (chs.length > 0 && !chs.some((ch) => doesValueBelongToCategory(rule, ch))) return false;
        if (axes.length > 0 && !axes.some((ax) => rule.axisRefs.includes(ax as AxisId))) return false;
        if (q) {
          const axesText = rule.axisRefs.map((id) => AXIS_MAP[id].name).join(' ');
          const qIdsText = item.evidence.map((e) => e.questionId).join(' ');
          const atomsText = rule.atomIds.map((id) => ATOM_MAP[id]?.name ?? id).join(' ');
          const ctxText = rule.contexts.map((c) => `${c.category} ${c.name ?? ''} ${c.summary ?? ''}`).join(' ');
          const hay = `${rule.id} ${rule.name} ${rule.chapter} ${rule.summary} ${axesText} ${qIdsText} ${atomsText} ${ctxText}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .map((item) => ({
        item,
        ctx: resolveValueContext(item.rule, chs),
      }));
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

  readonly atomsByQuestion = computed(() => {
    const map = new Map<string, {id: string; name: string}[]>();
    for (const item of this.matchedAtoms()) {
      for (const ev of item.evidence) {
        const list = map.get(ev.questionId) ?? [];
        list.push({id: item.atom.id, name: item.atom.name});
        map.set(ev.questionId, list);
      }
    }
    return map;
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
    return res ? formatEditionLabel(res.mode) : '';
  });

  readonly formattedDate = computed(() => {
    const res = this.snapshot();
    return res ? formatDateLong(res.completedAt) : '';
  });

  readonly auditList = computed(() => {
    const res = this.snapshot();
    if (!res || res.isSharedSnapshot) return [];
    const atomMap = this.atomsByQuestion();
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
          discipline: axis.discipline,
          tier: q.tier,
          prompt: q.prompt,
          answer: opt.label,
          value: opt.axisValue,
          atoms: atomMap.get(q.id) ?? [],
          values: valueMap.get(q.id) ?? [],
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  });

  readonly filteredAuditList = computed(() => {
    const chs = this.logChapter();
    const axes = this.logAxis();
    const tiers = this.logTier();
    const valuesOnly = this.logValuesOnly();
    const q = this.logSearchValue().trim().toLowerCase();
    return this.auditList().filter((item) => {
      if (chs.length > 0 && !chs.includes(item.chapter)) return false;
      if (axes.length > 0 && !axes.includes(item.axisId)) return false;
      if (tiers.length > 0 && !tiers.includes(String(item.tier))) return false;
      if (valuesOnly && item.values.length === 0) return false;
      if (q) {
        const atomText = item.atoms.map((a) => a.name).join(' ');
        const valText = item.values.map((v) => v.name).join(' ');
        const haystack = `${item.questionId} ${item.chapter} ${item.discipline} ${item.prompt} ${item.answer} ${item.axisName} ${atomText} ${valText}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  });

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        this.friendSnapshot.set(null);
        this.friendError.set(null);
        this.showQuestionDiffs.set(false);
        this.pinnedIdeologyId.set(null);
        this.expandedIdeologyId.set(null);
        this.openEvidenceId.set(null);
        this.activeSlide.set(0);

        const shareParam = params.get('s');
        const previewParam = params.get('preview');
        if (shareParam) {
          this.isSharedRoute.set(true);
          this.isPreviewMode.set(false);
          this.store.clearDraftPreview();
          this.store.loadSharedCode(shareParam);
        } else if (previewParam === '1') {
          this.isSharedRoute.set(false);
          this.store.clearSharedResult();
          if (!this.store.previewSnapshot() && this.store.activeSession()) {
            this.store.openDraftPreview();
          }
          this.isPreviewMode.set(Boolean(this.store.previewSnapshot()));
        } else {
          this.isSharedRoute.set(false);
          this.isPreviewMode.set(false);
          this.store.clearDraftPreview();
          this.store.clearSharedResult();
        }
      });
  }

  finishPreviewedDraft(): void {
    const finished = this.store.completeActiveSession();
    if (finished) {
      this.isPreviewMode.set(false);
      void this.router.navigate(['/results'], {replaceUrl: true});
    }
  }

  applyFriendLink(): void {
    const raw = this.friendLinkControl.value;
    const code = extractShareCodeFromInput(raw);
    if (!code) {
      this.friendError.set('Paste a valid share link or share code from NeoHyperAxes.');
      return;
    }
    const decoded = decodeShareCode(code);
    if (!decoded) {
      this.friendError.set('Could not read that share link. Make sure the full link was copied.');
      return;
    }
    this.friendError.set(null);
    this.pinnedIdeologyId.set(null);
    this.friendSnapshot.set(decoded);
    this.showQuestionDiffs.set(false);
    this.store.notify('Friend results loaded for side-by-side comparison.');
  }

  toggleViewMode(): void {
    this.viewMode.update((m) => (m === 'slides' ? 'full' : 'slides'));
  }

  setPinnedIdeology(val: string): void {
    this.friendSnapshot.set(null);
    this.friendError.set(null);
    this.pinnedIdeologyId.set(val || null);
  }

  compareWithIdeology(ideology: IdeologyDef): void {
    this.friendSnapshot.set(null);
    this.friendError.set(null);
    this.pinnedIdeologyId.set(ideology.id);
    this.goToSlide('Axes');
  }

  clearComparisons(): void {
    this.friendSnapshot.set(null);
    this.friendError.set(null);
    this.pinnedIdeologyId.set(null);
    this.showQuestionDiffs.set(false);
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

  atomName(id: string): string {
    return ATOM_MAP[id]?.name ?? id;
  }

  readonly stripe = getAccentStripe;

  atomColor(id: string): string {
    return getAtomColor(id);
  }

  resolveIdeologyCard(ideology: IdeologyDef, category: AxisGroup) {
    return resolveIdeologyContext(ideology, category);
  }

  valueSecondaryCategories(rule: ValueRule, activeCat: AxisGroup): readonly AxisGroup[] {
    const cats = new Set<AxisGroup>([rule.chapter, ...rule.contexts.map((c) => c.category)]);
    cats.delete(activeCat);
    return [...cats];
  }

  ideologySecondaryFamilies(ideology: IdeologyDef, activeFam: string): readonly string[] {
    return ideology.families.filter((fam) => fam !== activeFam);
  }

  valueColor(id: string): string {
    return getValueColor(id);
  }

  ideologyColor(id: string): string {
    return getIdeologyColor(id);
  }

  atomEmblem(id: string): EmblemSpec {
    return getAtomEmblem(id);
  }

  valueEmblem(id: string): EmblemSpec {
    return getValueEmblem(id);
  }

  ideologyEmblem(id: string): EmblemSpec {
    return getIdeologyEmblem(id);
  }

  chapterColor(chapter: AxisGroup): string {
    return getGroupColor(chapter);
  }

  chapterIcon(chapter: AxisGroup): string {
    return getGroupIcon(chapter);
  }

  toggleEvidence(ruleId: string): void {
    this.openEvidenceId.update((curr) => (curr === ruleId ? null : ruleId));
  }

  ideologyAxisIds(ideology: IdeologyDef): readonly AxisId[] {
    return [
      ...new Set(
        ideology.criteria
          .map((c) => QUESTION_MAP[c.questionId]?.axisId)
          .filter((id): id is AxisId => Boolean(id)),
      ),
    ];
  }

  questionGroup(questionId: string): string {
    const q = QUESTION_MAP[questionId];
    return q ? AXIS_MAP[q.axisId].chapter : '';
  }

  questionDiscipline(questionId: string): string {
    const q = QUESTION_MAP[questionId];
    return q ? AXIS_MAP[q.axisId].discipline : '';
  }

  questionTier(questionId: string): number {
    return QUESTION_MAP[questionId]?.tier ?? 0;
  }

  setIdeologyChapterFromSelect(vals: readonly string[]): void {
    const chs = vals as readonly AxisGroup[];
    this.ideologyChapter.set(chs);
    if (chs.length > 0) {
      const validFamilies = new Set(this.ideologyFamilyOptions().map((o) => o.value));
      const validAxes = new Set(AXES.filter((a) => chs.includes(a.chapter)).map((a) => a.id));
      this.ideologyFamily.update((curr) => curr.filter((f) => validFamilies.has(f)));
      this.ideologyAxis.update((curr) => curr.filter((id) => validAxes.has(id as AxisId)));
    }
    this.ideologyLimit.set(25);
  }

  setIdeologyFamilyFromSelect(vals: readonly string[]): void {
    this.ideologyFamily.set(vals);
    this.ideologyLimit.set(25);
  }

  setIdeologyAxisFromSelect(vals: readonly string[]): void {
    this.ideologyAxis.set(vals);
    this.ideologyLimit.set(25);
  }

  setValueChapterFromSelect(vals: readonly string[]): void {
    const chs = vals as readonly AxisGroup[];
    this.valueChapter.set(chs);
    if (chs.length > 0) {
      const valid = new Set<string>(AXES.filter((a) => chs.includes(a.chapter)).map((a) => a.id));
      this.valueAxis.update((curr) => curr.filter((id) => valid.has(id)));
    }
  }

  setValueAxisFromSelect(vals: readonly string[]): void {
    this.valueAxis.set(vals);
  }

  setLogChapterFromSelect(vals: readonly string[]): void {
    const chs = vals as readonly AxisGroup[];
    this.logChapter.set(chs);
    if (chs.length > 0) {
      const valid = new Set<string>(AXES.filter((a) => chs.includes(a.chapter)).map((a) => a.id));
      this.logAxis.update((curr) => curr.filter((id) => valid.has(id)));
    }
  }

  setLogAxisFromSelect(vals: readonly string[]): void {
    this.logAxis.set(vals);
  }

  setLogTierFromSelect(vals: readonly string[]): void {
    this.logTier.set(vals);
  }

  showMoreIdeologies(): void {
    this.ideologyLimit.update((n) => n + 25);
  }

  toggleIdeologyInspect(id: string): void {
    this.expandedIdeologyId.update((curr) => (curr === id ? null : id));
  }

  inspectIdeologyFromGroup(ideology: IdeologyDef): void {
    this.ideologyChapter.set([]);
    this.ideologyFamily.set([]);
    this.ideologyAxis.set([]);
    this.ideologySearch.setValue('');
    const idx = this.ideologies().findIndex((m) => m.ideology.id === ideology.id);
    if (idx >= this.ideologyLimit()) {
      this.ideologyLimit.set(idx + 10);
    }
    this.expandedIdeologyId.set(ideology.id);
    if (isPlatformBrowser(this.platformId)) {
      if (this.scrollTimer) {
        clearTimeout(this.scrollTimer);
      }
      this.scrollTimer = setTimeout(() => {
        this.scrollTimer = null;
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
    this.goToSlide('Axes');
  }

  private goToSlide(label: string): void {
    if (this.viewMode() !== 'slides') return;
    const idx = this.slides().findIndex((s) => s.label() === label);
    if (idx >= 0) {
      this.activeSlide.set(idx);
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
      this.store.notify('Saved result cards (1080×1920 and 1920×1080).');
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
      const copied = await copySnapshotShareLink(res);
      if (!copied) {
        this.store.notify('Clipboard access is unavailable in this browser.');
        return;
      }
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

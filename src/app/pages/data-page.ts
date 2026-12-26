import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {DeckSlide, HorizontalDeck} from '../components/horizontal-deck';
import {AXES, AXIS_CHAPTERS, AXIS_MAP} from '../data/axes';
import {IDEOLOGIES} from '../data/ideologies';
import {
  AXIS_ICON_MAP,
  CATEGORY_COLORS,
  getAxisColor,
  getGroupColor,
  getGroupIcon,
  getIdeologyColor,
  getPoleColor,
  getValueColor,
} from '../data/palette';
import {AxisChapter, AxisId, IdeologyDef, ValueRule} from '../data/models';
import {QUESTION_MAP} from '../data/questions';
import {VALUE_RULES} from '../data/values';
import {QuizStore} from '../services/quiz-store';
import {evaluateDerivedValues, matchIdeologies} from '../services/scoring';

@Component({
  selector: 'app-data-page',
  imports: [ReactiveFormsModule, MatIconModule, HorizontalDeck, DeckSlide],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Minimal B&W Header Band -->
    <section class="bg-hero text-hero-ink border-b border-hairline">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-hero-ink leading-tight">
          Data
        </h1>
        <p class="mt-2 text-sm sm:text-base text-hero-muted leading-relaxed max-w-2xl">
          Complete reference for all 20 axes, all {{ values.length }} Values with their triggering answers, and all {{ ideologies.length }} Ideologies defined strictly by concrete question answers.
        </p>
        <div class="mt-4 flex flex-wrap items-center gap-2 text-xs font-display font-semibold">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cat-groups-soft text-cat-groups border border-cat-groups/25">
            <span class="w-2 h-2 rounded-full bg-cat-groups" aria-hidden="true"></span>Groups
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cat-axes-soft text-cat-axes border border-cat-axes/25">
            <span class="w-2 h-2 rounded-full bg-cat-axes" aria-hidden="true"></span>Axes
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cat-values-soft text-cat-values border border-cat-values/25">
            <span class="w-2 h-2 rounded-full bg-cat-values" aria-hidden="true"></span>Values ({{ values.length }})
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cat-profiles-soft text-cat-profiles border border-cat-profiles/25">
            <span class="w-2 h-2 rounded-full bg-cat-profiles" aria-hidden="true"></span>Ideologies ({{ ideologies.length }})
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cat-pole-soft text-cat-pole border border-cat-pole/25">
            <span class="w-2 h-2 rounded-full bg-cat-pole" aria-hidden="true"></span>Pole
          </span>
        </div>
      </div>
    </section>

    <app-horizontal-deck
      [(activeIndex)]="activeSlide"
      [showTabs]="true"
      ariaLabel="Data reference sections"
    >
      <!-- Slide 1: Axes 20 -->
      <ng-template appDeckSlide="Axes" [badge]="20" [accentColor]="catColors.axes">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <div class="flex flex-wrap items-center gap-2 mb-7">
            <button
              type="button"
              class="h-9 px-3.5 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
              [class]="chapterFilter() === 'All'
                ? 'bg-cat-groups text-white border-cat-groups'
                : 'bg-paper text-cat-groups border-cat-groups/30 hover:bg-cat-groups-soft'"
              (click)="chapterFilter.set('All')"
            >
              All Groups (20)
            </button>
            @for (ch of chapters; track ch) {
              <button
                type="button"
                class="h-9 px-3.5 rounded-lg border text-xs font-display font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                [style.background-color]="chapterFilter() === ch ? chapterColor(ch) : null"
                [style.border-color]="chapterFilter() === ch ? chapterColor(ch) : null"
                [class]="chapterFilter() === ch
                  ? 'text-white'
                  : 'bg-paper text-ink-muted border-hairline hover:text-ink hover:bg-sand'"
                (click)="chapterFilter.set(ch)"
              >
                <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">
                  {{ chapterIcon(ch) }}
                </mat-icon>
                <span>{{ ch }}</span>
              </button>
            }
          </div>

          <div class="grid grid-cols-1 gap-4">
            @for (axis of filteredAxes(); track axis.id) {
              <article class="nha-card rounded-2xl overflow-hidden" [style.--c]="axisColor(axis.id)">
                <div class="h-1.5 w-full" [style.background-color]="axisColor(axis.id)" aria-hidden="true"></div>
                <div class="p-5 sm:p-6">
                  <div class="flex items-center gap-3 mb-3">
                    <span
                      class="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                      [style.background-color]="axisColor(axis.id)"
                    >
                      <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">
                        {{ axisIcon(axis.id) }}
                      </mat-icon>
                    </span>
                    <div>
                      <div class="text-xs font-mono text-ink-faint tabular-nums flex flex-wrap items-center gap-1.5">
                        <span class="font-semibold nha-tint-text" [style.--c]="axisColor(axis.id)">Axis {{ axis.index }}</span>
                        <span>·</span>
                        <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(axis.chapter)">{{ axis.chapter }}</span>
                        <span>·</span>
                        <span>{{ axis.discipline }}</span>
                      </div>
                      <h2 class="font-display text-xl sm:text-2xl font-bold text-ink">{{ axis.name }}</h2>
                    </div>
                  </div>

                  <p class="text-sm text-ink-muted leading-relaxed max-w-3xl mb-4">
                    {{ axis.scopeNote }}
                  </p>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div
                      class="rounded-xl p-4 nha-tint-card nha-tint-border"
                      [style.--c]="poleColor(axis.id, 'a')"
                    >
                      <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="text-xs font-mono font-semibold nha-tint-text">Left pole · 0</span>
                        <span class="w-2.5 h-2.5 rounded-full shrink-0" [style.background-color]="poleColor(axis.id, 'a')" aria-hidden="true"></span>
                      </div>
                      <h3 class="font-display text-base font-bold text-ink">{{ axis.poleA.term }}</h3>
                      <p class="text-sm text-ink-2 leading-relaxed mt-1">{{ axis.poleA.summary }}</p>
                    </div>
                    <div
                      class="rounded-xl p-4 nha-tint-card nha-tint-border"
                      [style.--c]="poleColor(axis.id, 'b')"
                    >
                      <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="text-xs font-mono font-semibold nha-tint-text">Right pole · 100</span>
                        <span class="w-2.5 h-2.5 rounded-full shrink-0" [style.background-color]="poleColor(axis.id, 'b')" aria-hidden="true"></span>
                      </div>
                      <h3 class="font-display text-base font-bold text-ink">{{ axis.poleB.term }}</h3>
                      <p class="text-sm text-ink-2 leading-relaxed mt-1">{{ axis.poleB.summary }}</p>
                    </div>
                  </div>
                </div>
              </article>
            }
          </div>
        </div>
      </ng-template>

      <!-- Slide 2: 120 Values -->
      <ng-template appDeckSlide="Values" [badge]="values.length" [accentColor]="catColors.values">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <p class="text-sm text-ink-muted leading-relaxed max-w-2xl">
              All {{ values.length }} Values trigger strictly from exact quiz answers (never axis averages). Showing {{ visibleValues().length }} of {{ filteredValues().length }}.
            </p>
            @if (matchedValueIds().size > 0) {
              <button
                type="button"
                class="h-9 px-3.5 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer whitespace-nowrap"
                [class]="showOnlyMatchedValues()
                  ? 'bg-cat-values text-white border-cat-values'
                  : 'bg-paper text-cat-values border-cat-values/35 hover:bg-cat-values-soft'"
                (click)="toggleMatchedOnlyValues()"
              >
                Matched in Latest Run ({{ matchedValueIds().size }})
              </button>
            }
          </div>

          <!-- Search + Chapter Filter -->
          <div class="flex flex-wrap items-center gap-2.5">
            <div class="relative flex-1 min-w-[210px]">
              <mat-icon
                translate="no"
                class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              >search</mat-icon>
              <input
                type="search"
                [formControl]="valueSearch"
                placeholder="Search {{ values.length }} Values by name, axis, or summary..."
                aria-label="Search Values"
                class="w-full h-9 pl-9 pr-3 rounded-xl border border-hairline bg-paper text-sm text-ink placeholder:text-ink-faint"
              />
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                class="h-8 px-2.5 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
                [class]="valueChapterFilter() === 'All'
                  ? 'bg-cat-groups text-white border-cat-groups'
                  : 'bg-paper text-cat-groups border-cat-groups/30 hover:bg-cat-groups-soft'"
                (click)="setValueChapter('All')"
              >
                All ({{ values.length }})
              </button>
              @for (ch of chapters; track ch) {
                <button
                  type="button"
                  class="h-8 px-2.5 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
                  [style.background-color]="valueChapterFilter() === ch ? chapterColor(ch) : null"
                  [style.border-color]="valueChapterFilter() === ch ? chapterColor(ch) : null"
                  [class]="valueChapterFilter() === ch
                    ? 'text-white'
                    : 'bg-paper text-ink-muted border-hairline hover:text-ink hover:bg-sand'"
                  (click)="setValueChapter(ch)"
                >
                  {{ ch }}
                </button>
              }
            </div>
          </div>

          @if (visibleValues().length === 0) {
            <div class="nha-card rounded-2xl p-8 text-center text-sm text-ink-muted">
              No Values match your search or filter.
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (rule of visibleValues(); track rule.id) {
                <article class="nha-card rounded-2xl overflow-hidden flex flex-col" [style.--c]="valueColor(rule.id)">
                  <div class="h-1.5 w-full" [style.background-color]="valueColor(rule.id)" aria-hidden="true"></div>
                  <div class="p-5 flex items-start gap-3.5">
                    <span
                      class="w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0"
                      [style.background-color]="valueColor(rule.id)"
                    >
                      <mat-icon translate="no" class="notranslate text-[20px]! w-5! h-5! leading-5!">
                        {{ chapterIcon(rule.chapter) }}
                      </mat-icon>
                    </span>
                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="text-xs font-mono text-ink-faint flex flex-wrap items-center gap-1.5">
                          <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(rule.chapter)">{{ rule.chapter }}</span>
                          @for (refId of rule.axisRefs; track refId) {
                            <span>·</span>
                            <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>
                          }
                        </div>
                        @if (matchedValueIds().has(rule.id)) {
                          <span
                            class="inline-flex items-center gap-1 text-[11px] font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                            [style.--c]="valueColor(rule.id)"
                          >
                            <mat-icon translate="no" class="notranslate text-[14px]! w-3.5! h-3.5! leading-3.5!">check_circle</mat-icon>
                            <span>Matched</span>
                          </span>
                        }
                      </div>
                      <h2 class="font-display text-base font-bold text-ink mt-0.5">{{ rule.name }}</h2>
                      <p class="text-sm text-ink-muted leading-relaxed mt-1.5">{{ rule.summary }}</p>

                      <button
                        type="button"
                        class="mt-3 inline-flex items-center gap-1 text-xs font-display font-semibold nha-tint-text hover:underline cursor-pointer"
                        [style.--c]="valueColor(rule.id)"
                        [attr.aria-expanded]="openValueId() === rule.id"
                        (click)="toggleValue(rule.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">
                          {{ openValueId() === rule.id ? 'expand_less' : 'visibility' }}
                        </mat-icon>
                        <span>{{ openValueId() === rule.id ? 'Hide Trigger Answers' : 'Show Trigger Answers' }}</span>
                      </button>

                      @if (openValueId() === rule.id) {
                        <div class="mt-3 pt-3 border-t border-hairline space-y-2.5">
                          @for (cond of ruleConditions(rule); track cond.questionId) {
                            <div class="rounded-lg bg-canvas border border-hairline p-3 text-xs space-y-1.5">
                              <div class="font-mono text-ink-faint">{{ cond.questionId }} · {{ cond.axisName }}</div>
                              <div class="font-semibold text-ink">{{ cond.prompt }}</div>
                              <ul class="space-y-1 text-ink-muted pl-3 list-disc">
                                @for (optLabel of cond.optionLabels; track optLabel) {
                                  <li>{{ optLabel }}</li>
                                }
                              </ul>
                            </div>
                          }
                        </div>
                      }
                    </div>
                  </div>
                </article>
              }
            </div>

            @if (visibleValues().length < filteredValues().length) {
              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  class="h-10 px-5 rounded-xl border border-hairline bg-paper text-xs font-display font-semibold text-ink hover:bg-sand transition-colors cursor-pointer"
                  (click)="showMoreValues()"
                >
                  Show 24 More ({{ filteredValues().length - visibleValues().length }} remaining)
                </button>
                <button
                  type="button"
                  class="h-10 px-4 rounded-xl text-xs font-display font-semibold text-ink-muted hover:text-ink transition-colors cursor-pointer"
                  (click)="valueLimit.set(filteredValues().length)"
                >
                  Show All ({{ filteredValues().length }})
                </button>
              </div>
            }
          }
        </div>
      </ng-template>

      <!-- Slide 3: 360 Ideologies (matched strictly by question criteria, never axes or Values) -->
      <ng-template appDeckSlide="Ideologies" [badge]="ideologies.length" [accentColor]="catColors.ideologies">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <p class="text-sm text-ink-muted leading-relaxed max-w-2xl">
              All {{ ideologies.length }} Ideologies across {{ families.length }} traditions, each scored directly from explicit quiz question answers — never from 20-axis scores or Values. Showing {{ visibleIdeologies().length }} of {{ filteredIdeologies().length }}.
            </p>
            @if (hasLatestResult()) {
              <div class="inline-flex items-center gap-1 bg-sand border border-hairline p-1 rounded-xl" role="group" aria-label="Sort ideologies">
                <button
                  type="button"
                  class="px-3 py-1.5 text-xs font-display font-semibold rounded-lg transition-colors cursor-pointer"
                  [class]="ideologySort() === 'default' ? 'bg-paper text-ink border border-hairline' : 'text-ink-muted hover:text-ink border border-transparent'"
                  (click)="ideologySort.set('default')"
                >
                  Default
                </button>
                <button
                  type="button"
                  class="px-3 py-1.5 text-xs font-display font-semibold rounded-lg transition-colors cursor-pointer"
                  [class]="ideologySort() === 'match' ? 'bg-cat-profiles text-white border border-cat-profiles' : 'text-ink-muted hover:text-cat-profiles border border-transparent'"
                  (click)="ideologySort.set('match')"
                >
                  Closest to My Run
                </button>
              </div>
            }
          </div>

          <!-- Search + Group + Family Filter -->
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-2.5">
              <div class="relative flex-1 min-w-[210px]">
                <mat-icon
                  translate="no"
                  class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                >search</mat-icon>
                <input
                  type="search"
                  [formControl]="ideologySearch"
                  placeholder="Search {{ ideologies.length }} Ideologies by name, family, or question..."
                  aria-label="Search Ideologies"
                  class="w-full h-9 pl-9 pr-3 rounded-xl border border-hairline bg-paper text-sm text-ink placeholder:text-ink-faint"
                />
              </div>

              <select
                aria-label="Filter by family"
                class="h-9 px-3 rounded-xl border border-hairline bg-paper text-xs font-display font-semibold text-ink cursor-pointer"
                [value]="familyFilter()"
                (change)="onFamilySelect($event)"
              >
                <option value="All">All {{ visibleFamilies().length }} Families</option>
                @for (fam of visibleFamilies(); track fam) {
                  <option [value]="fam">{{ fam }}</option>
                }
              </select>
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                class="h-8 px-3 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
                [class]="ideologyChapterFilter() === 'All'
                  ? 'bg-cat-profiles text-white border-cat-profiles'
                  : 'bg-paper text-cat-profiles border-cat-profiles/35 hover:bg-cat-profiles-soft'"
                (click)="setIdeologyChapter('All')"
              >
                All Groups ({{ ideologies.length }})
              </button>
              @for (ch of chapters; track ch) {
                <button
                  type="button"
                  class="h-8 px-3 rounded-lg border text-xs font-display font-semibold transition-colors cursor-pointer"
                  [style.background-color]="ideologyChapterFilter() === ch ? chapterColor(ch) : null"
                  [style.border-color]="ideologyChapterFilter() === ch ? chapterColor(ch) : null"
                  [class]="ideologyChapterFilter() === ch
                    ? 'text-white'
                    : 'bg-paper text-ink-muted border-hairline hover:text-ink hover:bg-sand'"
                  (click)="setIdeologyChapter(ch)"
                >
                  {{ ch }} (72)
                </button>
              }
            </div>
          </div>

          @if (visibleIdeologies().length === 0) {
            <div class="nha-card rounded-2xl p-8 text-center text-sm text-ink-muted">
              No Ideologies match your search or filter.
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (item of visibleIdeologies(); track item.ideology.id) {
                <article class="nha-card rounded-2xl overflow-hidden flex flex-col" [style.--c]="ideologyColor(item.ideology.id)">
                  <div class="h-1.5 w-full" [style.background-color]="ideologyColor(item.ideology.id)" aria-hidden="true"></div>
                  <div class="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div class="flex flex-wrap items-start justify-between gap-3">
                        <div class="min-w-0 flex-1">
                          <div class="text-xs font-mono font-semibold mb-1 flex flex-wrap items-center gap-1.5">
                            <span class="w-2 h-2 rounded-full shrink-0" [style.background-color]="ideologyColor(item.ideology.id)" aria-hidden="true"></span>
                            <span class="nha-tint-text" [style.--c]="chapterColor(item.ideology.chapter)">{{ item.ideology.chapter }}</span>
                            <span class="text-ink-faint">·</span>
                            <span class="nha-tint-text">{{ item.ideology.family }}</span>
                          </div>
                          <h2 class="font-display text-lg font-bold text-ink leading-snug">{{ item.ideology.name }}</h2>
                        </div>
                        @if (item.similarity !== null) {
                          <div class="text-right tabular-nums shrink-0">
                            <div class="font-display text-xl font-bold nha-tint-text">{{ item.similarity }}%</div>
                            <div class="text-[11px] font-mono text-ink-faint">{{ item.exactMatches }}/{{ item.evaluatedQuestions }} Q</div>
                          </div>
                        }
                      </div>
                      <p class="text-sm text-ink-muted leading-relaxed mt-1.5">{{ item.ideology.summary }}</p>
                    </div>

                    <div>
                      <button
                        type="button"
                        class="inline-flex items-center gap-1 text-xs font-display font-semibold nha-tint-text hover:underline cursor-pointer"
                        [attr.aria-expanded]="openIdeologyId() === item.ideology.id"
                        (click)="toggleIdeology(item.ideology.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">
                          {{ openIdeologyId() === item.ideology.id ? 'expand_less' : 'quiz' }}
                        </mat-icon>
                        <span>
                          {{ openIdeologyId() === item.ideology.id ? 'Hide Criteria Questions' : 'Inspect ' + item.ideology.criteria.length + ' Question Criteria' }}
                        </span>
                      </button>

                      @if (openIdeologyId() === item.ideology.id) {
                        <div class="mt-3 pt-3 border-t border-hairline space-y-2">
                          @for (crit of ideologyCriteria(item.ideology); track crit.questionId) {
                            <div class="rounded-lg bg-canvas border border-hairline p-2.5 text-xs space-y-1">
                              <div class="font-mono text-[11px] text-ink-faint flex flex-wrap items-center gap-1.5">
                                <span class="font-semibold nha-tint-text" [style.--c]="axisColor(crit.axisId)">{{ crit.axisName }}</span>
                                <span>· {{ crit.questionId }}</span>
                              </div>
                              <div class="font-semibold text-ink">{{ crit.prompt }}</div>
                              <div class="text-ink-muted">
                                <span class="font-semibold text-ink">Expected:</span> {{ crit.exactLabels.join(' OR ') }}
                              </div>
                              @if (crit.closeLabels.length > 0) {
                                <div class="text-ink-faint">
                                  <span class="font-semibold">Close:</span> {{ crit.closeLabels.join(' / ') }}
                                </div>
                              }
                            </div>
                          }
                        </div>
                      }
                    </div>
                  </div>
                </article>
              }
            </div>

            @if (visibleIdeologies().length < filteredIdeologies().length) {
              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  class="h-10 px-5 rounded-xl border border-hairline bg-paper text-xs font-display font-semibold text-ink hover:bg-sand transition-colors cursor-pointer"
                  (click)="showMoreIdeologies()"
                >
                  Show 24 More ({{ filteredIdeologies().length - visibleIdeologies().length }} remaining)
                </button>
                <button
                  type="button"
                  class="h-10 px-4 rounded-xl text-xs font-display font-semibold text-ink-muted hover:text-ink transition-colors cursor-pointer"
                  (click)="ideologyLimit.set(filteredIdeologies().length)"
                >
                  Show All ({{ filteredIdeologies().length }})
                </button>
              </div>
            }
          }
        </div>
      </ng-template>
    </app-horizontal-deck>
  `,
})
export class DataPage {
  private readonly store = inject(QuizStore);

  readonly activeSlide = signal(0);
  readonly chapterFilter = signal<'All' | AxisChapter>('All');
  readonly valueChapterFilter = signal<'All' | AxisChapter>('All');
  readonly ideologyChapterFilter = signal<'All' | AxisChapter>('All');
  readonly familyFilter = signal<string>('All');
  readonly ideologySort = signal<'default' | 'match'>('default');
  readonly openValueId = signal<string | null>(null);
  readonly openIdeologyId = signal<string | null>(null);
  readonly showOnlyMatchedValues = signal(false);
  readonly valueLimit = signal(24);
  readonly ideologyLimit = signal(24);

  readonly valueSearch = new FormControl('', {nonNullable: true});
  private readonly valueSearchTerm = toSignal(this.valueSearch.valueChanges, {initialValue: ''});

  readonly ideologySearch = new FormControl('', {nonNullable: true});
  private readonly ideologySearchTerm = toSignal(this.ideologySearch.valueChanges, {initialValue: ''});

  readonly catColors = CATEGORY_COLORS;
  readonly chapters = AXIS_CHAPTERS;
  readonly values = VALUE_RULES;
  readonly ideologies = IDEOLOGIES;
  readonly families = [...new Set(IDEOLOGIES.map((i) => i.family))];

  readonly hasLatestResult = computed(() => this.store.currentResult() !== null);

  readonly matchedValueIds = computed(() => {
    const res = this.store.currentResult();
    if (!res) return new Set<string>();
    return new Set(evaluateDerivedValues(res).map((m) => m.rule.id));
  });

  readonly filteredAxes = computed(() => {
    const ch = this.chapterFilter();
    if (ch === 'All') return AXES;
    return AXES.filter((a) => a.chapter === ch);
  });

  readonly filteredValues = computed(() => {
    const onlyMatched = this.showOnlyMatchedValues();
    const matched = this.matchedValueIds();
    const ch = this.valueChapterFilter();
    const q = this.valueSearchTerm().trim().toLowerCase();

    return this.values.filter((v) => {
      if (onlyMatched && !matched.has(v.id)) return false;
      if (ch !== 'All' && v.chapter !== ch) return false;
      if (q) {
        const axesText = v.axisRefs.map((id) => AXIS_MAP[id].name).join(' ');
        const haystack = `${v.name} ${v.summary} ${v.chapter} ${axesText}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  });

  readonly visibleValues = computed(() =>
    this.filteredValues().slice(0, this.valueLimit()),
  );

  readonly visibleFamilies = computed(() => {
    const ch = this.ideologyChapterFilter();
    if (ch === 'All') return this.families;
    return [...new Set(IDEOLOGIES.filter((i) => i.chapter === ch).map((i) => i.family))];
  });

  readonly filteredIdeologies = computed(() => {
    const res = this.store.currentResult();
    const matchLookup = new Map<string, {similarity: number; exactMatches: number; evaluatedQuestions: number}>();
    if (res) {
      for (const m of matchIdeologies(res)) {
        matchLookup.set(m.ideology.id, {
          similarity: m.similarity,
          exactMatches: m.exactMatches,
          evaluatedQuestions: m.evaluatedQuestions,
        });
      }
    }

    const ch = this.ideologyChapterFilter();
    const fam = this.familyFilter();
    const q = this.ideologySearchTerm().trim().toLowerCase();

    const items = IDEOLOGIES.filter((idg) => {
      if (ch !== 'All' && idg.chapter !== ch) return false;
      if (fam !== 'All' && idg.family !== fam) return false;
      if (q) {
        const critText = idg.criteria.map((c) => c.questionId).join(' ');
        const haystack = `${idg.name} ${idg.family} ${idg.chapter} ${idg.summary} ${critText}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).map((ideology) => {
      const m = matchLookup.get(ideology.id);
      return {
        ideology,
        similarity: m ? m.similarity : null,
        exactMatches: m ? m.exactMatches : 0,
        evaluatedQuestions: m ? m.evaluatedQuestions : 0,
      };
    });

    if (this.ideologySort() === 'match' && res) {
      return [...items].sort((a, b) => (b.similarity ?? 0) - (a.similarity ?? 0));
    }
    return items;
  });

  readonly visibleIdeologies = computed(() =>
    this.filteredIdeologies().slice(0, this.ideologyLimit()),
  );

  setValueChapter(ch: 'All' | AxisChapter): void {
    this.valueChapterFilter.set(ch);
    this.valueLimit.set(24);
  }

  toggleMatchedOnlyValues(): void {
    this.showOnlyMatchedValues.update((v) => !v);
    this.valueLimit.set(24);
  }

  showMoreValues(): void {
    this.valueLimit.update((n) => n + 24);
  }

  setIdeologyChapter(ch: 'All' | AxisChapter): void {
    this.ideologyChapterFilter.set(ch);
    this.familyFilter.set('All');
    this.ideologyLimit.set(24);
  }

  onFamilySelect(event: Event): void {
    const val = (event.target as HTMLSelectElement).value || 'All';
    this.familyFilter.set(val);
    this.ideologyLimit.set(24);
  }

  showMoreIdeologies(): void {
    this.ideologyLimit.update((n) => n + 24);
  }

  toggleValue(id: string): void {
    this.openValueId.update((curr) => (curr === id ? null : id));
  }

  toggleIdeology(id: string): void {
    this.openIdeologyId.update((curr) => (curr === id ? null : id));
  }

  ruleConditions(rule: ValueRule) {
    return rule.conditions
      .map((cond) => {
        const q = QUESTION_MAP[cond.questionId];
        if (!q) return null;
        return {
          questionId: q.id,
          axisName: AXIS_MAP[q.axisId].name,
          prompt: q.prompt,
          optionLabels: cond.optionIds
            .map((optId) => q.options.find((o) => o.id === optId)?.label ?? optId),
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }

  ideologyCriteria(ideology: IdeologyDef) {
    return ideology.criteria
      .map((crit) => {
        const q = QUESTION_MAP[crit.questionId];
        if (!q) return null;
        return {
          questionId: q.id,
          axisId: q.axisId,
          axisName: AXIS_MAP[q.axisId].name,
          prompt: q.prompt,
          exactLabels: crit.exactOptionIds.map((id) => q.options.find((o) => o.id === id)?.label ?? id),
          closeLabels: (crit.closeOptionIds ?? []).map((id) => q.options.find((o) => o.id === id)?.label ?? id),
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }

  chapterColor(chapter: AxisChapter): string {
    return getGroupColor(chapter);
  }

  chapterIcon(chapter: AxisChapter): string {
    return getGroupIcon(chapter);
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

  axisIcon(id: AxisId): string {
    return AXIS_ICON_MAP[id];
  }
}

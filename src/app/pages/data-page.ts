import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {CustomSelect, SelectOption} from '../components/custom-select';
import {EmblemIcon} from '../components/emblem-icon';
import {DeckSlide, HorizontalDeck} from '../components/horizontal-deck';
import {ATOMS, ATOM_MAP} from '../data/atoms';
import {AXES, AXIS_GROUPS, AXIS_MAP} from '../data/axes';
import {EmblemSpec, getAtomEmblem, getIdeologyEmblem, getValueEmblem} from '../data/emblems';
import {IDEOLOGIES, IDEOLOGY_FAMILIES} from '../data/ideologies';
import {
  AXIS_ICON_MAP,
  CATEGORY_COLORS,
  getAccentStripe,
  getAtomColor,
  getAxisColor,
  getGroupColor,
  getGroupIcon,
  getIdeologyColor,
  getPoleColor,
  getValueColor,
} from '../data/palette';
import {AtomDef, AxisGroup, AxisId, IdeologyDef, ValueCondition, ValueRule} from '../data/models';
import {QUESTION_MAP} from '../data/questions';
import {VALUE_RULES} from '../data/values';
import {QuizStore} from '../services/quiz-store';
import {
  doesIdeologyBelongToCategory,
  doesIdeologyBelongToFamily,
  doesValueBelongToCategory,
  evaluateAtoms,
  evaluateDerivedValues,
  matchIdeologies,
  resolveIdeologyContext,
  resolveValueContext,
} from '../services/scoring';

@Component({
  selector: 'app-data-page',
  imports: [ReactiveFormsModule, MatIconModule, HorizontalDeck, DeckSlide, CustomSelect, EmblemIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Minimal B&W Header Band -->
    <section class="bg-hero text-hero-ink border-b border-hairline">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-hero-ink leading-tight">
          Data
        </h1>
        <p class="mt-2 text-sm sm:text-base text-hero-muted leading-relaxed max-w-2xl">
          Complete reference for axes, starter atoms, unified particle values, and ideologies defined strictly by concrete question answers.
        </p>
      </div>
    </section>

    <app-horizontal-deck
      [(activeIndex)]="activeSlide"
      [showTabs]="true"
      ariaLabel="Data reference sections"
    >
      <!-- Slide 1: Axes -->
      <ng-template appDeckSlide="Axes" [badge]="axesCount" [accentColor]="catColors.axes">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <div class="flex flex-wrap items-center gap-2.5 mb-7">
            <app-custom-select
              [options]="groupOptions"
              [multiple]="true"
              [values]="chapterFilter()"
              (valuesChange)="setAxisChapter($event)"
              ariaLabel="Filter axes by group"
              placeholder="All Groups"
              [tintSelected]="true"
            />

            <app-custom-select
              [options]="disciplineOptions()"
              [multiple]="true"
              [values]="disciplineFilter()"
              (valuesChange)="setDisciplineFilter($event)"
              ariaLabel="Filter axes by discipline"
              placeholder="All Disciplines"
              [searchable]="true"
              searchPlaceholder="Search disciplines..."
            />
          </div>

          @if (filteredAxes().length === 0) {
            <div class="nha-card rounded-2xl p-8 text-center text-sm text-ink-muted">
              No Axes match your filter.
            </div>
          } @else {
            <div class="grid grid-cols-1 gap-4">
              @for (axis of filteredAxes(); track axis.id) {
                <article class="nha-card rounded-2xl overflow-hidden" [style.--c]="axisColor(axis.id)">
                  <div class="h-1.5 w-full" [style.background-color]="axisColor(axis.id)" aria-hidden="true"></div>
                  <div class="p-5 sm:p-6 space-y-4">
                    <div class="flex items-start gap-3">
                      <span
                        class="w-9 h-9 rounded-full ring-2 ring-white/90 dark:ring-black/50 shadow-2xs flex items-center justify-center text-white shrink-0"
                        [style.background-color]="axisColor(axis.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">
                          {{ axisIcon(axis.id) }}
                        </mat-icon>
                      </span>
                      <div class="min-w-0 flex-1 space-y-1.5">
                        <h2 class="font-display text-xl sm:text-2xl font-bold text-ink leading-snug">{{ axis.name }}</h2>
                        <p class="text-sm text-ink-muted leading-relaxed max-w-3xl">
                          {{ axis.scopeNote }}
                        </p>
                      </div>
                    </div>

                    <div class="nha-meta pt-3 border-t border-hairline flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span class="text-ink-faint">ID:</span>
                      <span class="text-ink">{{ axis.id }}</span>
                      <span class="text-ink-faint">·</span>
                      <span class="text-ink-faint">Axis:</span>
                      <span class="font-semibold nha-tint-text" [style.--c]="axisColor(axis.id)">{{ axis.index }}</span>
                      <span class="text-ink-faint">·</span>
                      <span class="text-ink-faint">Group:</span>
                      <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(axis.chapter)">{{ axis.chapter }}</span>
                      <span class="text-ink-faint">·</span>
                      <span class="text-ink-faint">Discipline:</span>
                      <span class="text-ink">{{ axis.discipline }}</span>
                      <span class="text-ink-faint">·</span>
                      <span class="text-ink-faint">Questions:</span>
                      <span class="text-ink">{{ axisQuestionCount(axis.id) }}</span>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div
                        class="rounded-xl p-4 nha-tint-card"
                        [style.--c]="poleColor(axis.id, 'a')"
                      >
                        <div class="nha-meta font-semibold nha-tint-text mb-1">Left pole · 0</div>
                        <h3 class="font-display text-base font-bold text-ink">{{ axis.poleA.term }}</h3>
                        <p class="text-sm text-ink-2 leading-relaxed mt-1">{{ axis.poleA.summary }}</p>
                      </div>
                      <div
                        class="rounded-xl p-4 nha-tint-card"
                        [style.--c]="poleColor(axis.id, 'b')"
                      >
                        <div class="nha-meta font-semibold nha-tint-text mb-1">Right pole · 100</div>
                        <h3 class="font-display text-base font-bold text-ink">{{ axis.poleB.term }}</h3>
                        <p class="text-sm text-ink-2 leading-relaxed mt-1">{{ axis.poleB.summary }}</p>
                      </div>
                    </div>
                  </div>
                </article>
              }
            </div>
          }
        </div>
      </ng-template>

      <!-- Slide 2: Atoms -->
      <ng-template appDeckSlide="Atoms" [badge]="atoms.length" [accentColor]="catColors.groups">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
          <p class="text-sm text-ink-muted leading-relaxed max-w-2xl">
            Canonical starter units grounded in exact answer conditions with explicit incompatibility and synthesis links that compose Values and Ideologies.
          </p>

          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-2.5">
              <div class="relative flex-1 min-w-[210px]">
                <mat-icon
                  translate="no"
                  class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                >search</mat-icon>
                <input
                  type="search"
                  [formControl]="atomSearch"
                  placeholder="Search Atoms by name, ID, relation, axis, or summary..."
                  aria-label="Search Atoms"
                  class="nha-input w-full pl-9 pr-3"
                />
              </div>

              <app-custom-select
                [options]="groupOptions"
                [multiple]="true"
                [values]="atomChapterFilter()"
                (valuesChange)="setAtomChapterFromSelect($event)"
                ariaLabel="Filter atoms by group"
                placeholder="All Groups"
                [tintSelected]="true"
              />

              <app-custom-select
                [options]="atomAxisOptions()"
                [multiple]="true"
                [values]="atomAxisFilter()"
                (valuesChange)="setAtomAxisFilter($event)"
                ariaLabel="Filter atoms by axis"
                placeholder="All Axes"
                [searchable]="true"
                searchPlaceholder="Search axes..."
                [tintSelected]="true"
              />
            </div>

            @if (matchedAtomIds().size > 0) {
              <div>
                <button
                  type="button"
                  class="nha-btn nha-btn-sm"
                  [class]="showOnlyMatchedAtoms()
                    ? 'bg-cat-groups text-paper'
                    : 'bg-cat-groups-soft text-cat-groups hover:opacity-90'"
                  [attr.aria-pressed]="showOnlyMatchedAtoms()"
                  (click)="toggleMatchedOnlyAtoms()"
                >
                  Matched in Latest Run
                </button>
              </div>
            }
          </div>

          @if (visibleAtoms().length === 0) {
            <div class="nha-card rounded-2xl p-8 text-center text-sm text-ink-muted">
              No Atoms match your search or filter.
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (atom of visibleAtoms(); track atom.id) {
                <article class="nha-card rounded-2xl overflow-hidden flex flex-col" [style.--c]="atomColor(atom.id)">
                  <div class="h-2 w-full" [style.background]="stripe(atom.id, atomColor(atom.id))" aria-hidden="true"></div>
                  <div class="p-5 space-y-4">
                    <div class="flex items-start gap-3.5">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                        <app-emblem-icon
                          [emblem]="atomEmblem(atom.id)"
                          [size]="40"
                          [titleText]="atomEmblem(atom.id).title + ' (' + atomEmblem(atom.id).origin + ')'"
                        />
                      </div>
                      <div class="min-w-0 flex-1 space-y-2">
                        <div class="flex flex-wrap items-start justify-between gap-2">
                          <h2 class="font-display text-base font-bold text-ink leading-snug">{{ atom.name }}</h2>
                          @if (matchedAtomIds().has(atom.id)) {
                            <span
                              class="inline-flex items-center gap-1 nha-meta font-semibold px-2 py-0.5 rounded-md nha-tint-chip shrink-0"
                              [style.--c]="atomColor(atom.id)"
                            >
                              <mat-icon translate="no" class="notranslate text-[14px]! w-3.5! h-3.5! leading-3.5!">check_circle</mat-icon>
                              <span>Matched</span>
                            </span>
                          }
                        </div>
                        <p class="text-sm text-ink-muted leading-relaxed">{{ atom.summary }}</p>
                      </div>
                    </div>

                    <div class="nha-meta pt-3 border-t border-hairline space-y-1.5">
                      <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span class="text-ink-faint">ID:</span>
                        <span class="text-ink">{{ atom.id }}</span>
                        <span class="text-ink-faint">·</span>
                        <span class="text-ink-faint">Group:</span>
                        <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(atom.chapter)">{{ atom.chapter }}</span>
                        <span class="text-ink-faint">·</span>
                        <span class="text-ink-faint">Axes:</span>
                        @for (refId of atom.axisRefs; track refId; let last = $last) {
                          <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                        }
                      </div>

                      @if (atom.incompatibleWith && atom.incompatibleWith.length > 0) {
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="text-ink-faint">Incompatible:</span>
                          @for (relId of atom.incompatibleWith; track relId) {
                            <span
                              class="font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                              [style.--c]="atomColor(relId)"
                            >
                              {{ atomName(relId) }}
                            </span>
                          }
                        </div>
                      }

                      @if (atom.synthesizes && atom.synthesizes.length > 0) {
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="text-ink-faint">Synthesizes:</span>
                          @for (relId of atom.synthesizes; track relId) {
                            <span
                              class="font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                              [style.--c]="atomColor(relId)"
                            >
                              {{ atomName(relId) }}
                            </span>
                          }
                        </div>
                      }
                    </div>

                    <div class="flex items-center">
                      <button
                        type="button"
                        class="inline-flex items-center gap-1 text-xs font-display font-semibold nha-tint-text hover:underline cursor-pointer"
                        [style.--c]="atomColor(atom.id)"
                        [attr.aria-expanded]="openAtomId() === atom.id"
                        (click)="toggleAtom(atom.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">
                          {{ openAtomId() === atom.id ? 'expand_less' : 'visibility' }}
                        </mat-icon>
                        <span>{{ openAtomId() === atom.id ? 'Hide Trigger Answers' : 'Show Trigger Answers' }}</span>
                      </button>
                    </div>

                    @if (openAtomId() === atom.id) {
                      <div class="pt-3 border-t border-hairline space-y-2.5 w-full">
                        @for (cond of conditionDetails(atom.conditions); track cond.questionId) {
                          <div class="rounded-xl bg-canvas p-3.5 text-xs space-y-1.5 w-full">
                            <div class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                              <span>{{ cond.questionId }}</span>
                              <span class="text-ink-faint">·</span>
                              <span class="font-semibold nha-tint-text" [style.--c]="axisColor(cond.axisId)">{{ cond.axisName }}</span>
                              <span class="text-ink-faint">·</span>
                              <span>{{ cond.discipline }}</span>
                              <span class="text-ink-faint">·</span>
                              <span>Tier {{ cond.tier }}</span>
                            </div>
                            <div class="font-semibold text-ink">{{ cond.prompt }}</div>
                            <ul class="space-y-1 text-ink-muted pl-4 list-disc">
                              @for (optLabel of cond.optionLabels; track optLabel) {
                                <li>{{ optLabel }}</li>
                              }
                            </ul>
                          </div>
                        }
                      </div>
                    }
                  </div>
                </article>
              }
            </div>

            @if (visibleAtoms().length < filteredAtoms().length) {
              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  class="nha-btn nha-btn-sm nha-btn-secondary"
                  (click)="showMoreAtoms()"
                >
                  Show 24 More ({{ filteredAtoms().length - visibleAtoms().length }} remaining)
                </button>
                <button
                  type="button"
                  class="nha-btn nha-btn-sm text-ink-muted hover:text-ink bg-transparent"
                  (click)="atomLimit.set(filteredAtoms().length)"
                >
                  Show All ({{ filteredAtoms().length }})
                </button>
              </div>
            }
          }
        </div>
      </ng-template>

      <!-- Slide 3: Values -->
      <ng-template appDeckSlide="Values" [badge]="values.length" [accentColor]="catColors.values">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
          <p class="text-sm text-ink-muted leading-relaxed max-w-2xl">
            Unified Values formed from single Atoms or cross-axis Atom Particles, evaluated strictly from explicit quiz answers.
          </p>

          <!-- Search + Group Dropdown + Axis Dropdown + Matched Toggle -->
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-2.5">
              <div class="relative flex-1 min-w-[210px]">
                <mat-icon
                  translate="no"
                  class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]! text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                >search</mat-icon>
                <input
                  type="search"
                  [formControl]="valueSearch"
                  placeholder="Search Values by name, ID, atom, axis, or summary..."
                  aria-label="Search Values"
                  class="nha-input w-full pl-9 pr-3"
                />
              </div>

              <app-custom-select
                [options]="groupOptions"
                [multiple]="true"
                [values]="valueChapterFilter()"
                (valuesChange)="setValueChapterFromSelect($event)"
                ariaLabel="Filter values by group"
                placeholder="All Groups"
                [tintSelected]="true"
              />

              <app-custom-select
                [options]="valueAxisOptions()"
                [multiple]="true"
                [values]="valueAxisFilter()"
                (valuesChange)="setValueAxisFilter($event)"
                ariaLabel="Filter values by axis"
                placeholder="All Axes"
                [searchable]="true"
                searchPlaceholder="Search axes..."
                [tintSelected]="true"
              />
            </div>

            @if (matchedValueIds().size > 0) {
              <div>
                <button
                  type="button"
                  class="nha-btn nha-btn-sm"
                  [class]="showOnlyMatchedValues()
                    ? 'bg-cat-values text-paper'
                    : 'bg-cat-values-soft text-cat-values hover:opacity-90'"
                  [attr.aria-pressed]="showOnlyMatchedValues()"
                  (click)="toggleMatchedOnlyValues()"
                >
                  Matched in Latest Run
                </button>
              </div>
            }
          </div>

          @if (visibleValues().length === 0) {
            <div class="nha-card rounded-2xl p-8 text-center text-sm text-ink-muted">
              No Values match your search or filter.
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (item of visibleValues(); track item.rule.id) {
                <article class="nha-card rounded-2xl overflow-hidden flex flex-col" [style.--c]="valueColor(item.rule.id)">
                  <div class="h-2 w-full" [style.background]="stripe(item.rule.id, valueColor(item.rule.id))" aria-hidden="true"></div>
                  <div class="p-5 space-y-4">
                    <div class="flex items-start gap-3.5">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                        <app-emblem-icon
                          [emblem]="valueEmblem(item.rule.id)"
                          [size]="40"
                          [titleText]="valueEmblem(item.rule.id).title + ' (' + valueEmblem(item.rule.id).origin + ')'"
                        />
                      </div>
                      <div class="min-w-0 flex-1 space-y-2">
                        <div class="flex flex-wrap items-start justify-between gap-2">
                          <h2 class="font-display text-base font-bold text-ink leading-snug">{{ item.ctx.name }}</h2>
                          @if (matchedValueIds().has(item.rule.id)) {
                            <span
                              class="inline-flex items-center gap-1 nha-meta font-semibold px-2 py-0.5 rounded-md nha-tint-chip shrink-0"
                              [style.--c]="valueColor(item.rule.id)"
                            >
                              <mat-icon translate="no" class="notranslate text-[14px]! w-3.5! h-3.5! leading-3.5!">check_circle</mat-icon>
                              <span>Matched</span>
                            </span>
                          }
                        </div>
                        <p class="text-sm text-ink-muted leading-relaxed">{{ item.ctx.summary }}</p>
                      </div>
                    </div>

                    <div class="nha-meta pt-3 border-t border-hairline space-y-1.5">
                      <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span class="text-ink-faint">ID:</span>
                        <span class="text-ink">{{ item.rule.id }}</span>
                        <span class="text-ink-faint">·</span>
                        <span class="text-ink-faint">Group:</span>
                        <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(item.ctx.category)">{{ item.ctx.category }}</span>
                        @if (valueSecondaryCategories(item.rule, item.ctx.category).length > 0) {
                          <span class="text-ink-faint">·</span>
                          <span class="text-ink-faint">Also in:</span>
                          @for (extraCat of valueSecondaryCategories(item.rule, item.ctx.category); track extraCat; let last = $last) {
                            <span class="font-medium nha-tint-text" [style.--c]="chapterColor(extraCat)">{{ extraCat }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                          }
                        }
                      </div>
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-ink-faint">Atoms:</span>
                        @for (atomId of item.rule.atomIds; track atomId) {
                          <span
                            class="font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                            [style.--c]="atomColor(atomId)"
                          >
                            {{ atomName(atomId) }}
                          </span>
                        }
                      </div>
                      <div class="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                        <span class="text-ink-faint">Axes:</span>
                        @for (refId of item.rule.axisRefs; track refId; let last = $last) {
                          <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                        }
                      </div>
                    </div>

                    <div class="flex items-center">
                      <button
                        type="button"
                        class="inline-flex items-center gap-1 text-xs font-display font-semibold nha-tint-text hover:underline cursor-pointer"
                        [style.--c]="valueColor(item.rule.id)"
                        [attr.aria-expanded]="openValueId() === item.rule.id"
                        (click)="toggleValue(item.rule.id)"
                      >
                        <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]!">
                          {{ openValueId() === item.rule.id ? 'expand_less' : 'visibility' }}
                        </mat-icon>
                        <span>{{ openValueId() === item.rule.id ? 'Hide Trigger Answers' : 'Show Trigger Answers' }}</span>
                      </button>
                    </div>

                    @if (openValueId() === item.rule.id) {
                      <div class="pt-3 border-t border-hairline space-y-2.5 w-full">
                        @for (cond of conditionDetails(item.rule.conditions); track cond.questionId) {
                          <div class="rounded-xl bg-canvas p-3.5 text-xs space-y-1.5 w-full">
                            <div class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                              <span>{{ cond.questionId }}</span>
                              <span class="text-ink-faint">·</span>
                              <span class="font-semibold nha-tint-text" [style.--c]="axisColor(cond.axisId)">{{ cond.axisName }}</span>
                              <span class="text-ink-faint">·</span>
                              <span>{{ cond.discipline }}</span>
                              <span class="text-ink-faint">·</span>
                              <span>Tier {{ cond.tier }}</span>
                            </div>
                            <div class="font-semibold text-ink">{{ cond.prompt }}</div>
                            <ul class="space-y-1 text-ink-muted pl-4 list-disc">
                              @for (optLabel of cond.optionLabels; track optLabel) {
                                <li>{{ optLabel }}</li>
                              }
                            </ul>
                          </div>
                        }
                      </div>
                    }
                  </div>
                </article>
              }
            </div>

            @if (visibleValues().length < filteredValues().length) {
              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  class="nha-btn nha-btn-sm nha-btn-secondary"
                  (click)="showMoreValues()"
                >
                  Show 24 More ({{ filteredValues().length - visibleValues().length }} remaining)
                </button>
                <button
                  type="button"
                  class="nha-btn nha-btn-sm text-ink-muted hover:text-ink bg-transparent"
                  (click)="valueLimit.set(filteredValues().length)"
                >
                  Show All ({{ filteredValues().length }})
                </button>
              </div>
            }
          }
        </div>
      </ng-template>

      <!-- Slide 4: Ideologies -->
      <ng-template appDeckSlide="Ideologies" [badge]="ideologies.length" [accentColor]="catColors.ideologies">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-5">
          <p class="text-sm text-ink-muted leading-relaxed max-w-2xl">
            Ideology particle complexes built from compatible Atoms and scored directly against explicit question answers.
          </p>

          <!-- Search + Group Dropdown + Family Dropdown + Axis Dropdown + Closest Toggle -->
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
                  placeholder="Search Ideologies by name, ID, family, atom, axis, or question..."
                  aria-label="Search Ideologies"
                  class="nha-input w-full pl-9 pr-3"
                />
              </div>

              <app-custom-select
                [options]="groupOptions"
                [multiple]="true"
                [values]="ideologyChapterFilter()"
                (valuesChange)="setIdeologyChapterFromSelect($event)"
                ariaLabel="Filter ideologies by group"
                placeholder="All Groups"
                [tintSelected]="true"
              />

              <app-custom-select
                [options]="familyOptions()"
                [multiple]="true"
                [values]="familyFilter()"
                (valuesChange)="setFamilyFilter($event)"
                ariaLabel="Filter ideologies by family"
                placeholder="All Families"
                [searchable]="true"
                searchPlaceholder="Search families..."
              />

              <app-custom-select
                [options]="ideologyAxisOptions()"
                [multiple]="true"
                [values]="ideologyAxisFilter()"
                (valuesChange)="setIdeologyAxisFilter($event)"
                ariaLabel="Filter ideologies by axis"
                placeholder="All Axes"
                [searchable]="true"
                searchPlaceholder="Search axes..."
                [tintSelected]="true"
              />
            </div>

            @if (hasLatestResult()) {
              <div>
                <button
                  type="button"
                  class="nha-btn nha-btn-sm"
                  [class]="ideologySort() === 'match'
                    ? 'bg-cat-ideologies text-paper'
                    : 'bg-cat-ideologies-soft text-cat-ideologies hover:opacity-90'"
                  [attr.aria-pressed]="ideologySort() === 'match'"
                  (click)="toggleIdeologySort()"
                >
                  Closest to My Run
                </button>
              </div>
            }
          </div>

          @if (visibleIdeologies().length === 0) {
            <div class="nha-card rounded-2xl p-8 text-center text-sm text-ink-muted">
              No Ideologies match your search or filter.
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (item of visibleIdeologies(); track item.ideology.id) {
                <article class="nha-card rounded-2xl overflow-hidden flex flex-col" [style.--c]="ideologyColor(item.ideology.id)">
                  <div class="h-2 w-full" [style.background]="stripe(item.ideology.id, ideologyColor(item.ideology.id))" aria-hidden="true"></div>
                  <div class="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div class="space-y-3">
                      <div class="flex items-start gap-3.5">
                        <div class="w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                          <app-emblem-icon
                            [emblem]="ideologyEmblem(item.ideology.id)"
                            [size]="40"
                            [titleText]="ideologyEmblem(item.ideology.id).title + ' (' + ideologyEmblem(item.ideology.id).origin + ')'"
                          />
                        </div>
                        <div class="min-w-0 flex-1 space-y-2">
                          <div class="flex flex-wrap items-start justify-between gap-3">
                            <h2 class="font-display text-lg font-bold text-ink leading-snug min-w-0 flex-1">{{ item.ctx.name }}</h2>
                            @if (ideologySort() === 'match' && item.similarity !== null) {
                              <div class="text-right tabular-nums shrink-0">
                                <div class="font-display text-xl font-bold nha-tint-text">{{ item.similarity }}%</div>
                                <div class="nha-meta">{{ item.exactMatches }}/{{ item.evaluatedQuestions }} Q</div>
                              </div>
                            }
                          </div>
                          <p class="text-sm text-ink-muted leading-relaxed">{{ item.ctx.summary }}</p>
                        </div>
                      </div>

                      <div class="nha-meta pt-3 border-t border-hairline space-y-1.5">
                        <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span class="text-ink-faint">ID:</span>
                          <span class="text-ink">{{ item.ideology.id }}</span>
                          <span class="text-ink-faint">·</span>
                          <span class="text-ink-faint">Group:</span>
                          <span class="font-semibold nha-tint-text" [style.--c]="chapterColor(item.ctx.category)">{{ item.ctx.category }}</span>
                          @if (ideologySecondaryCategories(item.ideology, item.ctx.category).length > 0) {
                            <span class="text-ink-faint">·</span>
                            <span class="text-ink-faint">Also in:</span>
                            @for (extraCat of ideologySecondaryCategories(item.ideology, item.ctx.category); track extraCat; let last = $last) {
                              <span class="font-medium nha-tint-text" [style.--c]="chapterColor(extraCat)">{{ extraCat }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                            }
                          }
                        </div>
                        <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span class="text-ink-faint">Family:</span>
                          <span class="font-semibold nha-tint-text">{{ item.ctx.family }}</span>
                          @if (ideologySecondaryFamilies(item.ideology, item.ctx.family).length > 0) {
                            <span class="text-ink-faint">·</span>
                            <span class="text-ink">{{ ideologySecondaryFamilies(item.ideology, item.ctx.family).join(', ') }}</span>
                          }
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="text-ink-faint">Atoms:</span>
                          @for (atomId of item.ideology.atomIds; track atomId) {
                            <span
                              class="font-display font-semibold px-2 py-0.5 rounded-md nha-tint-chip"
                              [style.--c]="atomColor(atomId)"
                            >
                              {{ atomName(atomId) }}
                            </span>
                          }
                        </div>
                        <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span class="text-ink-faint">Criteria:</span>
                          <span class="text-ink">{{ item.ideology.criteria.length }} questions ({{ ideologyAxisIds(item.ideology).length }} axes)</span>
                        </div>
                        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                          <span class="text-ink-faint">Axes:</span>
                          @for (refId of ideologyAxisIds(item.ideology); track refId; let last = $last) {
                            <span class="font-medium nha-tint-text" [style.--c]="axisColor(refId)">{{ axisName(refId) }}</span>@if (!last) {<span class="text-ink-faint">,</span>}
                          }
                        </div>
                      </div>
                    </div>

                    <div class="w-full">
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
                        <div class="mt-3 pt-3 border-t border-hairline space-y-2 w-full">
                          @for (crit of ideologyCriteria(item.ideology); track crit.questionId) {
                            <div class="rounded-xl bg-canvas p-3 text-xs space-y-1 w-full">
                              <div class="nha-meta flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                <span class="font-semibold nha-tint-text" [style.--c]="axisColor(crit.axisId)">{{ crit.axisName }}</span>
                                <span class="text-ink-faint">·</span>
                                <span>{{ crit.discipline }}</span>
                                <span class="text-ink-faint">·</span>
                                <span>{{ crit.questionId }}</span>
                                <span class="text-ink-faint">·</span>
                                <span>Tier {{ crit.tier }}</span>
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
                  class="nha-btn nha-btn-sm nha-btn-secondary"
                  (click)="showMoreIdeologies()"
                >
                  Show 24 More ({{ filteredIdeologies().length - visibleIdeologies().length }} remaining)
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
        </div>
      </ng-template>
    </app-horizontal-deck>
  `,
})
export class DataPage {
  private readonly store = inject(QuizStore);

  readonly activeSlide = signal(0);
  readonly chapterFilter = signal<readonly AxisGroup[]>([]);
  readonly disciplineFilter = signal<readonly string[]>([]);
  readonly atomChapterFilter = signal<readonly AxisGroup[]>([]);
  readonly atomAxisFilter = signal<readonly string[]>([]);
  readonly valueChapterFilter = signal<readonly AxisGroup[]>([]);
  readonly valueAxisFilter = signal<readonly string[]>([]);
  readonly ideologyChapterFilter = signal<readonly AxisGroup[]>([]);
  readonly familyFilter = signal<readonly string[]>([]);
  readonly ideologyAxisFilter = signal<readonly string[]>([]);
  readonly ideologySort = signal<'default' | 'match'>('default');
  readonly openAtomId = signal<string | null>(null);
  readonly openValueId = signal<string | null>(null);
  readonly openIdeologyId = signal<string | null>(null);
  readonly showOnlyMatchedAtoms = signal(false);
  readonly showOnlyMatchedValues = signal(false);
  readonly atomLimit = signal(24);
  readonly valueLimit = signal(24);
  readonly ideologyLimit = signal(24);

  readonly atomSearch = new FormControl('', {nonNullable: true});
  private readonly atomSearchTerm = toSignal(this.atomSearch.valueChanges, {initialValue: ''});

  readonly valueSearch = new FormControl('', {nonNullable: true});
  private readonly valueSearchTerm = toSignal(this.valueSearch.valueChanges, {initialValue: ''});

  readonly ideologySearch = new FormControl('', {nonNullable: true});
  private readonly ideologySearchTerm = toSignal(this.ideologySearch.valueChanges, {initialValue: ''});

  readonly catColors = CATEGORY_COLORS;
  readonly chapters = AXIS_GROUPS;
  readonly axesCount = AXES.length;
  readonly atoms = ATOMS;
  readonly values = VALUE_RULES;
  readonly ideologies = IDEOLOGIES;
  readonly families = IDEOLOGY_FAMILIES;

  private readonly questionCountsByAxis = new Map<AxisId, number>(
    AXES.map((a) => [a.id, Object.values(QUESTION_MAP).filter((q) => q.axisId === a.id).length]),
  );

  readonly groupOptions: readonly SelectOption[] = [
    {value: 'All', label: 'All Groups'},
    ...AXIS_GROUPS.map((ch) => ({
      value: ch,
      label: ch,
      color: getGroupColor(ch),
      icon: getGroupIcon(ch),
    })),
  ];

  readonly disciplineOptions = computed<readonly SelectOption[]>(() => {
    const chs = this.chapterFilter();
    const list = chs.length === 0 ? AXES : AXES.filter((a) => chs.includes(a.chapter));
    return [
      {value: 'All', label: 'All Disciplines'},
      ...list.map((a) => ({
        value: a.discipline,
        label: a.discipline,
        meta: `${a.chapter} · ${a.name}`,
        group: a.chapter,
        color: getAxisColor(a.id),
      })),
    ];
  });

  readonly atomAxisOptions = computed<readonly SelectOption[]>(() => {
    const chs = this.atomChapterFilter();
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
    const chs = this.valueChapterFilter();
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

  readonly ideologyAxisOptions = computed<readonly SelectOption[]>(() => {
    const chs = this.ideologyChapterFilter();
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

  readonly familyOptions = computed<readonly SelectOption[]>(() => [
    {value: 'All', label: 'All Families'},
    ...this.visibleFamilies().map((fam) => ({
      value: fam,
      label: fam,
    })),
  ]);

  readonly hasLatestResult = computed(() => this.store.currentResult() !== null);

  readonly matchedAtomIds = computed(() => {
    const res = this.store.currentResult();
    if (!res) return new Set<string>();
    return new Set(evaluateAtoms(res).map((m) => m.atom.id));
  });

  readonly matchedValueIds = computed(() => {
    const res = this.store.currentResult();
    if (!res) return new Set<string>();
    return new Set(evaluateDerivedValues(res).map((m) => m.rule.id));
  });

  readonly filteredAxes = computed(() => {
    const chs = this.chapterFilter();
    const discs = this.disciplineFilter();
    return AXES.filter((a) => {
      if (chs.length > 0 && !chs.includes(a.chapter)) return false;
      if (discs.length > 0 && !discs.includes(a.discipline)) return false;
      return true;
    });
  });

  readonly filteredAtoms = computed(() => {
    const onlyMatched = this.showOnlyMatchedAtoms();
    const matched = this.matchedAtomIds();
    const chs = this.atomChapterFilter();
    const axes = this.atomAxisFilter();
    const q = this.atomSearchTerm().trim().toLowerCase();

    return this.atoms.filter((atom: AtomDef) => {
      if (onlyMatched && !matched.has(atom.id)) return false;
      if (chs.length > 0 && !chs.includes(atom.chapter)) return false;
      if (axes.length > 0 && !axes.some((ax) => atom.axisRefs.includes(ax as AxisId))) return false;
      if (q) {
        const axesText = atom.axisRefs.map((id) => AXIS_MAP[id].name).join(' ');
        const qIdsText = atom.conditions.map((c) => c.questionId).join(' ');
        const relIds = [...(atom.incompatibleWith ?? []), ...(atom.synthesizes ?? [])];
        const relText = relIds.map((id) => ATOM_MAP[id]?.name ?? id).join(' ');
        const haystack = `${atom.id} ${atom.name} ${atom.summary} ${atom.chapter} ${axesText} ${qIdsText} ${relText}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  });

  readonly visibleAtoms = computed(() =>
    this.filteredAtoms().slice(0, this.atomLimit()),
  );

  readonly filteredValues = computed(() => {
    const onlyMatched = this.showOnlyMatchedValues();
    const matched = this.matchedValueIds();
    const chs = this.valueChapterFilter();
    const axes = this.valueAxisFilter();
    const q = this.valueSearchTerm().trim().toLowerCase();

    return this.values
      .filter((v) => {
        if (onlyMatched && !matched.has(v.id)) return false;
        if (chs.length > 0 && !chs.some((ch) => doesValueBelongToCategory(v, ch))) return false;
        if (axes.length > 0 && !axes.some((ax) => v.axisRefs.includes(ax as AxisId))) return false;
        if (q) {
          const axesText = v.axisRefs.map((id) => AXIS_MAP[id].name).join(' ');
          const qIdsText = v.conditions.map((c) => c.questionId).join(' ');
          const atomsText = v.atomIds.map((id) => ATOM_MAP[id]?.name ?? id).join(' ');
          const ctxText = v.contexts.map((c) => `${c.category} ${c.name ?? ''} ${c.summary ?? ''}`).join(' ');
          const haystack = `${v.id} ${v.name} ${v.summary} ${v.chapter} ${axesText} ${qIdsText} ${atomsText} ${ctxText}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .map((rule) => ({
        rule,
        ctx: resolveValueContext(rule, chs),
      }));
  });

  readonly visibleValues = computed(() =>
    this.filteredValues().slice(0, this.valueLimit()),
  );

  readonly visibleFamilies = computed(() => {
    const chs = this.ideologyChapterFilter();
    if (chs.length === 0) return this.families;
    const set = new Set<string>();
    for (const idg of IDEOLOGIES) {
      if (!chs.some((ch) => doesIdeologyBelongToCategory(idg, ch))) continue;
      for (const fam of idg.families) {
        set.add(fam);
      }
      for (const ctx of idg.contexts) {
        if (chs.includes(ctx.category) && ctx.family) {
          set.add(ctx.family);
        }
      }
    }
    return [...set].sort();
  });

  readonly ideologyMatchLookup = computed(() => {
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
    return matchLookup;
  });

  readonly filteredIdeologies = computed(() => {
    const matchLookup = this.ideologyMatchLookup();
    const hasRes = this.hasLatestResult();
    const chs = this.ideologyChapterFilter();
    const fams = this.familyFilter();
    const axes = this.ideologyAxisFilter();
    const q = this.ideologySearchTerm().trim().toLowerCase();

    const items = IDEOLOGIES.filter((idg) => {
      if (chs.length > 0 && !chs.some((ch) => doesIdeologyBelongToCategory(idg, ch))) return false;
      if (fams.length > 0 && !fams.some((fam) => doesIdeologyBelongToFamily(idg, fam))) return false;
      const axisIds = this.ideologyAxisIds(idg);
      if (axes.length > 0 && !axes.some((ax) => axisIds.includes(ax as AxisId))) return false;
      if (q) {
        const critText = idg.criteria.map((c) => c.questionId).join(' ');
        const axesText = axisIds.map((id) => AXIS_MAP[id].name).join(' ');
        const atomsText = idg.atomIds.map((id) => ATOM_MAP[id]?.name ?? id).join(' ');
        const ctxText = idg.contexts.map((c) => `${c.category} ${c.family ?? ''} ${c.name ?? ''} ${c.summary ?? ''}`).join(' ');
        const famText = idg.families.join(' ');
        const haystack = `${idg.id} ${idg.name} ${famText} ${idg.chapter} ${idg.summary} ${critText} ${axesText} ${atomsText} ${ctxText}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).map((ideology) => {
      const m = matchLookup.get(ideology.id);
      return {
        ideology,
        ctx: resolveIdeologyContext(ideology, chs),
        similarity: m ? m.similarity : null,
        exactMatches: m ? m.exactMatches : 0,
        evaluatedQuestions: m ? m.evaluatedQuestions : 0,
      };
    });

    if (this.ideologySort() === 'match' && hasRes) {
      return [...items].sort((a, b) => (b.similarity ?? 0) - (a.similarity ?? 0));
    }
    return items;
  });

  readonly visibleIdeologies = computed(() =>
    this.filteredIdeologies().slice(0, this.ideologyLimit()),
  );

  setAxisChapter(vals: readonly string[]): void {
    const chs = vals as readonly AxisGroup[];
    this.chapterFilter.set(chs);
    if (chs.length > 0) {
      const valid = new Set(AXES.filter((a) => chs.includes(a.chapter)).map((a) => a.discipline));
      this.disciplineFilter.update((curr) => curr.filter((d) => valid.has(d)));
    }
  }

  setDisciplineFilter(vals: readonly string[]): void {
    this.disciplineFilter.set(vals);
  }

  setAtomChapterFromSelect(vals: readonly string[]): void {
    const chs = vals as readonly AxisGroup[];
    this.atomChapterFilter.set(chs);
    if (chs.length > 0) {
      const valid = new Set<string>(AXES.filter((a) => chs.includes(a.chapter)).map((a) => a.id));
      this.atomAxisFilter.update((curr) => curr.filter((id) => valid.has(id)));
    }
    this.atomLimit.set(24);
  }

  setAtomAxisFilter(vals: readonly string[]): void {
    this.atomAxisFilter.set(vals);
    this.atomLimit.set(24);
  }

  toggleMatchedOnlyAtoms(): void {
    this.showOnlyMatchedAtoms.update((v) => !v);
    this.atomLimit.set(24);
  }

  showMoreAtoms(): void {
    this.atomLimit.update((n) => n + 24);
  }

  toggleAtom(id: string): void {
    this.openAtomId.update((curr) => (curr === id ? null : id));
  }

  setValueChapterFromSelect(vals: readonly string[]): void {
    const chs = vals as readonly AxisGroup[];
    this.valueChapterFilter.set(chs);
    if (chs.length > 0) {
      const valid = new Set<string>(AXES.filter((a) => chs.includes(a.chapter)).map((a) => a.id));
      this.valueAxisFilter.update((curr) => curr.filter((id) => valid.has(id)));
    }
    this.valueLimit.set(24);
  }

  setValueAxisFilter(vals: readonly string[]): void {
    this.valueAxisFilter.set(vals);
    this.valueLimit.set(24);
  }

  toggleMatchedOnlyValues(): void {
    this.showOnlyMatchedValues.update((v) => !v);
    this.valueLimit.set(24);
  }

  showMoreValues(): void {
    this.valueLimit.update((n) => n + 24);
  }

  toggleIdeologySort(): void {
    this.ideologySort.update((curr) => (curr === 'match' ? 'default' : 'match'));
  }

  setIdeologyChapterFromSelect(vals: readonly string[]): void {
    const chs = vals as readonly AxisGroup[];
    this.ideologyChapterFilter.set(chs);
    if (chs.length > 0) {
      const validAxes = new Set<string>(AXES.filter((a) => chs.includes(a.chapter)).map((a) => a.id));
      const validFamilies = new Set<string>(this.visibleFamilies());
      this.familyFilter.update((curr) => curr.filter((f) => validFamilies.has(f)));
      this.ideologyAxisFilter.update((curr) => curr.filter((id) => validAxes.has(id)));
    }
    this.ideologyLimit.set(24);
  }

  setFamilyFilter(vals: readonly string[]): void {
    this.familyFilter.set(vals);
    this.ideologyLimit.set(24);
  }

  setIdeologyAxisFilter(vals: readonly string[]): void {
    this.ideologyAxisFilter.set(vals);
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

  axisQuestionCount(axisId: AxisId): number {
    return this.questionCountsByAxis.get(axisId) ?? 0;
  }

  valueSecondaryCategories(rule: ValueRule, activeCat: AxisGroup): readonly AxisGroup[] {
    const cats = new Set<AxisGroup>([rule.chapter, ...rule.contexts.map((c) => c.category)]);
    cats.delete(activeCat);
    return [...cats];
  }

  ideologySecondaryCategories(ideology: IdeologyDef, activeCat: AxisGroup): readonly AxisGroup[] {
    const cats = new Set<AxisGroup>([ideology.chapter, ...ideology.contexts.map((c) => c.category)]);
    cats.delete(activeCat);
    return [...cats];
  }

  ideologySecondaryFamilies(ideology: IdeologyDef, activeFam: string): readonly string[] {
    return ideology.families.filter((fam) => fam !== activeFam);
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

  conditionDetails(conditions: readonly ValueCondition[]) {
    return conditions
      .map((cond) => {
        const q = QUESTION_MAP[cond.questionId];
        if (!q) return null;
        const axis = AXIS_MAP[q.axisId];
        return {
          questionId: q.id,
          axisId: q.axisId,
          axisName: axis.name,
          discipline: axis.discipline,
          tier: q.tier,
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
        const axis = AXIS_MAP[q.axisId];
        return {
          questionId: q.id,
          axisId: q.axisId,
          axisName: axis.name,
          discipline: axis.discipline,
          tier: q.tier,
          prompt: q.prompt,
          exactLabels: crit.exactOptionIds.map((id) => q.options.find((o) => o.id === id)?.label ?? id),
          closeLabels: (crit.closeOptionIds ?? []).map((id) => q.options.find((o) => o.id === id)?.label ?? id),
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }

  chapterColor(chapter: AxisGroup): string {
    return getGroupColor(chapter);
  }

  chapterIcon(chapter: AxisGroup): string {
    return getGroupIcon(chapter);
  }

  atomName(id: string): string {
    return ATOM_MAP[id]?.name ?? id;
  }

  readonly stripe = getAccentStripe;

  atomColor(id: string): string {
    return getAtomColor(id);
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

  atomEmblem(id: string): EmblemSpec {
    return getAtomEmblem(id);
  }

  valueEmblem(id: string): EmblemSpec {
    return getValueEmblem(id);
  }

  ideologyEmblem(id: string): EmblemSpec {
    return getIdeologyEmblem(id);
  }

  axisIcon(id: AxisId): string {
    return AXIS_ICON_MAP[id];
  }
}

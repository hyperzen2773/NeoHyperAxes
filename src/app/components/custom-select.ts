import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  model,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {EmblemSpec} from '../data/emblems';
import {EmblemIcon} from './emblem-icon';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly meta?: string;
  readonly metaLines?: readonly string[];
  readonly group?: string;
  readonly filters?: Readonly<Record<string, string | readonly string[]>>;
  readonly color?: string;
  readonly icon?: string;
  readonly emblem?: EmblemSpec;
}

export interface SelectFilterConfig {
  readonly key: string;
  readonly placeholder: string;
  readonly ariaLabel: string;
  readonly options: readonly SelectOption[];
  readonly searchable?: boolean;
  readonly searchPlaceholder?: string;
  readonly tintSelected?: boolean;
  readonly multiple?: boolean;
  /** Parent filter key whose selection scopes options (via opt.group) and resets this filter. */
  readonly dependsOn?: string;
}

let nextPortalSeq = 0;

@Component({
  selector: 'app-custom-select',
  imports: [ReactiveFormsModule, MatIconModule, EmblemIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative inline-block min-w-0 max-w-full',
    '(document:pointerdown)': 'onDocumentPointerDown($event)',
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    <button
      #triggerEl
      type="button"
      class="nha-select-trigger w-full min-w-0"
      [class]="fullWidth() ? 'w-full' : ''"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-expanded]="open()"
      aria-haspopup="listbox"
      (click)="toggleOpen()"
      (keydown)="onTriggerKeydown($event)"
    >
      <span class="flex items-center gap-2 min-w-0 flex-1 text-left">
        @if (triggerOption(); as selOpt) {
          @if (selOpt.emblem; as emb) {
            <app-emblem-icon
              [emblem]="emb"
              [size]="16"
              [style.--c]="selOpt.color ?? null" [class.nha-tint-text]="!!(selOpt.color ?? null)"
            />
          } @else if (selOpt.icon; as ic) {
            <mat-icon
              translate="no"
              class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! shrink-0"
              [style.--c]="selOpt.color ?? null" [class.nha-tint-text]="!!(selOpt.color ?? null)"
            >{{ ic }}</mat-icon>
          }
        }
        <span
          class="truncate"
          [class]="hasSelection() ? 'text-ink' : 'text-ink-muted'"
          [style.--c]="triggerOption()?.color && tintSelected() ? triggerOption()?.color : null" [class.nha-tint-text]="!!(triggerOption()?.color && tintSelected() ? triggerOption()?.color : null)"
        >
          {{ triggerLabel() }}
        </span>
      </span>
      <mat-icon
        translate="no"
        class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]! text-ink-muted shrink-0 transition-transform duration-150"
        [class.rotate-180]="open()"
      >expand_more</mat-icon>
    </button>

    @if (open()) {
      <div
        #menuEl
        [attr.data-select-portal]="portalId"
        class="nha-select-menu fixed z-[60] rounded-xl bg-paper p-2.5 flex flex-col gap-2 overflow-hidden"
        [style.top]="menuStyle().top"
        [style.bottom]="menuStyle().bottom"
        [style.left]="menuStyle().left"
        [style.width]="menuStyle().width"
        [style.max-height]="menuStyle().maxHeight"
        role="listbox"
        [attr.aria-multiselectable]="multiple() ? 'true' : null"
        [attr.aria-label]="ariaLabel()"
      >
        @if (searchable() || filters().length > 0 || (multiple() && values().length > 0)) {
          <div class="space-y-2 pb-2 border-b border-hairline shrink-0">
            @if (searchable()) {
              <div class="relative">
                <mat-icon
                  translate="no"
                  class="notranslate text-[16px]! w-4! h-4! leading-4! text-ink-faint absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                >search</mat-icon>
                <input
                  type="search"
                  [formControl]="searchControl"
                  [placeholder]="searchPlaceholder()"
                  [attr.aria-label]="searchPlaceholder()"
                  class="nha-input w-full h-8 pl-8 pr-2.5 text-xs"
                />
              </div>
            }

            @if (filters().length > 0) {
              <div class="flex flex-wrap items-center gap-1.5">
                @for (flt of filters(); track flt.key) {
                  <div class="relative min-w-0">
                    <button
                      type="button"
                      [attr.data-select-filter-trigger]="portalId + '-' + flt.key"
                      class="nha-select-trigger h-8! text-xs! gap-1.5! pl-2.5! pr-2!"
                      [attr.aria-label]="flt.ariaLabel"
                      [attr.aria-expanded]="openFilterKey() === flt.key"
                      aria-haspopup="listbox"
                      (click)="toggleFilterDropdown(flt.key, $event)"
                    >
                      <span class="flex items-center gap-1.5 min-w-0 text-left">
                        @if (selectedFilterOption(flt)?.icon; as fic) {
                          <mat-icon
                            translate="no"
                            class="notranslate text-[14px]! w-3.5! h-3.5! leading-3.5! shrink-0"
                            [style.--c]="selectedFilterOption(flt)?.color ?? null" [class.nha-tint-text]="!!(selectedFilterOption(flt)?.color ?? null)"
                          >{{ fic }}</mat-icon>
                        }
                        <span
                          class="truncate max-w-[140px]"
                          [style.--c]="selectedFilterOption(flt)?.color && flt.tintSelected ? selectedFilterOption(flt)?.color : null" [class.nha-tint-text]="!!(selectedFilterOption(flt)?.color && flt.tintSelected ? selectedFilterOption(flt)?.color : null)"
                        >
                          {{ selectedFilterLabel(flt) }}
                        </span>
                      </span>
                      <mat-icon
                        translate="no"
                        class="notranslate text-[16px]! w-4! h-4! leading-4! text-ink-muted shrink-0 transition-transform duration-150"
                        [class.rotate-180]="openFilterKey() === flt.key"
                      >expand_more</mat-icon>
                    </button>
                  </div>
                }

                @if (hasActiveFilters()) {
                  <button
                    type="button"
                    class="px-2 py-1 rounded-lg nha-meta hover:text-ink hover:bg-canvas cursor-pointer transition-colors"
                    (click)="resetFiltersOnly()"
                  >
                    Reset Filters
                  </button>
                }
              </div>
            }

            @if (multiple() && values().length > 0) {
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="nha-meta">{{ values().length }} selected</span>
                <button
                  type="button"
                  class="px-2 py-0.5 rounded-lg nha-meta text-ink-muted hover:text-ink hover:bg-canvas cursor-pointer transition-colors"
                  (click)="clearMultiSelection()"
                >
                  Clear Selection
                </button>
              </div>
            }
          </div>
        }

        <div class="flex-1 min-h-0 overflow-y-auto space-y-0.5 pr-0.5">
          @if (allowClear() && clearLabel() && !multiple()) {
            <button
              type="button"
              role="option"
              [attr.aria-selected]="value() === ''"
              class="w-full px-2.5 py-2 rounded-lg text-left text-xs font-display font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2"
              [class]="value() === '' ? 'bg-sand text-ink' : 'text-ink-muted hover:bg-canvas hover:text-ink'"
              (click)="selectValue('')"
            >
              <span class="truncate">{{ clearLabel() }}</span>
              @if (value() === '') {
                <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! shrink-0">check</mat-icon>
              }
            </button>
          }

          @for (opt of filteredOptions(); track opt.value) {
            @let selected = isOptionSelected(opt.value);
            <button
              type="button"
              role="option"
              [attr.aria-selected]="selected"
              class="w-full px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer flex items-start justify-between gap-2.5"
              [class]="selected ? 'bg-sand text-ink' : 'text-ink hover:bg-canvas'"
              (click)="selectValue(opt.value)"
            >
              <div class="flex items-start gap-2 min-w-0 flex-1">
                @if (opt.emblem; as emb) {
                  <app-emblem-icon
                    [emblem]="emb"
                    [size]="16"
                    class="mt-0.5"
                    [style.--c]="opt.color ?? null" [class.nha-tint-text]="!!(opt.color ?? null)"
                  />
                } @else if (opt.icon; as ic) {
                  <mat-icon
                    translate="no"
                    class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! shrink-0 mt-0.5"
                    [style.--c]="opt.color ?? null" [class.nha-tint-text]="!!(opt.color ?? null)"
                  >{{ ic }}</mat-icon>
                }
                <div class="min-w-0 flex-1 space-y-0.5">
                  <div
                    class="text-xs font-display font-semibold whitespace-normal break-words"
                    [style.--c]="opt.color && tintSelected() ? opt.color : null" [class.nha-tint-text]="!!(opt.color && tintSelected() ? opt.color : null)"
                  >
                    {{ opt.label }}
                  </div>
                  @if (opt.metaLines && opt.metaLines.length > 0) {
                    @for (line of opt.metaLines; track line) {
                      <div class="nha-meta whitespace-normal break-words">{{ line }}</div>
                    }
                  } @else if (opt.meta) {
                    <div class="nha-meta whitespace-normal break-words">{{ opt.meta }}</div>
                  }
                </div>
              </div>

              @if (multiple() && opt.value !== 'All') {
                <mat-icon
                  translate="no"
                  class="notranslate text-[16px]! w-4! h-4! leading-4! shrink-0 mt-0.5"
                  [class]="selected ? 'text-ink' : 'text-ink-faint'"
                >
                  {{ selected ? 'check_box' : 'check_box_outline_blank' }}
                </mat-icon>
              } @else if (selected) {
                <mat-icon translate="no" class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! text-ink shrink-0 mt-0.5">check</mat-icon>
              }
            </button>
          } @empty {
            <p class="py-4 text-center nha-meta">No matching options.</p>
          }
        </div>
      </div>

      @if (activeFilterConfig(); as flt) {
        <div
          #filterMenuEl
          [attr.data-select-filter-portal]="portalId"
          class="nha-select-menu fixed z-[70] rounded-xl bg-paper p-1.5 flex flex-col gap-1.5 overflow-hidden"
          [style.top]="filterMenuStyle().top"
          [style.bottom]="filterMenuStyle().bottom"
          [style.left]="filterMenuStyle().left"
          [style.width]="filterMenuStyle().width"
          [style.max-height]="filterMenuStyle().maxHeight"
          role="listbox"
          [attr.aria-multiselectable]="flt.multiple ? 'true' : null"
          [attr.aria-label]="flt.ariaLabel"
        >
          @if (flt.searchable) {
            <div class="relative shrink-0">
              <mat-icon
                translate="no"
                class="notranslate text-[14px]! w-3.5! h-3.5! leading-3.5! text-ink-faint absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none"
              >search</mat-icon>
              <input
                type="search"
                [formControl]="filterSearchControl"
                [placeholder]="flt.searchPlaceholder || 'Search...'"
                [attr.aria-label]="flt.searchPlaceholder || flt.ariaLabel"
                class="nha-input w-full h-7 pl-7 pr-2 text-xs"
              />
            </div>
          }

          <div class="flex-1 min-h-0 overflow-y-auto space-y-0.5 pr-0.5">
            @for (fopt of visibleFilterOptions(flt); track fopt.value) {
              @let fSelected = isFilterOptionSelected(flt, fopt.value);
              <button
                type="button"
                role="option"
                [attr.aria-selected]="fSelected"
                class="w-full px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer flex items-center justify-between gap-2"
                [class]="fSelected ? 'bg-sand text-ink' : 'text-ink hover:bg-canvas'"
                (click)="selectFilterValue(flt, fopt.value)"
              >
                <span class="flex items-center gap-1.5 min-w-0 flex-1">
                  @if (fopt.icon; as fi) {
                    <mat-icon
                      translate="no"
                      class="notranslate text-[14px]! w-3.5! h-3.5! leading-3.5! shrink-0"
                      [style.--c]="fopt.color ?? null" [class.nha-tint-text]="!!(fopt.color ?? null)"
                    >{{ fi }}</mat-icon>
                  }
                  <span
                    class="text-xs font-display font-semibold whitespace-normal break-words"
                    [style.--c]="fopt.color && flt.tintSelected ? fopt.color : null" [class.nha-tint-text]="!!(fopt.color && flt.tintSelected ? fopt.color : null)"
                  >
                    {{ fopt.label }}
                  </span>
                </span>
                @if (flt.multiple && fopt.value !== 'All') {
                  <mat-icon
                    translate="no"
                    class="notranslate text-[15px]! w-[15px]! h-[15px]! leading-[15px]! shrink-0"
                    [class]="fSelected ? 'text-ink' : 'text-ink-faint'"
                  >
                    {{ fSelected ? 'check_box' : 'check_box_outline_blank' }}
                  </mat-icon>
                } @else if (fSelected) {
                  <mat-icon translate="no" class="notranslate text-[14px]! w-3.5! h-3.5! leading-3.5! text-ink shrink-0">check</mat-icon>
                }
              </button>
            } @empty {
              <p class="py-3 text-center nha-meta">No matching filters.</p>
            }
          </div>
        </div>
      }
    }
  `,
})
export class CustomSelect {
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly triggerEl = viewChild<ElementRef<HTMLElement>>('triggerEl');
  private readonly menuEl = viewChild<ElementRef<HTMLElement>>('menuEl');
  private readonly filterMenuEl = viewChild<ElementRef<HTMLElement>>('filterMenuEl');

  readonly portalId = `cs-${++nextPortalSeq}`;

  readonly options = input.required<readonly SelectOption[]>();
  readonly multiple = input<boolean>(false);
  readonly value = model<string>('');
  readonly values = model<readonly string[]>([]);
  readonly placeholder = input<string>('Select...');
  readonly ariaLabel = input<string>('Select option');
  readonly searchable = input<boolean>(false);
  readonly searchPlaceholder = input<string>('Search...');
  readonly filters = input<readonly SelectFilterConfig[]>([]);
  readonly allowClear = input<boolean>(false);
  readonly clearLabel = input<string>('');
  readonly fullWidth = input<boolean>(false);
  readonly tintSelected = input<boolean>(false);
  readonly alignRight = input<boolean>(false);

  readonly open = signal(false);
  readonly openFilterKey = signal<string | null>(null);
  readonly filterValues = signal<Readonly<Record<string, readonly string[]>>>({});
  readonly searchControl = new FormControl('', {nonNullable: true});
  readonly filterSearchControl = new FormControl('', {nonNullable: true});

  readonly menuStyle = signal<{top: string; bottom: string; left: string; width: string; maxHeight: string}>({
    top: '0px',
    bottom: 'auto',
    left: '12px',
    width: '280px',
    maxHeight: '360px',
  });

  readonly filterMenuStyle = signal<{top: string; bottom: string; left: string; width: string; maxHeight: string}>({
    top: '0px',
    bottom: 'auto',
    left: '12px',
    width: '240px',
    maxHeight: '260px',
  });

  private activeFilterTrigger: HTMLElement | null = null;
  private listenersAttached = false;

  private readonly searchTerm = toSignal(this.searchControl.valueChanges, {initialValue: ''});
  private readonly filterSearchTerm = toSignal(this.filterSearchControl.valueChanges, {initialValue: ''});

  private readonly onViewportChange = (event?: Event): void => {
    if (!this.open()) return;
    if (event?.type === 'scroll') {
      const target = event.target as HTMLElement | null;
      if (target && (target.closest?.(`[data-select-portal="${this.portalId}"]`) || target.closest?.(`[data-select-filter-portal="${this.portalId}"]`))) {
        return;
      }
    }
    this.updateMenuPosition();
    if (this.openFilterKey()) {
      this.updateFilterMenuPosition();
    }
  };

  constructor() {
    effect((onCleanup) => {
      const el = this.menuEl()?.nativeElement;
      if (!isPlatformBrowser(this.platformId) || !el) return;
      document.body.appendChild(el);
      this.updateMenuPosition();
      onCleanup(() => {
        if (el.parentElement === document.body) {
          el.remove();
        }
      });
    });

    effect((onCleanup) => {
      const el = this.filterMenuEl()?.nativeElement;
      if (!isPlatformBrowser(this.platformId) || !el) return;
      document.body.appendChild(el);
      this.updateFilterMenuPosition();
      onCleanup(() => {
        if (el.parentElement === document.body) {
          el.remove();
        }
      });
    });

    this.destroyRef.onDestroy(() => {
      this.detachViewportListeners();
    });
  }

  readonly selectedOption = computed(() => {
    const val = this.value();
    return this.options().find((o) => o.value === val) ?? null;
  });

  readonly selectedOptionsMulti = computed(() => {
    const list = this.values();
    if (list.length === 0) return [];
    const lookup = new Map(this.options().map((o) => [o.value, o]));
    return list
      .map((val) => lookup.get(val))
      .filter((opt): opt is SelectOption => Boolean(opt));
  });

  readonly triggerOption = computed(() => {
    if (this.multiple()) {
      const multi = this.selectedOptionsMulti();
      return multi.length === 1 ? multi[0] : null;
    }
    return this.selectedOption();
  });

  readonly hasSelection = computed(() =>
    this.multiple() ? this.values().length > 0 : this.selectedOption() !== null,
  );

  readonly triggerLabel = computed(() => {
    if (this.multiple()) {
      const multi = this.selectedOptionsMulti();
      if (multi.length === 0) return this.placeholder();
      if (multi.length === 1) return multi[0].label;
      if (multi.length === 2) return `${multi[0].label}, ${multi[1].label}`;
      return `${multi.length} selected`;
    }
    return this.selectedOption()?.label ?? this.placeholder();
  });

  readonly activeFilterConfig = computed(() => {
    const key = this.openFilterKey();
    if (!key) return null;
    return this.filters().find((f) => f.key === key) ?? null;
  });

  readonly hasActiveFilters = computed(() =>
    Object.values(this.filterValues()).some((arr) => arr.length > 0),
  );

  readonly filteredOptions = computed(() => {
    const activeFilters = this.filterValues();
    const q = this.searchTerm().trim().toLowerCase();

    return this.options().filter((opt) => {
      for (const [key, selectedList] of Object.entries(activeFilters)) {
        if (selectedList.length === 0) continue;
        const optVal = opt.filters?.[key];
        if (Array.isArray(optVal)) {
          if (!selectedList.some((sv) => optVal.includes(sv))) return false;
        } else if (typeof optVal === 'string') {
          if (!selectedList.includes(optVal)) return false;
        } else if (key === 'group' && opt.group && selectedList.includes(opt.group)) {
          continue;
        } else {
          return false;
        }
      }

      if (q) {
        const metaLinesText = opt.metaLines?.join(' ') ?? '';
        const filtersText = opt.filters
          ? Object.values(opt.filters)
              .map((v) => (Array.isArray(v) ? v.join(' ') : v))
              .join(' ')
          : '';
        const hay = `${opt.label} ${opt.meta ?? ''} ${metaLinesText} ${opt.group ?? ''} ${filtersText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  });

  isOptionSelected(val: string): boolean {
    if (this.multiple()) {
      const list = this.values();
      return val === 'All' ? list.length === 0 : list.includes(val);
    }
    return this.value() === val;
  }

  currentFilterValues(key: string): readonly string[] {
    return this.filterValues()[key] ?? [];
  }

  isFilterOptionSelected(flt: SelectFilterConfig, val: string): boolean {
    const selected = this.currentFilterValues(flt.key);
    return val === 'All' ? selected.length === 0 : selected.includes(val);
  }

  selectedFilterOption(flt: SelectFilterConfig): SelectOption | null {
    const list = this.currentFilterValues(flt.key);
    if (list.length !== 1) return null;
    return flt.options.find((o) => o.value === list[0]) ?? null;
  }

  selectedFilterLabel(flt: SelectFilterConfig): string {
    const list = this.currentFilterValues(flt.key);
    if (list.length === 0) return flt.placeholder;
    if (list.length === 1) {
      return flt.options.find((o) => o.value === list[0])?.label ?? list[0];
    }
    return `${list.length} selected`;
  }

  visibleFilterOptions(flt: SelectFilterConfig): readonly SelectOption[] {
    const parentKey = flt.dependsOn;
    const parentList = parentKey ? this.currentFilterValues(parentKey) : [];
    const q = this.openFilterKey() === flt.key ? this.filterSearchTerm().trim().toLowerCase() : '';

    return flt.options.filter((opt) => {
      if (opt.value === 'All') return true;
      if (parentKey && parentList.length > 0) {
        if (opt.group && !parentList.includes(opt.group)) return false;
      }
      if (q) {
        const hay = `${opt.label} ${opt.meta ?? ''} ${opt.group ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  toggleFilterDropdown(key: string, event: Event): void {
    const next = this.openFilterKey() === key ? null : key;
    this.activeFilterTrigger = next ? (event.currentTarget as HTMLElement) : null;
    this.openFilterKey.set(next);
    this.filterSearchControl.setValue('', {emitEvent: true});
    if (next && isPlatformBrowser(this.platformId)) {
      this.updateFilterMenuPosition();
    }
  }

  selectFilterValue(flt: SelectFilterConfig, val: string): void {
    this.filterValues.update((curr) => {
      const next: Record<string, readonly string[]> = {...curr};
      if (flt.multiple) {
        if (val === 'All') {
          next[flt.key] = [];
        } else {
          const existing = curr[flt.key] ?? [];
          next[flt.key] = existing.includes(val)
            ? existing.filter((v) => v !== val)
            : [...existing, val];
        }
      } else {
        next[flt.key] = val === 'All' ? [] : [val];
      }

      for (const other of this.filters()) {
        if (other.dependsOn === flt.key) {
          next[other.key] = [];
        }
      }
      return next;
    });

    if (!flt.multiple || val === 'All') {
      this.openFilterKey.set(null);
      this.activeFilterTrigger = null;
      this.filterSearchControl.setValue('', {emitEvent: true});
    }
    if (isPlatformBrowser(this.platformId)) {
      this.updateMenuPosition();
    }
  }

  resetFiltersOnly(): void {
    this.filterValues.set({});
    this.openFilterKey.set(null);
    this.activeFilterTrigger = null;
    this.filterSearchControl.setValue('', {emitEvent: true});
    if (isPlatformBrowser(this.platformId)) {
      this.updateMenuPosition();
    }
  }

  toggleOpen(): void {
    const next = !this.open();
    this.open.set(next);
    if (next) {
      this.attachViewportListeners();
      if (isPlatformBrowser(this.platformId)) {
        this.updateMenuPosition();
      }
    } else {
      this.detachViewportListeners();
      this.resetAllState();
    }
  }

  close(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.detachViewportListeners();
    this.resetAllState();
  }

  onEscape(): void {
    if (this.openFilterKey()) {
      this.openFilterKey.set(null);
      this.activeFilterTrigger = null;
      this.filterSearchControl.setValue('', {emitEvent: true});
      return;
    }
    this.close();
  }

  clearMultiSelection(): void {
    this.values.set([]);
  }

  selectValue(val: string): void {
    if (this.multiple()) {
      if (val === 'All' || val === '') {
        this.values.set([]);
      } else {
        this.values.update((curr) =>
          curr.includes(val) ? curr.filter((item) => item !== val) : [...curr, val],
        );
      }
      return;
    }

    this.value.set(val);
    this.open.set(false);
    this.detachViewportListeners();
    this.resetAllState();
  }

  onTriggerKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      if (!this.open()) {
        event.preventDefault();
        this.toggleOpen();
      }
    }
  }

  onDocumentPointerDown(event: Event): void {
    if (!this.open()) return;
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const insideHost = this.hostRef.nativeElement.contains(target);
    const insideMenu = Boolean(target.closest(`[data-select-portal="${this.portalId}"]`));
    const insideFilterMenu = Boolean(target.closest(`[data-select-filter-portal="${this.portalId}"]`));

    if (!insideHost && !insideMenu && !insideFilterMenu) {
      this.close();
      return;
    }

    if (this.openFilterKey() && !insideFilterMenu) {
      const clickedFilterTrigger = Boolean(
        target.closest(`[data-select-filter-trigger="${this.portalId}-${this.openFilterKey()}"]`),
      );
      if (!clickedFilterTrigger) {
        this.openFilterKey.set(null);
        this.activeFilterTrigger = null;
        this.filterSearchControl.setValue('', {emitEvent: true});
      }
    }
  }

  private updateMenuPosition(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const trigger = this.triggerEl()?.nativeElement;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;
    const gap = 6;

    const desiredWidth = this.filters().length > 0
      ? 430
      : this.searchable()
        ? 340
        : Math.max(rect.width, 220);
    const width = Math.min(desiredWidth, Math.max(160, vw - margin * 2));

    let left = this.alignRight() ? rect.right - width : rect.left;
    left = Math.min(Math.max(margin, left), Math.max(margin, vw - width - margin));

    const spaceBelow = vh - rect.bottom - margin - gap;
    const maxHeight = Math.max(80, Math.min(420, spaceBelow));

    this.menuStyle.set({
      top: `${Math.round(rect.bottom + gap)}px`,
      bottom: 'auto',
      left: `${Math.round(left)}px`,
      width: `${Math.round(width)}px`,
      maxHeight: `${Math.round(maxHeight)}px`,
    });
  }

  private updateFilterMenuPosition(): void {
    if (!isPlatformBrowser(this.platformId) || !this.activeFilterTrigger) return;

    const rect = this.activeFilterTrigger.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;
    const gap = 4;

    const width = Math.min(260, Math.max(160, vw - margin * 2));
    let left = rect.left;
    left = Math.min(Math.max(margin, left), Math.max(margin, vw - width - margin));

    const spaceBelow = vh - rect.bottom - margin - gap;
    const maxHeight = Math.max(80, Math.min(280, spaceBelow));

    this.filterMenuStyle.set({
      top: `${Math.round(rect.bottom + gap)}px`,
      bottom: 'auto',
      left: `${Math.round(left)}px`,
      width: `${Math.round(width)}px`,
      maxHeight: `${Math.round(maxHeight)}px`,
    });
  }

  private attachViewportListeners(): void {
    if (!isPlatformBrowser(this.platformId) || this.listenersAttached) return;
    window.addEventListener('resize', this.onViewportChange, {passive: true});
    window.addEventListener('scroll', this.onViewportChange, {capture: true, passive: true});
    this.listenersAttached = true;
  }

  private detachViewportListeners(): void {
    if (!isPlatformBrowser(this.platformId) || !this.listenersAttached) return;
    window.removeEventListener('resize', this.onViewportChange);
    window.removeEventListener('scroll', this.onViewportChange, true);
    this.listenersAttached = false;
  }

  private resetAllState(): void {
    this.searchControl.setValue('', {emitEvent: true});
    this.filterSearchControl.setValue('', {emitEvent: true});
    this.openFilterKey.set(null);
    this.activeFilterTrigger = null;
    this.filterValues.set({});
  }
}

import {NgTemplateOutlet} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  DestroyRef,
  Directive,
  effect,
  inject,
  input,
  model,
  signal,
  TemplateRef,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {DeckNavState} from '../services/deck-nav';
import {isEditableTarget} from '../utils/interaction';
import {SwipeGestureController} from '../utils/swipe-gesture';

/** Marks a single discrete slide inside `<app-horizontal-deck>`. */
@Directive({
  selector: 'ng-template[appDeckSlide]',
})
export class DeckSlide {
  readonly label = input.required<string>({alias: 'appDeckSlide'});
  readonly badge = input<string | number | null>(null);
  readonly accentColor = input<string | null>(null);
  readonly templateRef = inject(TemplateRef<unknown>);
}

@Component({
  selector: 'app-horizontal-deck',
  imports: [NgTemplateOutlet, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block w-full overflow-x-clip',
    '(window:keydown)': 'onKeydown($event)',
  },
  template: `
    <!-- Optional visible full tab bar showing every slide label and count -->
    @if (showTabs() && slideCount() > 1) {
      <div class="border-b border-hairline bg-paper sticky top-[50px] z-20 no-print">
        <div
          class="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto nha-no-scrollbar"
          role="tablist"
          [attr.aria-label]="ariaLabel()"
        >
          @for (slide of slides(); track slide.label(); let i = $index) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="safeIndex() === i"
              class="shrink-0 inline-flex items-baseline gap-1.5 px-3.5 py-3 text-xs sm:text-sm font-display font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer"
              [style.--c]="safeIndex() === i && slide.accentColor() ? slide.accentColor() : null"
              [style.border-bottom-color]="safeIndex() === i && slide.accentColor() ? slide.accentColor() : null"
              [class]="safeIndex() === i
                ? (slide.accentColor() ? 'nha-tint-text' : 'border-ink text-ink')
                : 'border-transparent text-ink-muted hover:text-ink'"
              (click)="goTo(i)"
            >
              <span class="whitespace-nowrap">{{ slide.label() }}@if (slide.badge() !== null) {<span class="font-sans text-xs font-normal tabular-nums opacity-75"> ({{ slide.badge() }})</span>}</span>
            </button>
          }
        </div>
      </div>
    }

    <div
      class="w-full touch-pan-y"
      [class.select-none]="swipe.isDragging()"
      [class.cursor-grabbing]="swipe.isDragging()"
      (pointerdown)="swipe.onPointerDown($event, false)"
      (pointermove)="swipe.onPointerMove($event)"
      (pointerup)="swipe.onPointerUp($event)"
      (pointercancel)="swipe.cancelDrag()"
    >
      @for (active of activeSlideTuple(); track active.index) {
        <div
          role="tabpanel"
          [attr.aria-label]="active.slide.label()"
          class="w-full will-change-transform"
          [class]="slideAnimationClass()"
          [style.transform]="swipe.dragTransform()"
          [style.transition]="swipe.snapTransition()"
        >
          <ng-container [ngTemplateOutlet]="active.slide.templateRef" />
        </div>
      }
    </div>

    <!-- Bottom Prev / Next Buttons + Vertical Drag Handle -->
    @if (showFooterNav() && slideCount() > 1) {
      <div class="max-w-[1200px] mx-auto px-5 sm:px-6 pt-2 pb-6 flex items-center justify-between gap-3 no-print">
        <button
          type="button"
          class="nha-btn nha-btn-secondary"
          [disabled]="safeIndex() === 0"
          (click)="prev('prev')"
        >
          <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_back</mat-icon>
          <span>{{ prevLabel() || 'Previous' }}</span>
        </button>

        <div
          class="hidden sm:flex items-center justify-center px-4 h-10 nha-meta text-ink-faint cursor-grab active:cursor-grabbing select-none touch-none"
          (pointerdown)="swipe.onPointerDown($event, true)"
          title="Drag vertically or horizontally to switch slides"
        >
          <span class="w-10 h-1 rounded-full bg-ink/15 mr-2" aria-hidden="true"></span>
          <span>{{ safeIndex() + 1 }} / {{ slideCount() }}</span>
        </div>

        <button
          type="button"
          class="nha-btn nha-btn-secondary"
          [disabled]="safeIndex() >= slideCount() - 1"
          (click)="next('next')"
        >
          <span>{{ nextLabel() || 'Next' }}</span>
          <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_forward</mat-icon>
        </button>
      </div>
    }
  `,
})
export class HorizontalDeck {
  readonly slides = contentChildren(DeckSlide);
  readonly activeIndex = model<number>(0);
  readonly ariaLabel = input<string>('Page slides');
  readonly keyboardNav = input<boolean>(true);
  readonly showTabs = input<boolean>(false);
  readonly showFooterNav = input<boolean>(true);

  readonly direction = signal<'next' | 'prev' | 'up' | 'down'>('next');

  private readonly deckNav = inject(DeckNavState);
  private readonly destroyRef = inject(DestroyRef);
  private readonly ownerId = this.deckNav.claimOwner();

  readonly slideCount = computed(() => this.slides().length);

  readonly safeIndex = computed(() => {
    const count = this.slideCount();
    if (count === 0) return 0;
    return Math.min(Math.max(this.activeIndex(), 0), count - 1);
  });

  readonly activeSlide = computed(() => this.slides()[this.safeIndex()] ?? null);

  readonly prevLabel = computed(() => {
    const idx = this.safeIndex();
    return idx > 0 ? this.slides()[idx - 1]?.label() ?? '' : '';
  });

  readonly nextLabel = computed(() => {
    const idx = this.safeIndex();
    return idx < this.slideCount() - 1 ? this.slides()[idx + 1]?.label() ?? '' : '';
  });

  readonly activeSlideTuple = computed(() => {
    const slide = this.activeSlide();
    if (!slide) return [];
    return [{index: this.safeIndex(), slide}];
  });

  readonly swipe = new SwipeGestureController({
    canSwipe: () => this.slideCount() > 1,
    canPrev: () => this.safeIndex() > 0,
    canNext: () => this.safeIndex() < this.slideCount() - 1,
    onPrev: (dir) => this.prev(dir === 'down' ? 'down' : 'prev'),
    onNext: (dir) => this.next(dir === 'up' ? 'up' : 'next'),
  });

  constructor() {
    effect(() => {
      const items = this.slides().map((s) => ({label: s.label()}));
      const idx = this.safeIndex();
      this.deckNav.publish(this.ownerId, items, idx, (target) => this.goTo(target));
    });

    this.destroyRef.onDestroy(() => {
      this.deckNav.clear(this.ownerId);
      this.swipe.dispose();
    });
  }

  readonly slideAnimationClass = computed(() => {
    if (this.swipe.isDragging() || this.swipe.isSnappingBack() || this.swipe.suppressEnterAnim()) {
      return '';
    }
    const dir = this.direction();
    if (dir === 'up') return 'nha-slide-up';
    if (dir === 'down') return 'nha-slide-down';
    return dir === 'next' ? 'nha-slide-next' : 'nha-slide-prev';
  });

  goTo(index: number, explicitDir?: 'next' | 'prev' | 'up' | 'down'): void {
    const count = this.slideCount();
    if (count === 0) return;
    const nextIdx = Math.min(Math.max(index, 0), count - 1);
    const current = this.safeIndex();
    if (nextIdx === current) return;
    this.swipe.resetOffsets();
    this.direction.set(explicitDir ?? (nextIdx > current ? 'next' : 'prev'));
    this.activeIndex.set(nextIdx);
    this.scrollTopIfNeeded();
  }

  prev(dir: 'prev' | 'down' = 'prev'): void {
    this.goTo(this.safeIndex() - 1, dir);
  }

  next(dir: 'next' | 'up' = 'next'): void {
    this.goTo(this.safeIndex() + 1, dir);
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.deckNav.overlayOpen()) return;
    if (!this.keyboardNav() || this.slideCount() <= 1) return;
    if (isEditableTarget(event.target)) {
      return;
    }
    if (event.key === 'ArrowRight' && this.safeIndex() < this.slideCount() - 1) {
      event.preventDefault();
      this.next('next');
    } else if (event.key === 'ArrowLeft' && this.safeIndex() > 0) {
      event.preventDefault();
      this.prev('prev');
    }
  }

  private scrollTopIfNeeded(): void {
    if (typeof window === 'undefined' || window.scrollY < 48) return;
    window.scrollTo({top: 0, behavior: 'smooth'});
  }
}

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
import {isEditableTarget, isInteractiveDragTarget} from '../utils/interaction';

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
              class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-3 text-xs sm:text-sm font-display font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer"
              [style.border-bottom-color]="safeIndex() === i && slide.accentColor() ? slide.accentColor() : null"
              [style.color]="safeIndex() === i && slide.accentColor() ? slide.accentColor() : null"
              [class]="safeIndex() === i
                ? (slide.accentColor() ? '' : 'border-ink text-ink')
                : 'border-transparent text-ink-muted hover:text-ink'"
              (click)="goTo(i)"
            >
              @if (slide.accentColor(); as color) {
                <span
                  class="w-2 h-2 rounded-full shrink-0 transition-opacity"
                  [style.background-color]="color"
                  [class]="safeIndex() === i ? 'opacity-100' : 'opacity-60'"
                  aria-hidden="true"
                ></span>
              }
              <span>{{ slide.label() }}</span>
              @if (slide.badge() !== null) {
                <span
                  class="ml-1 px-1.5 py-0.5 rounded-md bg-sand font-mono text-[10.5px] leading-none tabular-nums"
                  [class]="safeIndex() === i ? 'text-ink font-semibold' : 'text-ink-faint'"
                >
                  {{ slide.badge() }}
                </span>
              }
            </button>
          }
        </div>
      </div>
    }

    <div
      class="w-full touch-pan-y"
      [class.select-none]="isDragging()"
      [class.cursor-grabbing]="isDragging()"
      (pointerdown)="onPointerDown($event, false)"
      (pointermove)="onPointerMove($event)"
      (pointerup)="onPointerUp($event)"
      (pointercancel)="cancelDrag()"
    >
      @for (active of activeSlideTuple(); track active.index) {
        <div
          role="tabpanel"
          [attr.aria-label]="active.slide.label()"
          class="w-full will-change-transform"
          [class]="slideAnimationClass()"
          [style.transform]="dragTransform()"
          [style.transition]="snapTransition()"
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
          class="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-hairline bg-paper text-xs sm:text-sm font-display font-semibold text-ink hover:bg-sand transition-colors whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
          [disabled]="safeIndex() === 0"
          (click)="prev('prev')"
        >
          <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_back</mat-icon>
          <span>{{ prevLabel() || 'Previous' }}</span>
        </button>

        <div
          class="hidden sm:flex items-center justify-center px-4 h-10 text-xs font-mono text-ink-faint cursor-grab active:cursor-grabbing select-none touch-none"
          (pointerdown)="onPointerDown($event, true)"
          title="Drag vertically or horizontally to switch slides"
        >
          <span class="w-10 h-1 rounded-full bg-ink/15 mr-2" aria-hidden="true"></span>
          <span>{{ safeIndex() + 1 }} / {{ slideCount() }}</span>
        </div>

        <button
          type="button"
          class="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-hairline bg-paper text-xs sm:text-sm font-display font-semibold text-ink hover:bg-sand transition-colors whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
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
  readonly dragOffsetX = signal(0);
  readonly dragOffsetY = signal(0);
  readonly isDragging = signal(false);
  readonly isSnappingBack = signal(false);
  private readonly suppressEnterAnim = signal(false);

  private readonly deckNav = inject(DeckNavState);
  private readonly destroyRef = inject(DestroyRef);
  private readonly ownerId = this.deckNav.claimOwner();

  private pointerId: number | null = null;
  private startX = 0;
  private startY = 0;
  private startTime = 0;
  private axisLocked: 'x' | 'y' | null = null;
  private forceVerticalCapture = false;
  private snapTimer: ReturnType<typeof setTimeout> | null = null;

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

  constructor() {
    effect(() => {
      const items = this.slides().map((s) => ({label: s.label()}));
      const idx = this.safeIndex();
      this.deckNav.publish(this.ownerId, items, idx, (target) => this.goTo(target));
    });

    this.destroyRef.onDestroy(() => {
      this.deckNav.clear(this.ownerId);
      if (this.snapTimer) {
        clearTimeout(this.snapTimer);
        this.snapTimer = null;
      }
    });
  }

  readonly slideAnimationClass = computed(() => {
    if (this.isDragging() || this.isSnappingBack() || this.suppressEnterAnim()) {
      return '';
    }
    const dir = this.direction();
    if (dir === 'up') return 'nha-slide-up';
    if (dir === 'down') return 'nha-slide-down';
    return dir === 'next' ? 'nha-slide-next' : 'nha-slide-prev';
  });

  readonly dragTransform = computed(() => {
    const dx = this.dragOffsetX();
    const dy = this.dragOffsetY();
    if (dx === 0 && dy === 0) return null;
    return `translate3d(${dx}px, ${dy}px, 0)`;
  });

  readonly snapTransition = computed(() =>
    this.isSnappingBack() ? 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)' : null,
  );

  goTo(index: number, explicitDir?: 'next' | 'prev' | 'up' | 'down'): void {
    const count = this.slideCount();
    if (count === 0) return;
    const nextIdx = Math.min(Math.max(index, 0), count - 1);
    const current = this.safeIndex();
    if (nextIdx === current) return;
    this.suppressEnterAnim.set(false);
    this.isSnappingBack.set(false);
    this.dragOffsetX.set(0);
    this.dragOffsetY.set(0);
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

  onPointerDown(event: PointerEvent, fromHandle: boolean): void {
    if (this.slideCount() <= 1) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (!fromHandle && isInteractiveDragTarget(event.target)) {
      return;
    }
    if (fromHandle) {
      event.stopPropagation();
    }
    this.pointerId = event.pointerId;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.startTime = Date.now();
    this.axisLocked = null;
    this.forceVerticalCapture = fromHandle;
    this.isSnappingBack.set(false);
  }

  onPointerMove(event: PointerEvent): void {
    if (this.pointerId === null || event.pointerId !== this.pointerId) return;
    const dx = event.clientX - this.startX;
    const dy = event.clientY - this.startY;

    if (!this.axisLocked) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.2) {
        this.axisLocked = 'x';
      } else if (this.forceVerticalCapture) {
        this.axisLocked = 'y';
      } else {
        this.pointerId = null;
        return;
      }
      this.isDragging.set(true);
      try {
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failures on synthetic/unsupported pointers.
      }
    }

    if (this.axisLocked === 'x') {
      const atStart = this.safeIndex() === 0 && dx > 0;
      const atEnd = this.safeIndex() >= this.slideCount() - 1 && dx < 0;
      const resisted = atStart || atEnd ? dx * 0.25 : dx * 0.88;
      this.dragOffsetX.set(Math.max(-180, Math.min(180, resisted)));
    } else if (this.axisLocked === 'y') {
      const atStart = this.safeIndex() === 0 && dy > 0;
      const atEnd = this.safeIndex() >= this.slideCount() - 1 && dy < 0;
      const resisted = atStart || atEnd ? dy * 0.25 : dy * 0.78;
      this.dragOffsetY.set(Math.max(-150, Math.min(150, resisted)));
    }
  }

  onPointerUp(event: PointerEvent): void {
    if (this.pointerId === null || event.pointerId !== this.pointerId) return;
    const dx = event.clientX - this.startX;
    const dy = event.clientY - this.startY;
    const elapsed = Math.max(1, Date.now() - this.startTime);
    const axis = this.axisLocked;

    this.pointerId = null;
    this.axisLocked = null;
    this.forceVerticalCapture = false;
    this.isDragging.set(false);

    if (axis === 'x') {
      const velocity = Math.abs(dx) / elapsed;
      const shouldAdvance = Math.abs(dx) > 64 || (velocity > 0.35 && Math.abs(dx) > 28);
      if (shouldAdvance && dx < 0 && this.safeIndex() < this.slideCount() - 1) {
        this.next('next');
        return;
      }
      if (shouldAdvance && dx > 0 && this.safeIndex() > 0) {
        this.prev('prev');
        return;
      }
    } else if (axis === 'y') {
      const velocity = Math.abs(dy) / elapsed;
      const shouldAdvance = Math.abs(dy) > 56 || (velocity > 0.35 && Math.abs(dy) > 26);
      if (shouldAdvance && dy < 0 && this.safeIndex() < this.slideCount() - 1) {
        this.next('up');
        return;
      }
      if (shouldAdvance && dy > 0 && this.safeIndex() > 0) {
        this.prev('down');
        return;
      }
    }

    this.snapBack();
  }

  cancelDrag(): void {
    this.pointerId = null;
    this.axisLocked = null;
    this.forceVerticalCapture = false;
    this.isDragging.set(false);
    if (this.dragOffsetX() !== 0 || this.dragOffsetY() !== 0) {
      this.snapBack();
    }
  }

  private snapBack(): void {
    this.suppressEnterAnim.set(true);
    this.isSnappingBack.set(true);
    this.dragOffsetX.set(0);
    this.dragOffsetY.set(0);
    if (this.snapTimer) {
      clearTimeout(this.snapTimer);
    }
    this.snapTimer = setTimeout(() => {
      this.isSnappingBack.set(false);
    }, 220);
  }

  private scrollTopIfNeeded(): void {
    if (typeof window === 'undefined' || window.scrollY < 48) return;
    window.scrollTo({top: 0, behavior: 'smooth'});
  }
}

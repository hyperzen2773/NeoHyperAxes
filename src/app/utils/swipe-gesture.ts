import {computed, signal} from '@angular/core';
import {isInteractiveDragTarget} from './interaction';

export type SwipeDirection = 'next' | 'prev' | 'up' | 'down';

export interface SwipeGestureOptions {
  readonly canSwipe: () => boolean;
  readonly canPrev: () => boolean;
  readonly canNext: () => boolean;
  readonly allowVerticalWithoutHandle?: () => boolean;
  readonly onPrev: (dir: SwipeDirection) => void;
  readonly onNext: (dir: SwipeDirection) => void;
}

/**
 * Shared 2D pointer drag & swipe controller used by both HorizontalDeck and QuizPage
 * so touch/mouse thresholds, resistance physics, and snap-back timing stay uniform.
 */
export class SwipeGestureController {
  readonly dragOffsetX = signal(0);
  readonly dragOffsetY = signal(0);
  readonly isDragging = signal(false);
  readonly isSnappingBack = signal(false);
  readonly suppressEnterAnim = signal(false);

  readonly dragTransform = computed(() => {
    const dx = this.dragOffsetX();
    const dy = this.dragOffsetY();
    if (dx === 0 && dy === 0) return null;
    return `translate3d(${dx}px, ${dy}px, 0)`;
  });

  readonly snapTransition = computed(() =>
    this.isSnappingBack() ? 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)' : null,
  );

  private pointerId: number | null = null;
  private startX = 0;
  private startY = 0;
  private startTime = 0;
  private axisLocked: 'x' | 'y' | null = null;
  private forceVerticalCapture = false;
  private snapTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly options: SwipeGestureOptions) {}

  onPointerDown(event: PointerEvent, fromHandle: boolean): void {
    if (!this.options.canSwipe()) return;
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
    if (!this.options.canSwipe() || this.pointerId === null || event.pointerId !== this.pointerId) {
      return;
    }
    const dx = event.clientX - this.startX;
    const dy = event.clientY - this.startY;

    if (!this.axisLocked) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      if (Math.abs(dx) >= Math.abs(dy) * 1.15) {
        this.axisLocked = 'x';
      } else {
        const allowVert =
          this.forceVerticalCapture || (this.options.allowVerticalWithoutHandle?.() ?? false);
        if (!allowVert) {
          this.pointerId = null;
          return;
        }
        this.axisLocked = 'y';
      }
      this.isDragging.set(true);
      try {
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failures on synthetic/unsupported pointers.
      }
    }

    if (this.axisLocked === 'x') {
      const atStart = !this.options.canPrev() && dx > 0;
      const atEnd = !this.options.canNext() && dx < 0;
      const resisted = atStart || atEnd ? dx * 0.25 : dx * 0.85;
      this.dragOffsetX.set(Math.max(-180, Math.min(180, resisted)));
    } else if (this.axisLocked === 'y') {
      const atStart = !this.options.canPrev() && dy > 0;
      const atEnd = !this.options.canNext() && dy < 0;
      const resisted = atStart || atEnd ? dy * 0.25 : dy * 0.8;
      this.dragOffsetY.set(Math.max(-160, Math.min(160, resisted)));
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
      if (shouldAdvance && dx < 0 && this.options.canNext()) {
        this.resetOffsets();
        this.options.onNext('next');
        return;
      }
      if (shouldAdvance && dx > 0 && this.options.canPrev()) {
        this.resetOffsets();
        this.options.onPrev('prev');
        return;
      }
    } else if (axis === 'y') {
      const velocity = Math.abs(dy) / elapsed;
      const shouldAdvance = Math.abs(dy) > 64 || (velocity > 0.35 && Math.abs(dy) > 28);
      if (shouldAdvance && dy < 0 && this.options.canNext()) {
        this.resetOffsets();
        this.options.onNext('up');
        return;
      }
      if (shouldAdvance && dy > 0 && this.options.canPrev()) {
        this.resetOffsets();
        this.options.onPrev('down');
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

  resetOffsets(): void {
    this.suppressEnterAnim.set(false);
    this.isSnappingBack.set(false);
    this.dragOffsetX.set(0);
    this.dragOffsetY.set(0);
  }

  snapBack(): void {
    this.suppressEnterAnim.set(true);
    this.isSnappingBack.set(true);
    this.dragOffsetX.set(0);
    this.dragOffsetY.set(0);
    if (this.snapTimer) {
      clearTimeout(this.snapTimer);
    }
    this.snapTimer = setTimeout(() => {
      this.snapTimer = null;
      this.isSnappingBack.set(false);
    }, 220);
  }

  dispose(): void {
    if (this.snapTimer) {
      clearTimeout(this.snapTimer);
      this.snapTimer = null;
    }
  }
}

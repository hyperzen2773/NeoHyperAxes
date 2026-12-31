import {Injectable, signal} from '@angular/core';

export interface ActiveDeckSlide {
  readonly label: string;
}

@Injectable({providedIn: 'root'})
export class DeckNavState {
  readonly slides = signal<readonly ActiveDeckSlide[]>([]);
  readonly activeIndex = signal(0);
  readonly overlayOpen = signal(false);

  private ownerId: number | null = null;
  private onGoTo: ((index: number) => void) | null = null;
  private nextOwnerId = 1;

  claimOwner(): number {
    return this.nextOwnerId++;
  }

  publish(
    ownerId: number,
    slides: readonly ActiveDeckSlide[],
    activeIndex: number,
    onGoTo: (index: number) => void,
  ): void {
    this.ownerId = ownerId;
    this.slides.set(slides);
    this.activeIndex.set(activeIndex);
    this.onGoTo = onGoTo;
  }

  clear(ownerId: number): void {
    if (this.ownerId !== ownerId) return;
    this.ownerId = null;
    this.slides.set([]);
    this.activeIndex.set(0);
    this.onGoTo = null;
  }

  goTo(index: number): void {
    this.onGoTo?.(index);
  }

  setOverlayOpen(isOpen: boolean): void {
    this.overlayOpen.set(isOpen);
  }
}

import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {getIdeologyColor, inkOn} from './data/palette';
import {DeckNavState} from './services/deck-nav';
import {QuizStore} from './services/quiz-store';
import {matchIdeologies} from './services/scoring';
import {Theme} from './services/theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown)': 'onWindowKeydown($event)',
  },
  templateUrl: './app.html',
})
export class App {
  readonly store = inject(QuizStore);
  readonly theme = inject(Theme);
  readonly deckNav = inject(DeckNavState);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly menuOpen = signal(false);

  private readonly drawerRef = viewChild<ElementRef<HTMLElement>>('siteDrawer');
  private readonly menuTriggerRef = viewChild<ElementRef<HTMLButtonElement>>('menuTriggerBtn');
  private readonly drawerCloseRef = viewChild<ElementRef<HTMLButtonElement>>('drawerCloseBtn');
  private focusTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.focusTimer) {
        clearTimeout(this.focusTimer);
        this.focusTimer = null;
      }
    });
  }

  readonly activeSlideLabel = computed(() => {
    const slides = this.deckNav.slides();
    const idx = this.deckNav.activeIndex();
    return slides[idx]?.label ?? '';
  });

  readonly resultAccent = computed(() => {
    const res = this.store.currentResult();
    if (!res) return null;
    const top = matchIdeologies(res)[0];
    return top ? getIdeologyColor(top.ideology.id) : null;
  });

  readonly logoInk = computed(() => {
    const accent = this.resultAccent();
    if (accent) return inkOn(accent);
    return this.theme.mode() === 'dark' ? '#0a0a0b' : '#ffffff';
  });

  toggleMenu(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }

  openMenu(): void {
    this.menuOpen.set(true);
    this.deckNav.setOverlayOpen(true);
    if (isPlatformBrowser(this.platformId)) {
      if (this.focusTimer) clearTimeout(this.focusTimer);
      this.focusTimer = setTimeout(() => {
        this.focusTimer = null;
        this.drawerCloseRef()?.nativeElement.focus();
      }, 20);
    }
  }

  closeMenu(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.deckNav.setOverlayOpen(false);
    if (isPlatformBrowser(this.platformId)) {
      if (this.focusTimer) clearTimeout(this.focusTimer);
      this.focusTimer = setTimeout(() => {
        this.focusTimer = null;
        this.menuTriggerRef()?.nativeElement.focus();
      }, 20);
    }
  }

  onWindowKeydown(event: KeyboardEvent): void {
    if (!this.menuOpen()) return;
    if (event.key === 'Escape') {
      this.closeMenu();
      return;
    }
    if (event.key === 'Tab') {
      this.trapFocus(event);
    }
  }

  private trapFocus(keyEvent: KeyboardEvent): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const drawer = this.drawerRef()?.nativeElement;
    if (!drawer) return;

    const focusables = Array.from(
      drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (keyEvent.shiftKey && (active === first || !drawer.contains(active))) {
      keyEvent.preventDefault();
      last.focus();
    } else if (!keyEvent.shiftKey && (active === last || !drawer.contains(active))) {
      keyEvent.preventDefault();
      first.focus();
    }
  }

  toggleTheme(): void {
    this.theme.toggle();
  }
}

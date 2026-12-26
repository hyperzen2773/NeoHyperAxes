import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {DeckNavState} from './services/deck-nav';
import {QuizStore} from './services/quiz-store';
import {Theme} from './services/theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown.escape)': 'closeMenu()',
  },
  templateUrl: './app.html',
})
export class App {
  readonly store = inject(QuizStore);
  readonly theme = inject(Theme);
  readonly deckNav = inject(DeckNavState);
  readonly menuOpen = signal(false);

  readonly activeSlideLabel = computed(() => {
    const slides = this.deckNav.slides();
    const idx = this.deckNav.activeIndex();
    return slides[idx]?.label ?? '';
  });

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleTheme(): void {
    this.theme.toggle();
  }
}

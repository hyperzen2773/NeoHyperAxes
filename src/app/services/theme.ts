import {isPlatformBrowser} from '@angular/common';
import {inject, Injectable, PLATFORM_ID, signal} from '@angular/core';

export type ThemeMode = 'light' | 'dark';

const THEME_KEY = 'neohyperaxes.theme.v1';

@Injectable({providedIn: 'root'})
export class Theme {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly mode = signal<ThemeMode>('light');

  constructor() {
    if (this.isBrowser) {
      this.hydrate();
    }
  }

  toggle(): void {
    this.setMode(this.mode() === 'dark' ? 'light' : 'dark');
  }

  setMode(next: ThemeMode): void {
    this.mode.set(next);
    if (!this.isBrowser) return;
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore restricted storage errors; in-memory theme still applies.
    }
  }

  private hydrate(): void {
    let initial: ThemeMode = 'light';
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') {
        initial = saved;
      } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        initial = 'dark';
      }
    } catch {
      if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        initial = 'dark';
      }
    }
    this.mode.set(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
  }
}

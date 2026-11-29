import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'karkain-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  readonly theme = signal<Theme>('dark');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? null;
      const initial: Theme = saved ?? 'dark';
      this.theme.set(initial);
      this.apply(initial);
    }
  }

  toggle(): void {
    this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  setTheme(t: Theme): void {
    this.theme.set(t);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(STORAGE_KEY, t);
      this.apply(t);
    }
  }

  private apply(t: Theme): void {
    if (!isPlatformBrowser(this.platformId)) return;
    document.documentElement.setAttribute('data-theme', t);
  }
}

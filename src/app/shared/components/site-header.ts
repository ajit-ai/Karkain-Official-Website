import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PRIMARY_NAV, SITE } from '../../core/data/site';
import { ThemeService } from '../../core/services/theme.service';
import { SearchBox } from './search-box';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, SearchBox],
  template: `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" routerLink="/" aria-label="Karkain home">
          <svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="var(--k-primary)"/>
            <path d="M10 8v16M10 16l9-8M10 16l9 8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="22" cy="16" r="2.4" fill="var(--k-accent)"/>
          </svg>
          <span class="wordmark">KARKAIN</span>
        </a>

        <button type="button" class="menu-toggle" (click)="menuOpen.set(!menuOpen())" [attr.aria-expanded]="menuOpen()" aria-controls="primary-nav" aria-label="Toggle navigation">
          <span></span><span></span><span></span>
        </button>

        <nav id="primary-nav" class="primary-nav" [class.open]="menuOpen()" aria-label="Primary">
          <a *ngFor="let item of nav" [routerLink]="item.route" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: item.route === '/' }" (click)="menuOpen.set(false)">{{ item.label }}</a>
          <a [href]="site.githubOrg" target="_blank" rel="noopener noreferrer" class="nav-external">GitHub</a>
        </nav>

        <div class="header-tools">
          <button type="button" class="theme-toggle" (click)="theme.toggle()" [attr.aria-label]="theme.theme()==='dark' ? 'Switch to light mode' : 'Switch to dark mode'" [attr.title]="theme.theme()==='dark' ? 'Switch to light mode' : 'Switch to dark mode'" [attr.aria-pressed]="theme.theme()==='light'">
            <svg *ngIf="theme.theme()==='dark'; else moonIcon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
            </svg>
            <ng-template #moonIcon>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </ng-template>
          </button>
        </div>
      </div>
      <div class="container search-row">
        <app-search-box />
      </div>
    </header>
  `,
  styles: [`
    .site-header { background: var(--k-bg); border-bottom: 1px solid var(--k-border); position: sticky; top: 0; z-index: 100; }
    .header-inner { display: flex; align-items: center; gap: 1rem; padding-top: 0.7rem; padding-bottom: 0.7rem; }
    .brand { display: inline-flex; align-items: center; gap: 0.55rem; color: var(--k-text-strong); font-weight: 800; letter-spacing: 0.02em; }
    .brand:hover { text-decoration: none; }
    .wordmark { font-size: 1.05rem; }
    .primary-nav { display: flex; gap: 0.9rem; flex-wrap: wrap; margin-left: auto; font-size: 0.88rem; }
    .primary-nav a { color: var(--k-text-muted); }
    .primary-nav a.active, .primary-nav a:hover { color: var(--k-text-strong); text-decoration: none; }
    .primary-nav a.active { color: var(--k-accent); }
    .nav-external { color: var(--k-text-muted); }
    .header-tools { display: flex; gap: 0.5rem; }
    .theme-toggle { display: inline-flex; align-items: center; justify-content: center; padding: 0; background: var(--k-bg-elevated); border: 1px solid var(--k-border); color: var(--k-text); border-radius: 8px; width: 38px; height: 38px; cursor: pointer; }
    .theme-toggle:hover { background: var(--k-bg-sunken); border-color: var(--k-accent); }
    .theme-toggle:focus-visible { outline: 3px solid var(--k-focus); outline-offset: 2px; }
    .menu-toggle { display: none; background: var(--k-bg-elevated); border: 1px solid var(--k-border); border-radius: 8px; width: 40px; height: 38px; padding: 0.5rem; cursor: pointer; }
    .menu-toggle span { display: block; height: 2px; background: var(--k-text); margin: 4px 0; }
    .search-row { padding-bottom: 0.7rem; max-width: 560px; margin-left: auto; }
    @media (max-width: 1080px) {
      .primary-nav { position: absolute; top: 100%; left: 0; right: 0; background: var(--k-bg-elevated); border-bottom: 1px solid var(--k-border); padding: 1rem; display: none; flex-direction: column; gap: 0.6rem; margin: 0; }
      .primary-nav.open { display: flex; }
      .menu-toggle { display: block; order: 3; }
      .header-tools { order: 2; }
      .search-row { max-width: none; }
    }
  `],
})
export class SiteHeader {
  nav = PRIMARY_NAV;
  site = SITE;
  theme = inject(ThemeService);
  menuOpen = signal(false);
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FOOTER_COLUMNS, SITE, REPO_LINKS } from '../../core/data/site';

interface FooterLink {
  label: string;
  route?: string;
  external?: string;
}

interface FooterColumn {
  title: string;
  items: FooterLink[];
}

const FOOTER_GROUPS = new Map(FOOTER_COLUMNS.map(c => [c.title, c.items] as const));
const linksFor = (title: string): FooterLink[] => FOOTER_GROUPS.get(title) ?? [];
const withoutExternal = (items: FooterLink[]): FooterLink[] => items.filter(i => !i.external);

const DOCUMENTATION_LINKS: FooterLink[] = [
  { label: 'Documentation', route: '/docs' },
  { label: 'FAQ', route: '/docs/faq' },
  { label: 'Versioning', route: '/docs/versioning' },
  { label: 'API reference', route: '/docs/api-reference' },
];

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-brand-heading">
              <svg class="footer-logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
                <rect width="32" height="32" rx="7" fill="var(--k-primary)"/>
                <path d="M10 8v16M10 16l9-8M10 16l9 8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="22" cy="16" r="2.4" fill="var(--k-accent)"/>
              </svg>
              <strong class="wordmark">KARKAIN</strong>
            </div>
            <p>{{ site.tagline }}</p>
            <p class="muted">General-purpose programming language and developer platform.</p>
            <p class="muted domain-note">Canonical site: https://ajit-ai.github.io/Karkain-Official-Website/</p>
          </div>
          <div class="footer-col" *ngFor="let col of columns">
            <h2>{{ col.title }}</h2>
            <ul>
              <li *ngFor="let item of col.items">
                <a *ngIf="item.route" [routerLink]="item.route">{{ item.label }}</a>
                <a *ngIf="item.external" [href]="item.external" target="_blank" rel="noopener noreferrer">{{ item.label }}</a>
              </li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>Karkain . MIT licensed . <a [href]="links.license" target="_blank" rel="noopener noreferrer">License</a></span>
          <span><a [href]="links.org" target="_blank" rel="noopener noreferrer">GitHub organization</a></span>
          <span><a [href]="links.website" target="_blank" rel="noopener noreferrer">Website repository</a></span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer { border-top: 1px solid var(--k-border); background: var(--k-bg-sunken); padding: 2.5rem 0 1.5rem; margin-top: 3rem; }
    .footer-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr)); gap: 1.75rem; }
    .footer-brand-heading { display: flex; align-items: center; gap: .55rem; }
    .footer-logo { width: 30px; height: 30px; flex: none; }
    .wordmark { font-size: 1.1rem; letter-spacing: 0.02em; }
    .muted { color: var(--k-text-muted); font-size: 0.85rem; }
    .domain-note { font-size: 0.75rem; }
    .footer-col h2 { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--k-text-muted); margin: 0 0 0.6rem; }
    .footer-col ul { list-style: none; padding: 0; margin: 0; }
    .footer-col li { margin: 0.2rem 0; }
    .footer-col a { display: inline-block; padding: 0.25rem 0; color: var(--k-text); font-size: 0.9rem; }
    .footer-col a:hover { color: var(--k-accent); text-decoration: none; }
    .footer-bottom { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; border-top: 1px solid var(--k-border); margin-top: 1.5rem; padding-top: 1rem; font-size: 0.82rem; color: var(--k-text-muted); }
    @media (max-width: 1100px) {
      .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .footer-brand { grid-column: 1 / -1; }
    }
    @media (max-width: 600px) {
      .footer-grid { grid-template-columns: minmax(0, 1fr); }
      .footer-brand { grid-column: auto; }
    }
  `],
})
export class SiteFooter {
  site = SITE;
  columns: FooterColumn[] = [
    { title: 'Language & Compiler', items: [...linksFor('Language'), ...linksFor('Compiler')] },
    { title: 'Learning & Documentation', items: [...linksFor('Learn'), ...DOCUMENTATION_LINKS] },
    { title: 'Ecosystem & Community', items: [...linksFor('Ecosystem'), ...withoutExternal(linksFor('Project'))] },
  ];
  links = REPO_LINKS;
}

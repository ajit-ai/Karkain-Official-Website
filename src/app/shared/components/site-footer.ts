import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FOOTER_COLUMNS, SITE, REPO_LINKS } from '../../core/data/site';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <strong class="wordmark">KARKAIN</strong>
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
    .footer-grid { display: grid; grid-template-columns: 1.4fr repeat(auto-fit, minmax(150px, 1fr)); gap: 1.5rem; }
    .wordmark { font-size: 1.1rem; letter-spacing: 0.02em; }
    .muted { color: var(--k-text-muted); font-size: 0.85rem; }
    .domain-note { font-size: 0.75rem; }
    .footer-col h2 { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--k-text-muted); margin: 0 0 0.6rem; }
    .footer-col ul { list-style: none; padding: 0; margin: 0; }
    .footer-col li { margin: 0.35rem 0; }
    .footer-col a { color: var(--k-text); font-size: 0.9rem; }
    .footer-bottom { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; border-top: 1px solid var(--k-border); margin-top: 1.5rem; padding-top: 1rem; font-size: 0.82rem; color: var(--k-text-muted); }
    @media (max-width: 600px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
  `],
})
export class SiteFooter {
  site = SITE;
  columns = FOOTER_COLUMNS;
  links = REPO_LINKS;
}

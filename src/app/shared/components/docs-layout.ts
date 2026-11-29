import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DOCS_NAV } from '../../core/data/docs-content';

@Component({
  selector: 'app-docs-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="docs-layout container">
      <aside class="docs-sidebar" aria-label="Documentation navigation">
        <div class="version-selector">
          <label for="doc-version">Version</label>
          <select id="doc-version" [attr.aria-label]="'Documentation version'">
            <option value="v1.1.0">v1.1.0 (historical stable)</option>
            <option value="v1.2.0">v1.2.0 (current stable)</option>
            <option value="v1.2.38">v1.2.38 (development state, not a release)</option>
            <option value="v1.3.0" disabled>v1.3.0 (prepared, not open)</option>
          </select>
        </div>
        <nav>
          <div class="nav-section" *ngFor="let s of sections">
            <h2>{{ s.title }}</h2>
            <ul>
              <li *ngFor="let i of s.items">
                <a [routerLink]="i.route" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">{{ i.title }}</a>
              </li>
            </ul>
          </div>
        </nav>
      </aside>
      <div class="docs-content"><ng-content /></div>
    </div>
  `,
  styles: [`
    .docs-layout { display: grid; grid-template-columns: 240px minmax(0,1fr); gap: 2rem; padding: 1.5rem 1.25rem; }
    .docs-sidebar { position: sticky; top: 120px; align-self: start; max-height: calc(100vh - 140px); overflow-y: auto; font-size: 0.88rem; }
    .version-selector { margin-bottom: 1rem; }
    .version-selector label { display:block; font-size:0.75rem; color: var(--k-text-muted); margin-bottom:0.3rem; }
    .version-selector select { width:100%; padding:0.4rem; border-radius:8px; border:1px solid var(--k-border); background: var(--k-bg-sunken); color: var(--k-text); }
    .nav-section h2 { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--k-text-muted); margin: 1rem 0 0.4rem; }
    .nav-section ul { list-style: none; padding: 0; margin: 0; }
    .nav-section li { margin: 0.25rem 0; }
    .nav-section a { color: var(--k-text); display: block; padding: 0.2rem 0.4rem; border-radius: 6px; }
    .nav-section a.active { color: var(--k-accent); background: var(--k-bg-elevated); }
    @media (max-width: 900px) { .docs-layout { grid-template-columns: 1fr; } .docs-sidebar { position: static; max-height: none; } }
  `],
})
export class DocsLayout {
  sections = DOCS_NAV;
  @Input() version = 'v1.1.0';
}

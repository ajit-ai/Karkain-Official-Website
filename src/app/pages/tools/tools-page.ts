import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { Catalogue } from '../../shared/components/catalogue';
import { DEV_TOOLS, DEV_TOOL_CATEGORIES } from '../../core/data/devtools';

@Component({
  selector: 'app-tools-page',
  standalone: true,
  imports: [CommonModule, RouterLink, Catalogue],
  template: `
    <div class="container page">
      <header class="page-header">
        <h1>Developer Tools</h1>
        <p class="lede">Karkain IDE, code editor, project manager, build manager, formatter, debugger, testing, language server, compiler utilities, playground. Only verified available functionality is marked available; planned tools are clearly labelled.</p>
      </header>

      <h2>Featured</h2>
      <div class="grid grid-3">
        <a class="card link-card" routerLink="/tools/playground"><h3>Playground</h3><p>Planned secure browser sandbox.</p></a>
        <a class="card link-card" routerLink="/tools/registry"><h3>Package registry</h3><p>Future-ready discovery.</p></a>
        <div class="card" aria-disabled="true"><h3>Karkain IDE</h3><p>Headless-first CLI/TUI + local service. In development; no dedicated page yet - see the catalogue below.</p></div>
      </div>

      <h2>Tool catalogue</h2>
      <app-catalogue [entries]="tools" />
      <p class="muted">Categories: {{ categories.join(', ') }}</p>
    </div>
  `,
  styles: [`
    .page { padding: 1.5rem 1.25rem; }
    .page-header { margin-bottom: 1.5rem; }
    .lede { color: var(--k-text-muted); max-width: 72ch; }
    h2 { margin-top: 2rem; }
    .link-card { text-decoration: none; color: var(--k-text); display: block; }
    .link-card:hover { border-color: var(--k-accent); }
    .link-card h3 { margin: 0 0 0.4rem; color: var(--k-text-strong); }
    .muted { color: var(--k-text-muted); font-size: 0.85rem; }
  `],
})
export class ToolsPage implements OnInit {
  tools = DEV_TOOLS;
  categories = DEV_TOOL_CATEGORIES;
  constructor() { inject(SeoService).set({ title: 'Developer Tools', description: 'Karkain developer tools.', path: '/tools' }); }
  ngOnInit(): void {}
}

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { Catalogue } from '../../shared/components/catalogue';
import { STDLIB_MODULES, STDLIB_NOT_IMPORTABLE, STDLIB_NOT_PRESENT, ADVANCED_LIBRARY_PROGRAMME_NOTE, StdlibModule } from '../../core/data/stdlib';
import { CodeBlock } from '../../shared/components/code-block';
import { StatusBadge } from '../../shared/components/status-badge';

const KARKAIN = 'https://github.com/ajit-ai/Karkain';

@Component({
  selector: 'app-stdlib-page',
  standalone: true,
  imports: [CommonModule, RouterLink, Catalogue, CodeBlock, StatusBadge],
  template: `
    <div class="container page">
      <ng-container *ngIf="!module">
        <header class="page-header">
          <h1>Standard Library</h1>
          <p class="lede">Importable <code>std.*</code> modules reported byte-identical on both engines (Go front end + self-hosted kcc) under the Phase 132 API freeze. The v1.1.0 release had 10 importable modules; the additional entries below are v1.2.x development state. Function counts are documented counts, not independently gate-verified. Plus an advanced independent-library programme in separate repositories.</p>
        </header>

        <h2>Core standard-library modules</h2>
        <app-catalogue [entries]="modules" />

        <h2>Using a module</h2>
        <app-code-block language="kark" [code]="example" />

        <h2>Present but not importable</h2>
        <div class="table-scroll"><table class="data">
          <thead><tr><th>Module</th><th>Status</th><th>Note</th></tr></thead>
          <tbody><tr *ngFor="let m of notImportable"><td>{{ m.module }}</td><td><app-status-badge [status]="m.status" /></td><td>{{ m.note }}</td></tr></tbody>
        </table></div>

        <h2>Not present (tracked needs)</h2>
        <p>These modules do not exist in the repository: <code *ngFor="let n of notPresent">{{ n }} </code></p>

        <h2>Advanced independent-library programme</h2>
        <p>{{ advancedNote }}</p>
        <p><a routerLink="/ecosystem/libraries">Independent libraries -></a> . <a routerLink="/ecosystem/frameworks">34 frameworks -></a></p>

        <p class="source">Source of truth: <a [href]="stdlibDocs" target="_blank" rel="noopener noreferrer">Karkain stdlib docs</a> . <a [href]="stdlibSrc" target="_blank" rel="noopener noreferrer">stdlib/ sources</a></p>
      </ng-container>

      <!-- per-module page -->
      <ng-container *ngIf="module">
        <header class="page-header">
          <a class="back" routerLink="/stdlib"><- Standard library</a>
          <h1><code>{{ module.module }}</code></h1>
          <p class="lede">{{ module.purpose }}</p>
          <app-status-badge [status]="module.status" />
        </header>
        <div class="grid grid-2 meta-grid">
          <div class="card"><h3>Category</h3><p>{{ module.category }}</p></div>
          <div class="card"><h3>Functions</h3><p>{{ module.functions ?? 'see source' }}</p></div>
          <div class="card"><h3>Karkain compatibility</h3><p>{{ module.karkainCompatibility ?? 'see source' }}</p></div>
          <div class="card"><h3>License</h3><p>{{ module.license ?? 'MIT (Karkain project); see repository' }}</p></div>
        </div>
        <p *ngIf="module.note" class="note">{{ module.note }}</p>
        <app-code-block language="kark" [code]="'import ' + module.module + '\\n\\nfunc main() {\\n    // call ' + module.module + ' functions; verify exact API in source\\n}'" />
        <p class="source">Source: <a [href]="module.repositoryUrl" target="_blank" rel="noopener noreferrer">repository</a> <span *ngIf="module.documentationUrl">. <a [href]="module.documentationUrl" target="_blank" rel="noopener noreferrer">documentation</a></span></p>
      </ng-container>
    </div>
  `,
  styles: [`
    .page { padding: 1.5rem 1.25rem; }
    .page-header { margin-bottom: 1.25rem; }
    .lede { color: var(--k-text-muted); max-width: 70ch; }
    h2 { margin-top: 2rem; }
    .meta-grid { margin: 1rem 0; }
    .back { font-size: 0.85rem; }
    .note { color: var(--k-text-muted); border-left: 2px solid var(--k-border); padding-left: 0.6rem; }
    .source { color: var(--k-text-muted); font-size: 0.85rem; margin-top: 1.5rem; }
  `],
})
export class StdlibPage implements OnInit {
  modules = STDLIB_MODULES;
  notImportable = STDLIB_NOT_IMPORTABLE;
  notPresent = STDLIB_NOT_PRESENT;
  advancedNote = ADVANCED_LIBRARY_PROGRAMME_NOTE;
  stdlibDocs = `${KARKAIN}/tree/develop/docs/source/stdlib`;
  stdlibSrc = `${KARKAIN}/tree/develop/stdlib`;
  example = 'import std.string\nimport std.crypto\n\nfunc main() {\n    println(std.string.to_upper("karkain"))\n    println(sha256("abc"))\n}';
  module: StdlibModule | null = null;

  private route = inject(ActivatedRoute);
  private seo = inject(SeoService);

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('module');
    if (slug) {
      this.module = this.modules.find(m => m.docPage === slug || m.module === slug || m.name === slug) ?? null;
      this.seo.set({ title: this.module?.module ?? 'Standard library', description: this.module?.purpose ?? 'Karkain standard library', path: `/stdlib/${slug}` });
    } else {
      this.seo.set({ title: 'Standard Library', description: 'Karkain standard library catalogue.', path: '/stdlib' });
    }
  }
}

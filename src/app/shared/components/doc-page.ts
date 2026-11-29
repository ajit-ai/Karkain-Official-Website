import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DocPage } from '../../core/models/content.models';
import { CodeBlock } from './code-block';
import { StatusBadge } from './status-badge';
import { Breadcrumbs, Crumb } from './breadcrumbs';

@Component({
  selector: 'app-doc-page',
  standalone: true,
  imports: [CommonModule, RouterLink, CodeBlock, StatusBadge, Breadcrumbs],
  template: `
    <article class="doc">
      <app-breadcrumbs [items]="crumbs" />
      <header class="doc-header">
        <h1>{{ page.title }}</h1>
        <p class="lede">{{ page.description }}</p>
        <div class="status-row" *ngIf="page.status">
          <app-status-badge [status]="page.status" />
          <span class="status-note" *ngIf="page.statusNote">{{ page.statusNote }}</span>
        </div>
      </header>

      <nav class="toc" *ngIf="toc.length > 1" aria-label="On this page">
        <h2>On this page</h2>
        <ul><li *ngFor="let h of toc"><a [routerLink]="[]" [fragment]="h.id">{{ h.text }}</a></li></ul>
      </nav>

      <div class="prose doc-body">
        <ng-container *ngFor="let b of page.blocks; let i = index" [ngSwitch]="b.type">
          <p *ngSwitchCase="'p'">{{ $any(b).text }}</p>
          <h2 *ngSwitchCase="'h2'" [id]="$any(b).id || ('h-' + i)">{{ $any(b).text }}</h2>
          <h3 *ngSwitchCase="'h3'" [id]="$any(b).id">{{ $any(b).text }}</h3>
          <ng-container *ngSwitchCase="'list'">
            <ol *ngIf="$any(b).ordered"><li *ngFor="let item of $any(b).items">{{ item }}</li></ol>
            <ul *ngIf="!$any(b).ordered"><li *ngFor="let item of $any(b).items">{{ item }}</li></ul>
          </ng-container>
          <app-code-block *ngSwitchCase="'code'" [code]="$any(b).code" [language]="$any(b).language || 'kark'" [title]="$any(b).title" [output]="$any(b).output" />
          <aside class="note" *ngSwitchCase="'note'" [class.warning]="$any(b).kind==='warning'" [class.experimental]="$any(b).kind==='experimental'" [class.planned]="$any(b).kind==='planned'">
            <strong *ngIf="$any(b).title">{{ $any(b).title }}</strong>
            <p>{{ $any(b).text }}</p>
          </aside>
          <div class="table-scroll" *ngSwitchCase="'table'">
            <table class="data">
              <thead><tr><th *ngFor="let h of $any(b).headers">{{ h }}</th></tr></thead>
              <tbody><tr *ngFor="let row of $any(b).rows"><td *ngFor="let cell of row">{{ cell }}</td></tr></tbody>
            </table>
          </div>
          <p *ngSwitchCase="'status'" class="status-inline"><app-status-badge [status]="$any(b).status" /> <span>{{ $any(b).text }}</span></p>
        </ng-container>
      </div>

      <footer class="doc-footer" *ngIf="page.sources?.length">
        <h2 class="sources-title">Source of truth</h2>
        <ul><li *ngFor="let s of page.sources"><a [href]="s.url" target="_blank" rel="noopener noreferrer">{{ s.label }}</a></li></ul>
      </footer>

      <nav class="pager" aria-label="Previous and next" *ngIf="prev || next">
        <a class="pager-link" *ngIf="prev" [routerLink]="prev.route">&lt;- {{ prev.title }}</a>
        <a class="pager-link pager-next" *ngIf="next" [routerLink]="next.route">{{ next.title }} -&gt;</a>
      </nav>

      <nav class="related" *ngIf="page.related?.length" aria-label="Related documentation">
        <h2>Related</h2>
        <ul><li *ngFor="let r of page.related"><a [routerLink]="r.route">{{ r.title }}</a></li></ul>
      </nav>
    </article>
  `,
  styles: [`
    .doc { max-width: 820px; }
    .doc-header { border-bottom: 1px solid var(--k-border); padding-bottom: 1rem; margin-bottom: 1.25rem; }
    .doc-header h1 { margin: 0.2rem 0; }
    .lede { color: var(--k-text-muted); margin: 0.4rem 0 0; }
    .status-row { display: flex; gap: 0.6rem; align-items: center; margin-top: 0.75rem; flex-wrap: wrap; }
    .status-note { font-size: 0.85rem; color: var(--k-text-muted); }
    .note { border: 1px solid var(--k-border); border-left: 3px solid var(--k-accent); background: var(--k-bg-elevated); border-radius: 8px; padding: 0.75rem 1rem; margin: 1rem 0; }
    .note.warning { border-left-color: var(--k-warning); }
    .note.experimental { border-left-color: var(--k-accent); }
    .note.planned { border-left-color: var(--k-text-muted); }
    .note p { margin: 0.3rem 0 0; }
    .status-inline { display: flex; gap: 0.5rem; align-items: center; }
    .doc-footer { margin-top: 2rem; border-top: 1px solid var(--k-border); padding-top: 1rem; }
    .sources-title { font-size: 1rem; }
    .related { margin-top: 1.5rem; }
    .related ul { padding-left: 1.2rem; }
    .pager { display: flex; justify-content: space-between; gap: 1rem; margin-top: 2rem; border-top: 1px solid var(--k-border); padding-top: 1rem; }
    .pager-link { color: var(--k-link); }
    .pager-next { margin-left: auto; text-align: right; }
    .toc { background: var(--k-bg-elevated); border: 1px solid var(--k-border); border-radius: 10px; padding: 0.75rem 1rem; margin-bottom: 1.5rem; font-size: 0.88rem; }
    .toc h2 { margin: 0 0 0.4rem; font-size: 0.9rem; }
    .toc ul { margin: 0; padding-left: 1.1rem; }
  `],
})
export class DocPageComponent {
  @Input({ required: true }) page!: DocPage;
  @Input() crumbs: Crumb[] = [];
  @Input() prev?: { title: string; route: string };
  @Input() next?: { title: string; route: string };

  get toc(): { id: string; text: string }[] {
    const out: { id: string; text: string }[] = [];
    this.page.blocks.forEach((b, i) => {
      if (b.type === 'h2') out.push({ id: b.id || 'h-' + i, text: b.text });
    });
    return out;
  }
}

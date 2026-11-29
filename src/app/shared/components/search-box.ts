import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SearchService, SearchResult } from '../../core/services/search.service';

@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="search" role="search">
      <label class="visually-hidden" [attr.for]="inputId">Search Karkain documentation and ecosystem</label>
      <input
        [id]="inputId"
        type="search"
        placeholder="Search docs, language, ecosystem..."
        [ngModel]="query()"
        (ngModelChange)="onQuery($event)"
        (keydown.enter)="goFirst()"
        (focus)="open.set(true)"
        (keydown.escape)="open.set(false)"
        autocomplete="off"
        aria-label="Search Karkain documentation and ecosystem"
      />
      <button type="button" class="search-btn" (click)="goFirst()" aria-label="Search">Search</button>
      <div class="results" *ngIf="open() && query().trim()" role="listbox">
        <a class="result" *ngFor="let r of results()" [routerLink]="r.route" (click)="open.set(false)">
          <span class="result-title">{{ r.title }}</span>
          <span class="result-kind">{{ r.kind }}</span>
          <span class="result-sub" *ngIf="r.subtitle">{{ r.subtitle }}</span>
        </a>
        <p class="no-results" *ngIf="results().length === 0">No results for "{{ query() }}".</p>
      </div>
    </div>
  `,
  styles: [`
    .search { position: relative; display: flex; gap: 0.4rem; width: 100%; }
    input { flex: 1; min-width: 0; padding: 0.55rem 0.75rem; border-radius: 8px; border: 1px solid var(--k-border); background: var(--k-bg-sunken); color: var(--k-text); font-size: 0.9rem; }
    .search-btn { background: var(--k-primary); color: #fff; border: 0; border-radius: 8px; padding: 0.55rem 0.9rem; cursor: pointer; font-weight: 600; }
    .results { position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 50; background: var(--k-bg-elevated); border: 1px solid var(--k-border); border-radius: 10px; max-height: 60vh; overflow-y: auto; box-shadow: 0 12px 40px rgba(0,0,0,0.4); }
    .result { display: grid; grid-template-columns: 1fr auto; gap: 0.2rem 0.75rem; padding: 0.55rem 0.75rem; border-bottom: 1px solid var(--k-border); }
    .result:hover { background: var(--k-bg-sunken); text-decoration: none; }
    .result-title { color: var(--k-text-strong); font-weight: 600; }
    .result-kind { font-size: 0.72rem; color: var(--k-accent); text-transform: uppercase; letter-spacing: 0.04em; }
    .result-sub { grid-column: 1 / -1; font-size: 0.8rem; color: var(--k-text-muted); }
    .no-results { padding: 0.75rem; color: var(--k-text-muted); margin: 0; }
  `],
})
export class SearchBox {
  private search = inject(SearchService);
  private router = inject(Router);
  query = signal('');
  results = signal<SearchResult[]>([]);
  open = signal(false);
  inputId = 'karkain-search-' + Math.random().toString(36).slice(2, 8);

  onQuery(q: string): void {
    this.query.set(q);
    this.results.set(this.search.search(q));
    this.open.set(true);
  }

  goFirst(): void {
    const first = this.results()[0];
    if (first) { this.router.navigateByUrl(first.route); this.open.set(false); }
  }
}

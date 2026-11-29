import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CatalogueEntry, CapabilityStatus } from '../../core/models/content.models';
import { StatusBadge } from './status-badge';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusBadge],
  template: `
    <div class="catalogue-controls">
      <input type="search" [ngModel]="query()" (ngModelChange)="query.set($event)" placeholder="Filter by name, description, repository..." aria-label="Filter catalogue" />
      <select [ngModel]="category()" (ngModelChange)="category.set($event)" aria-label="Filter by category" *ngIf="categories().length > 1">
        <option value="">All categories</option>
        <option *ngFor="let c of categories()" [value]="c">{{ c }}</option>
      </select>
      <span class="count" aria-live="polite">{{ filtered().length }} of {{ entries.length }}</span>
    </div>

    <div class="grid grid-3">
      <article class="card entry" *ngFor="let e of filtered()">
        <header>
          <h3>{{ e.name }}</h3>
          <app-status-badge [status]="e.status" />
        </header>
        <p class="purpose" *ngIf="e.purpose">{{ e.purpose }}</p>
        <p class="desc" *ngIf="e.description">{{ e.description }}</p>
        <p class="note" *ngIf="e.note">{{ e.note }}</p>
        <dl class="meta">
          <div *ngIf="e.category"><dt>Category</dt><dd>{{ e.category }}</dd></div>
          <div *ngIf="e.version"><dt>Version</dt><dd>{{ e.version }}</dd></div>
          <div *ngIf="e.karkainCompatibility"><dt>Karkain compatibility</dt><dd>{{ e.karkainCompatibility }}</dd></div>
          <div *ngIf="e.license"><dt>License</dt><dd>{{ e.license }}</dd></div>
        </dl>
        <div class="links">
          <a *ngIf="e.repositoryUrl" [href]="e.repositoryUrl" target="_blank" rel="noopener noreferrer">Repository</a>
          <a *ngIf="e.documentationUrl" [href]="e.documentationUrl" target="_blank" rel="noopener noreferrer">Documentation</a>
        </div>
      </article>
    </div>
    <p class="empty" *ngIf="filtered().length === 0">No entries match your filter.</p>
  `,
  styles: [`
    .catalogue-controls { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; margin-bottom: 1rem; }
    input, select { padding: 0.5rem 0.7rem; border-radius: 8px; border: 1px solid var(--k-border); background: var(--k-bg-sunken); color: var(--k-text); }
    input { flex: 1; min-width: 200px; }
    .count { color: var(--k-text-muted); font-size: 0.85rem; }
    .entry header { display: flex; justify-content: space-between; align-items: start; gap: 0.5rem; }
    .entry h3 { margin: 0; font-size: 1.02rem; }
    .purpose { color: var(--k-text); margin: 0.5rem 0 0.25rem; font-size: 0.92rem; }
    .desc { color: var(--k-text-muted); font-size: 0.9rem; }
    .note { color: var(--k-text-muted); font-size: 0.82rem; border-left: 2px solid var(--k-border); padding-left: 0.6rem; }
    .meta { display: grid; gap: 0.3rem; margin: 0.6rem 0; font-size: 0.8rem; }
    .meta div { display: flex; gap: 0.5rem; }
    .meta dt { color: var(--k-text-muted); min-width: 9rem; }
    .meta dd { margin: 0; }
    .links { display: flex; gap: 1rem; font-size: 0.85rem; margin-top: 0.5rem; }
    .empty { color: var(--k-text-muted); padding: 1rem; }
  `],
})
export class Catalogue {
  @Input({ required: true }) entries: CatalogueEntry[] = [];
  query = signal('');
  category = signal('');

  categories = computed(() => {
    const set = new Set<string>();
    for (const e of this.entries) if (e.category) set.add(e.category);
    return [...set].sort();
  });

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const c = this.category();
    return this.entries.filter(e => {
      if (c && e.category !== c) return false;
      if (!q) return true;
      const hay = [e.name, e.description, e.purpose, e.category, e.repositoryUrl, e.karkainCompatibility, e.note, e.version, e.license].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(q);
    });
  });

  // expose type for template strictness
  readonly _statusType!: CapabilityStatus;
}

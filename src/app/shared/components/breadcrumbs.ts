import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface Crumb { label: string; route?: string; }

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol>
        <li *ngFor="let c of items; let last = last">
          <a *ngIf="c.route && !last" [routerLink]="c.route">{{ c.label }}</a>
          <span *ngIf="last" aria-current="page">{{ c.label }}</span>
          <span *ngIf="!last" class="sep" aria-hidden="true">/</span>
        </li>
      </ol>
    </nav>
  `,
  styles: [`
    .crumbs { font-size: 0.82rem; color: var(--k-text-muted); margin-bottom: 1rem; }
    ol { list-style: none; display: flex; flex-wrap: wrap; gap: 0.4rem; padding: 0; margin: 0; }
    .sep { margin-left: 0.4rem; opacity: 0.5; }
  `],
})
export class Breadcrumbs { @Input() items: Crumb[] = []; }

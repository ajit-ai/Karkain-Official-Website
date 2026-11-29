import { Component, Input, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../core/services/seo.service';

export interface IndexLink { title: string; route: string; description?: string; }

@Component({
  selector: 'app-section-index',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container page">
      <header class="page-header">
        <h1>{{ title }}</h1>
        <p class="lede">{{ lede }}</p>
      </header>
      <ng-content />
      <div class="grid grid-3" *ngIf="links.length">
        <a class="card link-card" *ngFor="let l of links" [routerLink]="l.route">
          <h3>{{ l.title }}</h3>
          <p *ngIf="l.description">{{ l.description }}</p>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 1.5rem 1.25rem; }
    .page-header { margin-bottom: 1.5rem; }
    .lede { color: var(--k-text-muted); max-width: 70ch; }
    .link-card { text-decoration: none; color: var(--k-text); display: block; }
    .link-card:hover { border-color: var(--k-accent); }
    .link-card h3 { margin: 0 0 0.4rem; color: var(--k-text-strong); font-size: 1rem; }
    .link-card p { margin: 0; color: var(--k-text-muted); font-size: 0.88rem; }
  `],
})
export class SectionIndex implements OnInit {
  @Input() title = '';
  @Input() lede = '';
  @Input() links: IndexLink[] = [];
  @Input() seoPath = '';

  ngOnInit(): void {
    inject(SeoService).set({ title: this.title, description: this.lede || this.title, path: this.seoPath });
  }
}

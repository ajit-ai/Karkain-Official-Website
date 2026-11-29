import { Component, Input, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../core/services/seo.service';

export interface IndexLink { title: string; route: string; description?: string; }
export interface IndexLogo { name: string; src: string; }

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
      <div class="language-logos" *ngIf="logos?.length" aria-label="Languages compared">
        <div class="language-logo" *ngFor="let l of logos ?? []">
          <img [src]="l.src" [alt]="l.name + ' logo'" width="30" height="30" loading="lazy" />
          <span>{{ l.name }}</span>
        </div>
      </div>
      <ng-content />
      <div class="grid grid-3" *ngIf="links?.length">
        <a class="card link-card" *ngFor="let l of links ?? []" [routerLink]="l.route">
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
    .language-logos { display: flex; flex-wrap: wrap; gap: .6rem; margin: 0 0 1.5rem; }
    .language-logo { display: flex; align-items: center; gap: .4rem; padding: .35rem .55rem; border: 1px solid var(--k-border); border-radius: 8px; background: var(--k-bg-elevated); }
    .language-logo img { width: 30px; height: 30px; object-fit: contain; }
    .language-logo span { font-size: .85rem; color: var(--k-text-muted); }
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
  @Input() logos: IndexLogo[] = [];

  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.set({ title: this.title, description: this.lede || this.title, path: this.seoPath });
  }
}

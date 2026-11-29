import { Component, Input, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DocPage } from '../core/models/content.models';
import { SeoService } from '../core/services/seo.service';
import { DocPageComponent } from '../shared/components/doc-page';

@Component({
  selector: 'app-doc-page-host',
  standalone: true,
  imports: [CommonModule, DocPageComponent],
  template: `<div class="container page"><app-doc-page [page]="page" [crumbs]="crumbs" [prev]="prev" [next]="next" /></div>`,
  styles: ['.page { padding: 1.5rem 1.25rem; }'],
})
export class DocPageHost implements OnInit {
  @Input() pages: DocPage[] = [];
  @Input() section = '';
  @Input() sectionRoute = '';
  @Input() slug = 'overview';

  page!: DocPage;
  crumbs: { label: string; route?: string }[] = [];
  prev?: { title: string; route: string };
  next?: { title: string; route: string };

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private seo = inject(SeoService);

  ngOnInit(): void {
    const paramSlug = this.route.snapshot.paramMap.get('slug') ?? this.route.snapshot.paramMap.get('id');
    const slug = paramSlug ?? this.slug;
    const found = this.pages.find(p => p.slug === slug);
    if (!found) {
      this.router.navigateByUrl('/not-found');
      return;
    }
    this.page = found;
    this.crumbs = [
      { label: 'Home', route: '/' },
      { label: this.section, route: this.sectionRoute },
      { label: found.title },
    ];

    const ordered = this.pages;
    const idx = ordered.indexOf(found);
    const toLink = (p?: DocPage): { title: string; route: string } | undefined => {
      if (!p) return undefined;
      const route = p.route ?? (this.sectionRoute + '/' + p.slug).replace(/\/\//g, '/');
      return { title: p.title, route };
    };
    this.prev = idx > 0 ? toLink(ordered[idx - 1]) : undefined;
    this.next = idx >= 0 && idx < ordered.length - 1 ? toLink(ordered[idx + 1]) : undefined;

    this.seo.set({ title: found.title, description: found.description, path: found.route, type: 'article' });
  }
}

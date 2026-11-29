import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../core/services/seo.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container page">
      <h1>404 - Page not found</h1>
      <p>The page you're looking for doesn't exist or has moved.</p>
      <div class="links">
        <a class="btn" routerLink="/">Home</a>
        <a class="btn btn-secondary" routerLink="/docs">Documentation</a>
        <a class="btn btn-secondary" routerLink="/language">Language</a>
      </div>
    </div>
  `,
  styles: ['.page{padding:3rem 1.25rem;text-align:center}', '.links{display:flex;gap:.6rem;justify-content:center;margin-top:1.5rem;flex-wrap:wrap}'],
})
export class NotFoundPage { constructor() { inject(SeoService).set({ title: '404 Not found', description: 'Page not found.', path: '/not-found' }); } }

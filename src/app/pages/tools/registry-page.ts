import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { StatusBadge } from '../../shared/components/status-badge';

@Component({
  selector: 'app-registry-page',
  standalone: true,
  imports: [CommonModule, RouterLink, StatusBadge],
  template: `
    <div class="container page">
      <header class="page-header"><h1>Package registry</h1><app-status-badge status="planned" /></header>
      <p class="lede">Future-ready ecosystem discovery interface.</p>
      <div class="notice"><strong>No operated live package registry exists.</strong> Package management uses local resolution + lockfiles via <code>karkain pkg</code> / <code>karkain workspace</code>. A v1.2.29 remote-registry client gate is recorded in the compiler repository, but no public registry service is operated. This is a prepared discovery experience, not a pretend registry, and execution/full functionality remains unavailable.</div>
      <p>Browse verified independent projects in the meantime: <a routerLink="/ecosystem/libraries">libraries</a>, <a routerLink="/ecosystem/frameworks">frameworks</a>, <a routerLink="/ecosystem/sdks">SDKs</a>, <a routerLink="/ecosystem/applications">applications</a>.</p>
    </div>
  `,
  styles: ['.page{padding:1.5rem 1.25rem}', '.lede{color:var(--k-text-muted)}', '.notice{border:1px solid var(--k-border);border-left:3px solid var(--k-accent);border-radius:8px;padding:.75rem 1rem;margin:1rem 0;background:var(--k-bg-elevated)}'],
})
export class RegistryPage { constructor() { inject(SeoService).set({ title: 'Package Registry', description: 'Future-ready package registry discovery.', path: '/tools/registry' }); } }

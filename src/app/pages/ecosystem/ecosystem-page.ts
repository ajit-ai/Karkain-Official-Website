import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { Catalogue } from '../../shared/components/catalogue';
import { FRAMEWORKS, FRAMEWORK_COUNT, FRAMEWORK_SOURCE } from '../../core/data/frameworks';
import { SDKS, SDK_FAMILIES, SDK_SOURCE } from '../../core/data/sdks';
import { APPLICATIONS, APPLICATION_ROADMAP_NOTE, APPLICATIONS_REPO, APPLICATION_COUNT } from '../../core/data/applications';

@Component({
  selector: 'app-ecosystem-page',
  standalone: true,
  imports: [CommonModule, RouterLink, Catalogue],
  template: `
    <div class="container page">
      <!-- Ecosystem home -->
      <ng-container *ngIf="view === 'home'">
        <header class="page-header"><h1>Ecosystem</h1><p class="lede">Five product families. Preserve existing project identities; no invented repository URLs or statuses. Qualification is tied to a stable v1.3.0 baseline if and when that version is opened.</p></header>
        <div class="grid grid-3">
          <a class="card link-card" routerLink="/ecosystem/libraries"><h3>1. Karkain Libraries</h3><p>Standard library + advanced independent-library programme.</p></a>
          <a class="card link-card" routerLink="/ecosystem/sdks"><h3>2. Karkain SDKs</h3><p>Six coordinated SDK families.</p></a>
          <a class="card link-card" routerLink="/ecosystem/frameworks"><h3>3. Karkain Frameworks</h3><p>{{ frameworkCount }} framework projects.</p></a>
          <a class="card link-card" routerLink="/ecosystem/applications"><h3>4. Karkain Applications</h3><p>Real-world capability laboratory; {{ appCount }} existing applications.</p></a>
          <a class="card link-card" routerLink="/tools"><h3>5. Karkain Developer Tools</h3><p>IDE, editor, tooling, playground.</p></a>
          <a class="card link-card" routerLink="/ecosystem/registry"><h3>Package registry</h3><p>Future-ready discovery; no live registry.</p></a>
        </div>
      </ng-container>

      <!-- Libraries -->
      <ng-container *ngIf="view === 'libraries'">
        <header class="page-header"><h1>Karkain Libraries</h1><p class="lede">Core standard-library modules plus an advanced independent-library programme in separate repositories. Libraries are prepared in parallel; qualification follows a stable v1.3.0 baseline if opened.</p></header>
        <div class="grid grid-2">
          <a class="card link-card" routerLink="/stdlib"><h3>Core standard library</h3><p>Verified importable std.* modules.</p></a>
          <a class="card link-card" routerLink="/ecosystem/frameworks"><h3>Independent libraries &amp; frameworks</h3><p>34 frameworks + independent repositories.</p></a>
        </div>
        <p class="note">Advanced independent-library scope is preserved; planned work is not shown as released. Repository existence is verified from the organisation listing; the previously cited Karkain-Ecosystem source is unavailable, so implementation and test claims there are not independently verified.</p>
        <p class="source"><a [href]="repositorySource" target="_blank" rel="noopener noreferrer">ajit-ai repositories</a></p>
      </ng-container>

      <!-- Frameworks -->
      <ng-container *ngIf="view === 'frameworks'">
        <header class="page-header"><h1>Karkain Frameworks</h1><p class="lede">The {{ frameworkCount }}-project framework portfolio. Repository existence is verified; implementation, recorded test counts and Karkain compatibility are not independently audited here.</p></header>
        <app-catalogue [entries]="frameworks" />
        <p class="source">The cited implementation register is unavailable; only the <a [href]="frameworkSource" target="_blank" rel="noopener noreferrer">ajit-ai repository listing</a> is verifiable.</p>
      </ng-container>

      <!-- SDKs -->
      <ng-container *ngIf="view === 'sdks'">
        <header class="page-header"><h1>Karkain SDKs</h1><p class="lede">One coordinated SDK portfolio - six independent families. Repository existence is verified; implementation and recorded test counts are not independently verified.</p></header>
        <p>Families: <strong>{{ sdkFamilies.join(' . ') }}</strong></p>
        <app-catalogue [entries]="sdks" />
        <p class="source">The cited SDK source repository is unavailable; only the <a [href]="sdkSource" target="_blank" rel="noopener noreferrer">ajit-ai repository listing</a> is verifiable.</p>
      </ng-container>

      <!-- Applications -->
      <ng-container *ngIf="view === 'applications'">
        <header class="page-header"><h1>Karkain Applications</h1><p class="lede">Real-world capability laboratory. {{ appCount }} existing application projects, separate from proposed future applications.</p></header>
        <app-catalogue [entries]="applications" />
        <p class="note">{{ roadmapNote }}</p>
        <p class="source">Repository preserved: <a [href]="appsRepo" target="_blank" rel="noopener noreferrer">Karkain-Applications</a></p>
      </ng-container>

      <!-- Registry -->
      <ng-container *ngIf="view === 'registry'">
        <header class="page-header"><h1>Package registry</h1><p class="lede">Future-ready ecosystem discovery.</p></header>
        <p>No operated live package registry exists. Package management uses local resolution + lockfiles (<code>karkain pkg</code> / <code>karkain workspace</code>); a v1.2.29 remote-registry client gate is recorded in the compiler repository, but no public registry service is operated. This interface remains a prepared discovery stub, not a live registry.</p>
      </ng-container>
    </div>
  `,
  styles: [`
    .page { padding: 1.5rem 1.25rem; }
    .page-header { margin-bottom: 1.5rem; }
    .lede { color: var(--k-text-muted); max-width: 72ch; }
    .link-card { text-decoration: none; color: var(--k-text); display: block; }
    .link-card:hover { border-color: var(--k-accent); }
    .link-card h3 { margin: 0 0 0.4rem; color: var(--k-text-strong); }
    .note { color: var(--k-text-muted); border-left: 2px solid var(--k-border); padding-left: 0.6rem; }
    .source { color: var(--k-text-muted); font-size: 0.85rem; margin-top: 1.5rem; }
  `],
})
export class EcosystemPage implements OnInit {
  view: 'home' | 'libraries' | 'frameworks' | 'sdks' | 'applications' | 'registry' = 'home';
  frameworks = FRAMEWORKS;
  frameworkCount = FRAMEWORK_COUNT;
  frameworkSource = FRAMEWORK_SOURCE;
  sdks = SDKS;
  sdkFamilies = SDK_FAMILIES;
  sdkSource = SDK_SOURCE;
  applications = APPLICATIONS;
  appCount = APPLICATION_COUNT;
  roadmapNote = APPLICATION_ROADMAP_NOTE;
  appsRepo = APPLICATIONS_REPO;
  repositorySource = 'https://github.com/orgs/ajit-ai/repositories';

  private route = inject(ActivatedRoute);
  private seo = inject(SeoService);

  ngOnInit(): void {
    const data = this.route.snapshot.data as { view?: EcosystemPage['view'] };
    this.view = data.view ?? 'home';
    const titles: Record<string, string> = { home: 'Ecosystem', libraries: 'Karkain Libraries', frameworks: 'Karkain Frameworks', sdks: 'Karkain SDKs', applications: 'Karkain Applications', registry: 'Package Registry' };
    this.seo.set({ title: titles[this.view], description: 'Karkain ecosystem catalogue.', path: `/ecosystem${this.view === 'home' ? '' : '/' + this.view}` });
  }
}

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { RELEASES, VERSION_POLICY, SUPPORTED_PLATFORMS, BUILD_FROM_SOURCE, RELEASES_URL, RELEASE_HISTORY_NOTE } from '../../core/data/releases';
import { REPO_LINKS } from '../../core/data/site';
import { StatusBadge } from '../../shared/components/status-badge';
import { CodeBlock } from '../../shared/components/code-block';

@Component({
  selector: 'app-releases-page',
  standalone: true,
  imports: [CommonModule, RouterLink, StatusBadge, CodeBlock],
  template: `
    <div class="container page">
      <header class="page-header"><h1>Downloads &amp; Releases</h1><p class="lede">Verified releases only. No fictitious download links. Checksums when verified.</p></header>

      <section class="card version-policy">
        <h2>Version policy</h2>
        <ul>
          <li><strong>{{ policy.confirmedReleaseLabel }}</strong> - current stable release.</li>
          <li><strong>{{ policy.historicalReleaseLabel }}</strong> - historical stable release.</li>
          <li><strong>{{ policy.developmentState }}</strong> - {{ policy.developmentLabel }}.</li>
          <li><strong>{{ policy.preparedTarget }}</strong> - {{ policy.finalTargetLabel }}; {{ policy.neverClaimV13Released }}</li>
          <li>{{ policy.futureSeriesNote }}</li>
          <li>{{ policy.librariesNote }}</li>
          <li>{{ policy.provenanceNote }}</li>
        </ul>
      </section>

      <h2>Published releases (newest first)</h2>
      <ng-container *ngFor="let r of releases">
        <article class="card release">
          <div class="release-head"><h3>{{ r.name }}</h3><app-status-badge status="implemented-verified" /></div>
          <p *ngIf="r.publishedAt" class="muted">Published {{ r.publishedAt }}</p>
          <p *ngIf="r.notes">{{ r.notes }}</p>
          <p *ngIf="r.provenance" class="note">{{ r.provenance }}</p>
          <p><a [href]="r.releaseUrl" target="_blank" rel="noopener noreferrer">Release page &amp; assets -></a></p>
          <p *ngIf="r.checksums" class="muted">Checksums: <code>{{ r.checksums }}</code> (SHA-256) on the release.</p>
          <div class="table-scroll" *ngIf="r.assets?.length">
            <table class="data"><thead><tr><th>Asset</th><th>Platform</th><th>Arch</th></tr></thead>
              <tbody><tr *ngFor="let a of r.assets"><td><code>{{ a.name }}</code></td><td>{{ a.platform ?? '-' }}</td><td>{{ a.arch ?? '-' }}</td></tr></tbody>
            </table>
          </div>
        </article>
      </ng-container>

      <h2>Release history</h2>
      <p>{{ historyNote }}</p>
      <p><a [href]="releasesUrl" target="_blank" rel="noopener noreferrer">Full GitHub Releases</a> . <a [href]="links.compiler + '/tree/develop/docs/source/releases'" target="_blank" rel="noopener noreferrer">Release notes (source)</a></p>

      <h2>Supported operating systems &amp; architectures</h2>
      <p>Verified from published asset names. Not all targets execute; build-from-source remains available.</p>
      <div class="table-scroll"><table class="data"><thead><tr><th>OS</th><th>Architectures</th></tr></thead>
        <tbody><tr *ngFor="let p of platforms"><td>{{ p.os }}</td><td>{{ p.archs.join(', ') }}</td></tr></tbody></table></div>

      <h2>Compiler binaries &amp; checksums</h2>
      <p>Binaries are published on GitHub Releases; verify SHA-256 against <code>checksums.txt</code>. We do not host or fabricate binaries here.</p>

      <h2>Build from source</h2>
      <p>Requires Go 1.21+, a C compiler (GCC/Clang/MSVC), Git. Building from source is the path for unlisted platforms.</p>
      <app-code-block language="sh" [code]="buildFromSource" />

      <h2>Compatibility matrix</h2>
      <p>See <a routerLink="/compiler/targets">supported targets</a> and <a routerLink="/docs/compatibility">compatibility</a>. Run <code>karkain target</code>. Capability status per feature at <a routerLink="/language/status">/language/status</a>.</p>
    </div>
  `,
  styles: [`
    .page{padding:1.5rem 1.25rem}
    .page-header{margin-bottom:1.25rem}
    .lede{color:var(--k-text-muted)}
    h2{margin-top:2rem}
    .version-policy ul{margin:0;padding-left:1.2rem}
    .release-head{display:flex;justify-content:space-between;align-items:start;gap:.5rem}
    .muted{color:var(--k-text-muted);font-size:.85rem}
    .note{color:var(--k-text-muted);border-left:2px solid var(--k-border);padding-left:.6rem}
  `],
})
export class ReleasesPage {
  policy = VERSION_POLICY;
  releases = RELEASES;
  platforms = SUPPORTED_PLATFORMS;
  buildFromSource = BUILD_FROM_SOURCE;
  releasesUrl = RELEASES_URL;
  historyNote = RELEASE_HISTORY_NOTE;
  links = REPO_LINKS;
  constructor() { inject(SeoService).set({ title: 'Downloads & Releases', description: 'Karkain verified releases, downloads, checksums, compatibility.', path: '/releases' }); }
}

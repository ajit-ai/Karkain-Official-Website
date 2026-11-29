import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { REPO_LINKS, SITE } from '../../core/data/site';

@Component({
  selector: 'app-community-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container page prose">
      <ng-container *ngIf="view === 'home'">
        <h1>Community</h1>
        <p>Karkain is open source. Contributions are welcome. No invented communication channels or governance rules.</p>
        <ul class="links">
          <li><a [href]="links.org" target="_blank" rel="noopener noreferrer">GitHub organization (ajit-ai)</a></li>
          <li><a [href]="links.compiler" target="_blank" rel="noopener noreferrer">Compiler repository</a></li>
          <li><a [href]="links.website" target="_blank" rel="noopener noreferrer">Website repository</a></li>
          <li><a [href]="links.issues" target="_blank" rel="noopener noreferrer">Issue reporting</a></li>
          <li><a [href]="links.pulls" target="_blank" rel="noopener noreferrer">Pull requests</a></li>
          <li><a [href]="links.compiler + '/discussions'" target="_blank" rel="noopener noreferrer">Discussions</a></li>
        </ul>
        <h2>Contribute</h2>
        <ul class="links">
          <li><a routerLink="/community/contributing">Contributing guide</a></li>
          <li><a routerLink="/community/guidelines">Community guidelines</a></li>
          <li><a routerLink="/community/security">Security reporting</a></li>
          <li><a [href]="links.contributing" target="_blank" rel="noopener noreferrer">CONTRIBUTING.md (source)</a></li>
        </ul>
      </ng-container>

      <ng-container *ngIf="view === 'contributing'">
        <h1>Contributing</h1>
        <p>Karkain welcomes contributions. See the canonical contributing guide.</p>
        <ul class="links">
          <li><a [href]="links.contributing" target="_blank" rel="noopener noreferrer">CONTRIBUTING.md</a></li>
          <li><a [href]="links.compiler + '/tree/develop/docs/source/development'" target="_blank" rel="noopener noreferrer">Development docs</a></li>
          <li><a [href]="links.issues" target="_blank" rel="noopener noreferrer">Find issues</a></li>
        </ul>
        <h2>Development guidelines</h2>
        <ul>
          <li>Fork; create a feature branch off <code>develop</code>; submit PRs to <code>develop</code>.</li>
          <li>Build &amp; test with Go; follow the project's honesty policy (no unverified claims).</li>
          <li>Run the project's tests/gates. See CONTRIBUTING.md.</li>
          <li>This website: no unsupported feature claims; status must be evidence-based.</li>
        </ul>
      </ng-container>

      <ng-container *ngIf="view === 'guidelines'">
        <h1>Community guidelines</h1>
        <p>Karkain adopts a Code of Conduct. See the canonical document; no extra rules are invented here.</p>
        <ul class="links">
          <li><a [href]="links.codeOfConduct" target="_blank" rel="noopener noreferrer">CODE_OF_CONDUCT.md (compiler repo)</a></li>
          <li><a [href]="site.githubOrg + '/ajit-ai/blob/master/CODE_OF_CONDUCT.md'" target="_blank" rel="noopener noreferrer">Organization Code of Conduct</a></li>
        </ul>
      </ng-container>

      <ng-container *ngIf="view === 'security'">
        <h1>Security reporting</h1>
        <p>Report security vulnerabilities privately; do not open a public issue for security. See SECURITY.md.</p>
        <ul class="links">
          <li><a [href]="links.securityFile" target="_blank" rel="noopener noreferrer">SECURITY.md</a></li>
          <li><a [href]="links.security" target="_blank" rel="noopener noreferrer">GitHub security policy</a></li>
        </ul>
      </ng-container>
    </div>
  `,
  styles: [`.page{padding:1.5rem 1.25rem}`, `.links{list-style:none;padding:0}`, `.links li{margin:.4rem 0}`],
})
export class CommunityPage implements OnInit {
  view: 'home' | 'contributing' | 'guidelines' | 'security' = 'home';
  links = REPO_LINKS;
  site = SITE;
  private route = inject(ActivatedRoute);
  private seo = inject(SeoService);
  ngOnInit(): void {
    const v = (this.route.snapshot.data as { view?: CommunityPage['view'] }).view ?? 'home';
    this.view = v;
    this.seo.set({ title: 'Community', description: 'Karkain community, contributing, security.', path: `/community${v === 'home' ? '' : '/' + v}` });
  }
}

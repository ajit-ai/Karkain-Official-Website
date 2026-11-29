import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { SITE, REPO_LINKS } from '../../core/data/site';
import { VERSION_POLICY } from '../../core/data/releases';
import { CodeBlock } from '../../shared/components/code-block';
import { FRAMEWORK_COUNT } from '../../core/data/frameworks';
import { SDK_FAMILIES } from '../../core/data/sdks';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, CodeBlock],
  template: `
    <!-- Hero -->
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <span class="eyebrow">General-Purpose Programming Language</span>
          <h1>Karkain</h1>
          <p class="tagline">{{ site.tagline }}</p>
          <p class="lede">A statically typed, general-purpose programming language with its own compiler, standard library, independent libraries, frameworks, SDKs, applications and developer tools.</p>
          <div class="cta-row">
            <a class="btn" routerLink="/learn/getting-started">Get started</a>
            <a class="btn btn-secondary" routerLink="/docs">Documentation</a>
            <a class="btn btn-secondary" routerLink="/releases">Downloads &amp; releases</a>
            <a class="btn btn-ghost" [href]="repo.compiler" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <div class="release-chip" role="note">
            <span class="dot"></span>
            {{ version.confirmedReleaseLabel }} .
            {{ version.historicalReleaseLabel }} .
            {{ version.developmentState }} development state (not a release) .
            {{ version.preparedTarget }} prepared, not open
          </div>
        </div>
        <div class="hero-code">
          <app-code-block language="kark" title="hello.kark" [code]="helloCode" [output]="'Hello, Karkain!'" />
        </div>
      </div>
    </section>

    <!-- Introduction + highlights -->
    <section class="container section">
      <h2>One language, the whole engineering surface</h2>
      <p class="section-lede">Karkain is designed so a single statically typed language can span application, systems, web, data and tooling work " with an honest, evidence-based account of what is implemented today.</p>
      <div class="grid grid-3">
        <article class="card"><h3>Statically typed core</h3><p>Type inference, no null, Option/Result, exhaustive match, structs, enums, interfaces, generics.</p></article>
        <article class="card"><h3>Own compiler</h3><p>Self-hosted <code>kcc</code> + reference Go front end, byte-identical; C23 output and C-free native targets.</p></article>
        <article class="card"><h3>Real standard library</h3><p>Verified importable modules across strings, collections, I/O, encoding, crypto, networking, database, testing and more.</p></article>
        <article class="card"><h3>Large ecosystem</h3><p>Six SDKs, {{ frameworkCount }} frameworks, independent libraries, applications, developer tools.</p></article>
        <article class="card"><h3>Honest status</h3><p>Every capability carries an evidence-based status. Planned work is never shown as released.</p></article>
        <article class="card"><h3>Static, no backend</h3><p>This website is fully static; no paid hosting, database, or runtime API.</p></article>
      </div>
    </section>

    <!-- Real code examples -->
    <section class="container section">
      <h2>Real Karkain source</h2>
      <div class="grid grid-2">
        <app-code-block language="kark" title="functions + structs" [code]="structCode" />
        <app-code-block language="kark" title="enum + match" [code]="matchCode" />
        <app-code-block language="kark" title="standard library" [code]="stdlibCode" />
        <app-code-block language="kark" title="concurrency (experimental)" [code]="concurrencyCode" />
      </div>
      <p class="section-foot"><a routerLink="/learn/examples">Explore the example gallery -></a></p>
    </section>

    <!-- Compiler introduction -->
    <section class="container section">
      <h2>The compiler</h2>
      <p class="section-lede">Karkain ships a working compiler, not an empty roadmap. Two engines produce byte-identical output on the verified surface.</p>
      <div class="grid grid-3">
        <article class="card"><h3>Self-hosted kcc</h3><p>The default engine; owns the native back end and machine-code encoders. Historical stage-2 == stage-3 verification exists; the v1.2.0 self-bootstrap closure is carried to v1.3.0 as unmet.</p></article>
        <article class="card"><h3>Reference Go front end</h3><p>Reference implementation; <code>--engine go</code>; byte-identical.</p></article>
        <article class="card"><h3>C23 + C-free native</h3><p>Emits C23 + host C toolchain, or C-free ELF/PE/Mach-O images.</p></article>
      </div>
      <p class="section-foot"><a routerLink="/compiler">Compiler overview -></a></p>
    </section>

    <!-- Standard library overview -->
    <section class="container section">
      <h2>Standard library</h2>
      <p class="section-lede">Verified, importable <code>std.*</code> modules, byte-identical on both engines; plus an advanced independent-library programme in separate repositories.</p>
      <p class="section-foot"><a routerLink="/stdlib">Standard library catalogue -></a></p>
    </section>

    <!-- Ecosystem overview -->
    <section class="container section">
      <h2>Ecosystem</h2>
      <div class="grid grid-3">
        <a class="card link-card" routerLink="/ecosystem/libraries"><h3>Libraries</h3><p>Independent Karkain libraries.</p></a>
        <a class="card link-card" routerLink="/ecosystem/frameworks"><h3>{{ frameworkCount }} frameworks</h3><p>Complete framework portfolio.</p></a>
        <a class="card link-card" routerLink="/ecosystem/sdks"><h3>Six SDKs</h3><p>{{ sdkFamilies.join(', ') }}.</p></a>
        <a class="card link-card" routerLink="/ecosystem/applications"><h3>Applications</h3><p>Real-world capability laboratory.</p></a>
        <a class="card link-card" routerLink="/tools"><h3>Developer tools</h3><p>IDE, editor, formatter, debugger, LSP, testing, kcc, playground.</p></a>
        <a class="card link-card" routerLink="/ecosystem"><h3>Five product families</h3><p>Libraries . SDKs . Frameworks . Applications . Developer Tools.</p></a>
      </div>
    </section>

    <!-- Developer tools -->
    <section class="container section">
      <h2>Developer tools</h2>
      <div class="grid grid-3">
        <article class="card"><h3>Formatter &amp; linter</h3><p><code>karkain fmt</code>, <code>karkain lint</code>.</p></article>
        <article class="card"><h3>Debugger &amp; profiler</h3><p><code>karkain debug</code>, <code>karkain prof</code>, DWARF.</p></article>
        <article class="card"><h3>Language server</h3><p><code>karkain lsp</code>; VS Code extension; TextMate grammar.</p></article>
        <article class="card"><h3>Testing</h3><p><code>karkain test</code>; <code>std.testing</code>.</p></article>
        <article class="card"><h3>kcc engine</h3><p>Self-hosted compiler; native back end.</p></article>
        <article class="card"><h3>Playground</h3><p>Planned secure browser sandbox; no execution yet.</p></article>
      </div>
    </section>

    <!-- Release + community -->
    <section class="container section two-col">
      <div class="card">
        <h2>Verified releases</h2>
        <p>{{ version.confirmedReleaseLabel }}; {{ version.historicalReleaseLabel }}; {{ version.developmentLabel }}; {{ version.preparedTarget }} prepared, not open. Real release assets only; checksums when verified. The v1.2.0 archives were locally built and were not CI-green.</p>
        <a class="btn" routerLink="/releases">Releases &amp; downloads</a>
      </div>
      <div class="card">
        <h2>Community</h2>
        <p>Open source, MIT. Contribute, report issues, report security privately. No invented channels.</p>
        <div class="cta-row"><a class="btn btn-secondary" routerLink="/community">Community</a><a class="btn btn-secondary" [href]="repo.org" target="_blank" rel="noopener noreferrer">GitHub org</a></div>
      </div>
    </section>
  `,
  styles: [`
    .hero { background: radial-gradient(1200px 400px at 20% -10%, rgba(34,211,238,0.12), transparent), linear-gradient(180deg, var(--k-bg-sunken), var(--k-bg)); border-bottom: 1px solid var(--k-border); padding: 3.5rem 0; }
    .hero-inner { display: grid; grid-template-columns: 1.1fr 1fr; gap: 2rem; align-items: center; }
    .eyebrow { text-transform: uppercase; letter-spacing: 0.12em; font-size: 0.75rem; color: var(--k-accent); font-weight: 700; }
    h1 { font-size: 3.2rem; margin: 0.3rem 0 0; }
    .tagline { font-size: 1.25rem; color: var(--k-text); margin: 0.4rem 0; font-weight: 600; }
    .lede { color: var(--k-text-muted); max-width: 55ch; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 0.6rem; margin: 1.25rem 0 0.75rem; }
    .release-chip { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.82rem; color: var(--k-text-muted); border: 1px solid var(--k-border); border-radius: 999px; padding: 0.35rem 0.8rem; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--k-success); }
    .section { padding: 3rem 1.25rem; }
    .section h2 { margin-top: 0; }
    .section-lede { color: var(--k-text-muted); max-width: 70ch; }
    .section-foot { margin-top: 1.25rem; }
    .link-card { text-decoration: none; color: var(--k-text); display: block; }
    .link-card:hover { border-color: var(--k-accent); }
    .link-card h3 { margin-top: 0; color: var(--k-text-strong); }
    .two-col { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px,1fr)); gap: 1rem; }
    @media (max-width: 860px) { .hero-inner { grid-template-columns: 1fr; } h1 { font-size: 2.4rem; } }
  `],
})
export class Home {
  site = SITE;
  repo = REPO_LINKS;
  version = VERSION_POLICY;
  frameworkCount = FRAMEWORK_COUNT;
  sdkFamilies = SDK_FAMILIES;

  helloCode = 'func main() {\n    println("Hello, Karkain!")\n}';
  structCode = 'type Counter struct { value int; owner string }\n\nfunc main() {\n    let c = Counter { value: 1, owner: "karkain" }\n    println(c.value)\n}';
  matchCode = 'enum Shape { Circle(r), Rect(w), Unit }\n\nfunc main() {\n    let s = Shape.Circle(5)\n    match s {\n        Shape.Circle => println("circle"),\n        Shape.Rect => println("rect"),\n        Shape.Unit => println("unit"),\n        _ => println("other")\n    }\n}';
  stdlibCode = 'import std.string\nimport std.crypto\n\nfunc main() {\n    println(std.string.to_upper("karkain"))\n    println(sha256("abc"))\n}';
  concurrencyCode = 'func work(n) { return n * 2 }\n\nfunc main() {\n    let t = spawn(work, 10)\n    println(join(t))\n}';

  constructor() {
    inject(SeoService).set({ title: 'Karkain - One Language. Limitless Engineering.', description: SITE.description, path: '/' });
  }
}



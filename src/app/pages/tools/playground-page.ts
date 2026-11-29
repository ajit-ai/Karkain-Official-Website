import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { StatusBadge } from '../../shared/components/status-badge';
import { CodeBlock } from '../../shared/components/code-block';

@Component({
  selector: 'app-playground-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, StatusBadge, CodeBlock],
  template: `
    <div class="container page">
      <header class="page-header">
        <h1>Karkain Playground</h1>
        <app-status-badge status="planned" />
        <p class="lede">A visual playground interface and architecture for a <strong>future secure browser execution environment</strong>.</p>
      </header>

      <div class="notice" role="note">
        <strong>Not executable yet.</strong> No arbitrary Karkain source is executed in the browser or on an insecure server, and no working execution capability is claimed. This page demonstrates the planned UI only.
      </div>

      <div class="playground" aria-label="Playground preview (not executing)">
        <div class="editor-pane">
          <label class="visually-hidden" for="pg-input">Karkain source (preview only)</label>
          <textarea id="pg-input" [(ngModel)]="source" spellcheck="false" rows="12" aria-label="Karkain source preview"></textarea>
          <div class="pg-toolbar">
            <button type="button" class="btn" disabled title="Execution not available" aria-disabled="true">Run (unavailable)</button>
            <button type="button" class="btn btn-secondary" (click)="source = sample">Reset sample</button>
            <span class="muted">Execution backend: not implemented</span>
          </div>
        </div>
        <div class="output-pane">
          <h2>Output</h2>
          <pre class="output">No output. Execution is not available.</pre>
          <h2>Architecture for a future backend</h2>
          <ul>
            <li>Client-side editor + submit to a verified sandboxed service (not this static site).</li>
            <li>No arbitrary code execution in-browser; no secret access.</li>
            <li>Rate limiting, isolation, timeouts; static hosting remains sufficient for the UI.</li>
            <li>Status: Planned.</li>
          </ul>
        </div>
      </div>

      <app-code-block language="kark" [code]="sample" />
      <p><a routerLink="/tools">Back to developer tools</a></p>
    </div>
  `,
  styles: [`
    .page { padding: 1.5rem 1.25rem; }
    .lede { color: var(--k-text-muted); }
    .notice { border: 1px solid var(--k-warning); background: rgba(251,191,36,0.08); border-radius: 8px; padding: 0.75rem 1rem; margin: 1rem 0 1.5rem; }
    .playground { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; }
    .editor-pane textarea { width: 100%; font-family: ui-monospace, monospace; background: var(--k-code-bg); color: var(--k-text); border: 1px solid var(--k-border); border-radius: 8px; padding: 0.75rem; }
    .pg-toolbar { display: flex; gap: 0.6rem; align-items: center; margin-top: 0.5rem; flex-wrap: wrap; }
    .output-pane { border: 1px solid var(--k-border); border-radius: 10px; padding: 1rem; background: var(--k-bg-elevated); }
    .output { background: var(--k-code-bg); border-radius: 8px; padding: 0.75rem; color: var(--k-text-muted); }
    .muted { color: var(--k-text-muted); font-size: 0.82rem; }
    @media (max-width: 800px) { .playground { grid-template-columns: 1fr; } }
  `],
})
export class PlaygroundPage {
  sample = 'func main() {\n    println("Hello, Karkain!")\n}';
  source = this.sample;
  constructor() { inject(SeoService).set({ title: 'Karkain Playground', description: 'Planned secure browser playground.', path: '/tools/playground' }); }
}

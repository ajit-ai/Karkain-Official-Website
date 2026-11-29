import { Component, Input, computed, signal, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

const KEYWORDS = new Set([
  'func', 'fn', 'let', 'var', 'const', 'return', 'if', 'else', 'while', 'for', 'in',
  'match', 'struct', 'enum', 'type', 'import', 'public', 'true', 'false', 'Some', 'None',
  'Ok', 'Err', 'break', 'continue', 'mut', 'raw', 'move', 'linear', 'packed', 'spawn',
  'join', 'channel', 'send', 'receive', 'macro', 'comptime', 'async', 'await', 'impl',
]);
const TYPES = new Set([
  'int', 'float', 'double', 'float64', 'float32', 'bool', 'string', 'byte', 'short',
  'long', 'char', 'bigint', 'bigfloat', 'array', 'map', 'Option', 'Result', 'Self',
]);

/** Very small Karkain syntax highlighter -> safe HTML spans (no innerHTML trust on raw code). */
function highlightKarkain(code: string): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let out = '';
  const lines = code.split('\n');
  for (const line of lines) {
    let i = 0; let res = '';
    while (i < line.length) {
      // line comment
      if (line[i] === '/' && line[i + 1] === '/') { res += `<span class="tok-comment">${esc(line.slice(i))}</span>`; i = line.length; break; }
      // string
      if (line[i] === '"') {
        let j = i + 1;
        while (j < line.length && line[j] !== '"') { if (line[j] === '\\') j++; j++; }
        res += `<span class="tok-string">${esc(line.slice(i, j + 1))}</span>`; i = j + 1; continue;
      }
      // number
      const num = line.slice(i).match(/^\d+(\.\d+)?/);
      if (num) { res += `<span class="tok-number">${num[0]}</span>`; i += num[0].length; continue; }
      // identifier / keyword
      const id = line.slice(i).match(/^[A-Za-z_]\w*/);
      if (id) {
        const w = id[0];
        if (KEYWORDS.has(w)) res += `<span class="tok-keyword">${w}</span>`;
        else if (TYPES.has(w)) res += `<span class="tok-type">${w}</span>`;
        else res += esc(w);
        i += w.length; continue;
      }
      res += esc(line[i]); i++;
    }
    out += res + '\n';
  }
  return out;
}

@Component({
  selector: 'app-code-block',
  standalone: true,
  imports: [CommonModule],
  template: `
    <figure class="code-block" [class.has-title]="title">
      <figcaption class="code-head" *ngIf="title || language || copy">
        <span class="code-title">{{ title || (language ? language : '') }}</span>
        <span class="code-lang" *ngIf="language">{{ language }}</span>
        <button type="button" class="copy-btn" (click)="copyCode()" [attr.aria-label]="copied() ? 'Copied' : 'Copy code to clipboard'">
          {{ copied() ? 'Copied' : 'Copy' }}
        </button>
      </figcaption>
      <div class="code-scroll">
        <pre><code [innerHTML]="highlighted()"></code></pre>
      </div>
      <div class="code-output" *ngIf="output">
        <span class="output-label">Output</span>
        <pre><code>{{ output }}</code></pre>
      </div>
    </figure>
  `,
  styles: [`
    .code-block { margin: 1rem 0; border: 1px solid var(--k-border); border-radius: 10px; overflow: hidden; background: var(--k-code-bg); }
    .code-head { display: flex; align-items: center; gap: 0.5rem; padding: 0.45rem 0.75rem; background: var(--k-bg-sunken); border-bottom: 1px solid var(--k-border); font-size: 0.78rem; color: var(--k-text-muted); }
    .code-title { font-weight: 600; color: var(--k-text); }
    .code-lang { margin-left: auto; text-transform: uppercase; letter-spacing: 0.05em; }
    .copy-btn { margin-left: 0.5rem; background: transparent; border: 1px solid var(--k-border); color: var(--k-text); border-radius: 6px; padding: 0.2rem 0.6rem; cursor: pointer; font-size: 0.75rem; }
    .copy-btn:hover { border-color: var(--k-accent); }
    .code-scroll { overflow-x: auto; }
    pre { margin: 0; padding: 1rem; }
    code { font-size: 0.88rem; line-height: 1.55; }
    .code-output { border-top: 1px dashed var(--k-border); padding: 0.5rem 0.75rem; }
    .output-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--k-text-muted); }
    .code-output pre { padding: 0.4rem 0; color: var(--k-success); }
    :host ::ng-deep .tok-keyword { color: #93c5fd; }
    :host ::ng-deep .tok-type { color: #5eead4; }
    :host ::ng-deep .tok-string { color: #fcd34d; }
    :host ::ng-deep .tok-number { color: #c4b5fd; }
    :host ::ng-deep .tok-comment { color: #64748b; font-style: italic; }
    :host-context([data-theme='light']) ::ng-deep .tok-keyword { color: #1d4ed8; }
    :host-context([data-theme='light']) ::ng-deep .tok-type { color: #0f766e; }
    :host-context([data-theme='light']) ::ng-deep .tok-string { color: #b45309; }
    :host-context([data-theme='light']) ::ng-deep .tok-number { color: #7c3aed; }
  `],
})
export class CodeBlock {
  @Input() code = '';
  @Input() language = 'kark';
  @Input() title?: string;
  @Input() output?: string;
  @Input() copy = true;
  private platformId = inject(PLATFORM_ID);
  copied = signal(false);

  highlighted = computed(() => {
    if (this.language === 'kark' || this.language === 'karkain') return highlightKarkain(this.code);
    return this.code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  });

  copyCode(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    navigator.clipboard?.writeText(this.code).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    }).catch(() => { /* clipboard unavailable */ });
  }
}


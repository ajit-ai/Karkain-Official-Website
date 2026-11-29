import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-comparison-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container page prose">
      <h1>Language comparison</h1>
      <p class="lede">A factual comparison of Karkain against established languages on design axes. Not a benchmark. No claim of feature parity. Karkain statuses are evidence-based.</p>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Axis</th><th>Karkain</th><th>Rust</th><th>Go</th><th>Zig</th><th>Swift</th><th>V</th></tr></thead>
        <tbody>
          <tr><td>Typing</td><td>Static + inference</td><td>Static + inference</td><td>Static + inference</td><td>Static + inference</td><td>Static + inference</td><td>Static + inference</td></tr>
          <tr><td>Null</td><td>No null; Option/Result</td><td>No null; Option/Result</td><td>nil + error values</td><td>optionals + error unions</td><td>Optionals + throws</td><td>No null (option)</td></tr>
          <tr><td>Memory</td><td>Ownership/borrow checker; runtime-managed values</td><td>Ownership/borrow checker</td><td>GC</td><td>Manual; allocators</td><td>ARC</td><td>Autofree / manual</td></tr>
          <tr><td>Compilation</td><td>C23 + C-free native; kcc self-hosted</td><td>Native LLVM</td><td>Native</td><td>Native LLVM</td><td>Native LLVM</td><td>Native C backend</td></tr>
          <tr><td>Self-hosted</td><td>kcc + Go reference; stage2==stage3</td><td>Self-hosted</td><td>Self-hosted</td><td>Self-hosted</td><td>Partly</td><td>Self-hosted</td></tr>
          <tr><td>Concurrency</td><td>spawn/join/channels (experimental)</td><td>async + threads</td><td>goroutines + channels</td><td>async + threads</td><td>async + actors</td><td>no async (1.1 baseline)</td></tr>
          <tr><td>Async</td><td>Not yet implemented</td><td>Yes</td><td>goroutines</td><td>async/await</td><td>async/await</td><td>Planned</td></tr>
        </tbody>
      </table></div>
      <p class="muted">Karkain column reflects verified Karkain status; other columns are general public characterizations of those languages, not Karkain claims. No performance benchmarks are asserted.</p>
    </div>
  `,
  styles: ['.page{padding:1.5rem 1.25rem}','.lede{color:var(--k-text-muted);max-width:72ch}','.muted{color:var(--k-text-muted);font-size:.85rem}'],
})
export class ComparisonPage { constructor() { inject(SeoService).set({ title: 'Language comparison', description: 'Factual comparison; no benchmarks.', path: '/language/comparison' }); } }

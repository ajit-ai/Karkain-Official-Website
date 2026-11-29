import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { CodeBlock } from '../../shared/components/code-block';

interface Example { title: string; category: string; code: string; output?: string; source?: string; }

const KARKAIN = 'https://github.com/ajit-ai/Karkain';

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [CommonModule, RouterLink, CodeBlock],
  template: `
    <div class="container page">
      <header class="page-header"><h1>Code example gallery</h1><p class="lede">Real Karkain source, syntax-verified against the compiler. More in the gated example corpus.</p></header>
      <div class="grid grid-2">
        <app-code-block *ngFor="let e of examples" [title]="e.title + ' - ' + e.category" language="kark" [code]="e.code" [output]="e.output" />
      </div>
      <p class="muted">Source corpus: <a [href]="KARKAIN + '/tree/develop/examples'" target="_blank" rel="noopener noreferrer">examples/</a> (gated, golden-pinned on both engines). <a routerLink="/learn/getting-started">Getting started</a>.</p>
    </div>
  `,
  styles: ['.page{padding:1.5rem 1.25rem}','.lede{color:var(--k-text-muted)}','.muted{color:var(--k-text-muted);font-size:.85rem;margin-top:1.5rem}'],
})
export class GalleryPage {
  KARKAIN = KARKAIN;
  examples: Example[] = [
    { title: 'Hello World', category: 'Fundamentals', code: 'func main() {\n    println("Hello, Karkain!")\n}', output: 'Hello, Karkain!' },
    { title: 'Variables', category: 'Fundamentals', code: 'func main() {\n    let count = 1\n    var total = 0\n    total = total + count\n    println(total)\n}', output: '1' },
    { title: 'Function', category: 'Fundamentals', code: 'func add(a: int, b: int) {\n    return a + b\n}\n\nfunc main() {\n    println(add(1, 2))\n}', output: '3' },
    { title: 'Recursion', category: 'Fundamentals', code: 'func fib(n: int) {\n    if n <= 1 { return n }\n    return fib(n - 1) + fib(n - 2)\n}\n\nfunc main() { println(fib(10)) }', output: '55' },
    { title: 'Struct', category: 'Data', code: 'type Point struct { x int; y int }\n\nfunc main() {\n    let p = Point { x: 1, y: 2 }\n    println(p.x + p.y)\n}', output: '3' },
    { title: 'Enum + match', category: 'Data', code: 'enum Shape { Circle(r), Rect(w), Unit }\n\nfunc main() {\n    let s = Shape.Circle(5)\n    match s {\n        Shape.Circle => println("circle"),\n        Shape.Rect => println("rect"),\n        Shape.Unit => println("unit"),\n        _ => println("other")\n    }\n}', output: 'circle' },
    { title: 'Option', category: 'Errors', code: 'func first(xs) {\n    if len(xs) == 0 { return None }\n    return Some(xs[0])\n}\n\nfunc main() {\n    let r = first([1, 2, 3])\n    match r {\n        Some(v) => println(v),\n        None => println(0)\n    }\n}', output: '1' },
    { title: 'Control flow', category: 'Fundamentals', code: 'func main() {\n    for (var i = 0; i < 3; i = i + 1) {\n        println(i)\n    }\n    let xs = [10, 20, 30]\n    for x in xs { println(x) }\n}' },
    { title: 'Standard library', category: 'stdlib', code: 'import std.string\n\nfunc main() {\n    println(std.string.to_upper("karkain"))\n}', output: 'KARKAIN' },
    { title: 'Concurrency', category: 'Experimental', code: 'func work(n) { return n * 2 }\n\nfunc main() {\n    let t = spawn(work, 10)\n    println(join(t))\n}', output: '20' },
  ];
  constructor() { inject(SeoService).set({ title: 'Code example gallery', description: 'Real Karkain source examples.', path: '/learn/gallery' }); }
}

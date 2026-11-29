import { DocPage, statusMeta } from '../models/content.models';
import { CAPABILITIES } from './capabilities';

const KARKAIN = 'https://github.com/ajit-ai/Karkain';
const LANG = `${KARKAIN}/tree/develop/docs/source/language`;
const SPEC = `${KARKAIN}/blob/develop/SPEC.md`;

const capabilityRows: string[][] = CAPABILITIES.map(c => [c.name, statusMeta(c.status).short, c.evidence ?? '']);

function lp(p: Omit<DocPage, 'section'>): DocPage {
  return { section: 'Language', route: `/language/${p.slug}`, ...p };
}

/**
 * Language reference pages. Only syntax/functionality verified against the
 * actual compiler and Karkain documentation is presented. Where source
 * documents disagree, this is noted rather than silently choosing.
 */
export const LANGUAGE_PAGES: DocPage[] = [
  lp({
    slug: 'overview',
    title: 'Language introduction',
    description: 'Karkain is a general-purpose, statically typed programming language with its own compiler.',
    sources: [{ label: 'Language guide', url: `${LANG}/index.rst` }, { label: 'SPEC.md', url: SPEC }],
    blocks: [
      { type: 'p', text: 'Karkain programs are written in UTF-8 `.kark` source files. The language is statically typed with type inference, compiled by a self-hosted compiler (`kcc`) and a reference Go front end, byte-identical on both engines for the verified surface.' },
      { type: 'p', text: 'A minimal program defines a `main` function. Top-level statements are evaluated in declaration order; `func main()` is the conventional entry point for executables.' },
      { type: 'code', language: 'kark', code: 'func main() {\n    println("Hello, Karkain!")\n}', output: 'Hello, Karkain!' },
      { type: 'note', title: 'Verified subset', kind: 'note', text: 'Every example on this site is written against syntax verified to compile on the Karkain reference compiler. The project is transparent about what is implemented, partial, experimental, planned, or not yet implemented.' },
    ],
  }),
  lp({
    slug: 'philosophy',
    title: 'Design philosophy',
    description: 'The principles behind Karkain.',
    sources: [{ label: 'SPEC.md', url: SPEC }, { label: 'Status', url: `${KARKAIN}/blob/develop/docs/source/status/index.rst` }],
    blocks: [
      { type: 'list', items: [
        'Honesty policy: a feature is Implemented only when an automated gate test exercises it through the real pipeline.',
        'Static typing with inference; no null; no exceptions " Option/Result carriers.',
        'Byte-identical behavior across two engines (Go front end + self-hosted kcc).',
        'Systems-programming capable with a safe core; explicit, documented escape hatches.',
        'No fabricated capability claims, benchmarks, or download links.',
      ] },
    ],
  }),
  lp({
    slug: 'syntax',
    title: 'Syntax and grammar',
    description: 'Lexical structure and concrete syntax.',
    sources: [{ label: 'SPEC.md sec.1"3', url: SPEC }, { label: 'Fundamentals', url: `${LANG}/fundamentals.rst` }],
    blocks: [
      { type: 'h2', text: 'Lexical structure' },
      { type: 'list', items: [
        'UTF-8 source; identifiers are ASCII letters, digits, underscore.',
        'Keywords are ASCII lowercase except `Some`, `None`, `Ok`, `Err`.',
        'Line comments `//`. Block comments `/* */` are documented; nesting differs between engines.',
        'Literals: integer, float64, string (double-quoted), bool. Arbitrary-precision `bigint`/`bigfloat` are recognized.',
      ] },
      { type: 'h2', text: 'Functions' },
      { type: 'code', language: 'kark', code: 'func add(a: int, b: int) {\n    return a + b\n}' },
      { type: 'note', title: 'Return-type annotation', kind: 'warning', text: 'Return types are inferred on the verified compiler build. Source documents show both `func f(...): T` and `func f(...) -> T` spellings, but these are not accepted on the verified reference build; this is flagged rather than presented as fact.' },
      { type: 'h2', text: 'Statements' },
      { type: 'p', text: 'Declarations `let`, `var`, `const` (and type-first `int x = ...`); `if/else`; `while (cond)`; C-style `for (init; cond; step)`; `for-in`; `match`; `break`; `continue`; `return`.' },
    ],
  }),
  lp({
    slug: 'variables',
    title: 'Variables and constants',
    description: 'Bindings, mutability and constants.',
    sources: [{ label: 'Variables', url: `${LANG}/variables.rst` }, { label: 'Constants', url: `${LANG}/constants.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func main() {\n    let count = 1        // immutable binding\n    var total = 0        // mutable binding\n    let name: string = "karkain"\n    const LIMIT = 100    // compile-time constant (function-scoped)\n    total = total + count\n    println(total)\n}' },
      { type: 'note', title: 'Source note', kind: 'note', text: 'Some language docs also show type-first declarations (`int x = 10`). Both forms compile on the verified reference build. `const` reassignment is a compile-time error (K113).' },
    ],
  }),
  lp({
    slug: 'types',
    title: 'Primitive and composite types',
    description: 'The Karkain type system.',
    sources: [{ label: 'Types', url: `${LANG}/types.rst` }, { label: 'SPEC.md sec.2', url: SPEC }],
    blocks: [
      { type: 'h2', text: 'Primitive types' },
      { type: 'list', items: [
        '`int` " 64-bit signed integer (SPEC); some versioned docs list 32-bit + `long`. Verified core uses `int`.',
        '`float64` " IEEE-754 double (`float`/`double` aliases in some versions).',
        '`bool` " `true` / `false`.',
        '`string` " UTF-8 immutable string.',
        '`bigint`, `bigfloat` " arbitrary precision.',
      ] },
      { type: 'h2', text: 'Composite types' },
      { type: 'list', items: ['Arrays `[1, 2, 3]`, nested arrays.', 'Maps `{"a": 1}`.', 'Slices `arr[start:end]`.', '`type Name struct { ... }`.', '`enum Name { ... }`.', '`Option`, `Result`.'] },
      { type: 'note', kind: 'note', text: 'Primitive-width variants (`byte`, `short`, `long`, `char`, `float`, `double`) appear in versioned docs; verify against the compiler for your version.' },
    ],
  }),
  lp({
    slug: 'type-system',
    title: 'Type system',
    description: 'Static typing, inference, and soundness.',
    sources: [{ label: 'Types', url: `${LANG}/types.rst` }],
    blocks: [
      { type: 'p', text: 'Karkain is statically typed. Type annotations are optional on variables, parameters and return values; the compiler infers types. No null exists; `Option`/`Result` model absence and failure.' },
      { type: 'code', language: 'kark', code: 'func main() {\n    let n = 1 + 2          // inferred int\n    let s = "karkain"      // inferred string\n    println(n)\n}' },
    ],
  }),
  lp({
    slug: 'expressions',
    title: 'Expressions and operators',
    description: 'Operators and expression forms.',
    sources: [{ label: 'SPEC.md sec.4', url: SPEC }],
    blocks: [
      { type: 'list', items: [
        'Arithmetic `+ - * / %`.', 'Comparison `== != < <= > >=`.', 'Logical `&& || !`.',
        'Bitwise `& | ^ << >>`.', 'Assignment `=`.', '`match` as an expression.',
      ] },
      { type: 'code', language: 'kark', code: 'func main() {\n    let x = 6 * 7\n    let ok = x == 42 && true\n    println(ok)\n}' },
    ],
  }),
  lp({
    slug: 'functions',
    title: 'Functions and methods',
    description: 'Declaring functions, recursion, and the method idiom.',
    sources: [{ label: 'Functions', url: `${LANG}/functions.rst` }, { label: 'Structs', url: `${LANG}/structs.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func fib(n: int) {\n    if n <= 1 { return n }\n    return fib(n - 1) + fib(n - 2)\n}\n\nfunc main() { println(fib(10)) }', output: '55' },
      { type: 'h2', text: 'Methods' },
      { type: 'p', text: 'Karkain has no native `method` keyword on the verified build. The record idiom passes the receiver as the first parameter to a top-level function.' },
      { type: 'code', language: 'kark', code: 'type Counter struct { value int }\n\nfunc increment(c, n) {\n    c.value = c.value + n\n    return c\n}\n\nfunc main() {\n    let c = Counter { value: 0 }\n    let c2 = increment(c, 5)\n    println(c2.value)\n}' },
    ],
  }),
  lp({
    slug: 'structs',
    title: 'Structures',
    description: 'Records with named fields.',
    sources: [{ label: 'Structs', url: `${LANG}/structs.rst` }, { label: 'Example', url: `${KARKAIN}/blob/develop/examples/01-fundamentals/10_structs.kark` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'type Account struct { owner string; balance int }\n\nfunc main() {\n    Account a = Account{ owner: "ana", balance: 100 }\n    println(a.owner)\n    println(a.balance)\n}' },
      { type: 'note', kind: 'note', text: 'Structs are declared `type Name struct { field type; ... }` (Go-style, semicolon-separated). Source docs also show `struct Name { field: type }`; verify against your compiler version.' },
    ],
  }),
  lp({
    slug: 'enums',
    title: 'Enumerations',
    description: 'Tagged unions and match.',
    sources: [{ label: 'Enums', url: `${LANG}/enums.rst` }, { label: 'ADT match example', url: `${KARKAIN}/blob/develop/examples/01-fundamentals/14_adt_match.kark` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'enum Shape { Circle(r), Rect(w), Unit }\n\nfunc main() {\n    Shape a = Shape.Circle(5)\n    match a {\n        Shape.Circle => println("circle"),\n        Shape.Rect => println("rect"),\n        Shape.Unit => println("unit"),\n        _ => println("other")\n    }\n}' },
      { type: 'note', kind: 'note', text: 'On the verified build, match arms are tag-only (`Shape.Circle`), payload variants are recorded but payload binding in patterns is not relied upon; `_` is the fallback. Source docs show payload-binding forms; verify for your version. `Option` `Some(v)` does bind.' },
    ],
  }),
  lp({
    slug: 'interfaces',
    title: 'Interfaces',
    description: 'Interface surface.',
    status: 'implemented-partial',
    sources: [{ label: 'Language reference', url: `${LANG}/index.rst` }, { label: 'Status', url: `${KARKAIN}/blob/develop/docs/source/status/index.rst` }],
    blocks: [
      { type: 'p', text: 'Karkain documents an interface surface. Exact syntax and dispatch semantics vary across versions; verify against the compiler and language reference before relying on it. This page is marked Implemented, partially verified.' },
    ],
  }),
  lp({
    slug: 'generics',
    title: 'Generics',
    description: 'Generic types and functions.',
    status: 'implemented-verified',
    sources: [{ label: 'Generics v1 feature matrix', url: `${KARKAIN}/blob/develop/docs/source/status/feature-matrix.rst` }, { label: 'SPEC.md', url: SPEC }],
    blocks: [
      { type: 'p', text: 'Generics v1 is gated on both engines: explicit type arguments on generic functions and structs with monomorphization (Phase 146, feature-matrix.rst). Inference, generic methods and checked constraints remain planned.' },
      { type: 'p', text: '`Option` and `Result` are still written bare (`Result`, not `Result<T,E>`) in SPEC.md; user-facing generic spelling should be checked against the compiler version in use.' },
    ],
  }),
  lp({
    slug: 'collections',
    title: 'Arrays and collections',
    description: 'Arrays, maps, slices, and std.collections.',
    sources: [{ label: 'Collections', url: `${LANG}/collections.rst` }, { label: 'std.collections', url: `${KARKAIN}/tree/develop/docs/source/stdlib/collections.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func main() {\n    let nums = [1, 2, 3, 4, 5]\n    println(len(nums))      // 5\n    println(nums[2])        // 3\n    let m = { "a": 1, "b": 2 }\n    println(m)\n}' },
      { type: 'p', text: 'Array indexing is bounds-checked at runtime. `std.collections` adds 24 verified array/map helpers.' },
    ],
  }),
  lp({
    slug: 'modules',
    title: 'Modules and packages',
    description: 'Imports, visibility, packages.',
    sources: [{ label: 'Modules', url: `${LANG}/modules.rst` }, { label: 'karkain pkg', url: `${KARKAIN}/blob/develop/docs/source/tools/packages.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'import std.string\nimport std.io\n\npublic func helper() {\n    return 42\n}' },
      { type: 'p', text: 'Standard-library modules use dotted paths. Functions are called with the module prefix (`std.string.to_upper(...)`). `public` exports; private by default. Projects use a `karkain.toml` manifest; local resolution + lockfiles. No live package registry.' },
    ],
  }),
  lp({
    slug: 'control-flow',
    title: 'Control flow',
    description: 'if/else, while, for, for-in, match, break/continue.',
    sources: [{ label: 'Control flow', url: `${LANG}/control-flow.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func main() {\n    var i = 0\n    while (i < 3) { i = i + 1 }\n\n    for (var k = 0; k < 3; k = k + 1) { println(k) }\n\n    let xs = [10, 20, 30]\n    for x in xs { println(x) }\n\n    if i >= 3 { println("done") } else { println("no") }\n}' },
      { type: 'note', kind: 'note', text: '`while` requires parentheses around the condition; `if` does not. `for-in` iterates arrays.' },
    ],
  }),
  lp({
    slug: 'errors',
    title: 'Error handling',
    description: 'Option, Result, match, no exceptions, no null.',
    status: 'implemented-partial',
    statusNote: 'Exhaustive-match checking is not equal across engines.',
    sources: [{ label: 'Errors', url: `${LANG}/errors.rst` }, { label: 'SPEC.md', url: SPEC }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func first(xs) {\n    if len(xs) == 0 { return None }\n    return Some(xs[0])\n}\n\nfunc main() {\n    let r = first([1, 2, 3])\n    match r {\n        Some(v) => println(v),\n        None => println(0)\n    }\n}' },
      { type: 'p', text: 'Recoverable conditions are values (`Option`/`Result`, `Ok`/`Err`, `?`); unrecoverable conditions abort with `runtime error: <kind> at <file>:<line>`.' },
      { type: 'note', title: 'Engine parity limitation', kind: 'warning', text: 'SPEC.md §2.3 says the Go front end rejects non-exhaustive match while the self-hosted kcc checker does not; an unmatched arm can silently yield the scrutinee. Write exhaustive matches and verify with the compiler version in use.' },
    ],
  }),
  lp({
    slug: 'memory',
    title: 'Memory management',
    description: 'Ownership, borrowing, value model.',
    status: 'implemented-partial',
    sources: [{ label: 'Memory model', url: `${LANG}/memory-model.rst` }],
    blocks: [
      { type: 'p', text: 'Values are tagged unions; ints/floats/bool are unboxed; strings/arrays are heap-allocated and runtime-managed. Lexical-scope ownership plus a borrow checker; `&T` / `&mut T` borrows; raw `*T`; `linear` for must-consume; `alloc`/`free`.' },
      { type: 'note', kind: 'note', text: 'No garbage-collector guarantee is claimed; exact reclamation semantics are in the memory-model source.' },
    ],
  }),
  lp({
    slug: 'resources',
    title: 'Resource management',
    description: 'Linear types and scope.',
    status: 'implemented-partial',
    sources: [{ label: 'SPEC.md', url: SPEC }],
    blocks: [{ type: 'p', text: 'Lexical-scope ownership and `linear` types require consumption exactly once. Verify exact resource idioms against the compiler.' }],
  }),
  lp({
    slug: 'concurrency',
    title: 'Concurrency',
    description: 'spawn, join, channels, actors.',
    status: 'experimental',
    sources: [{ label: 'Concurrency', url: `${LANG}/concurrency.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func work(n) { return n * 2 }\n\nfunc main() {\n    let t = spawn(work, 10)\n    println(join(t))     // 20\n}' },
      { type: 'p', text: 'Concurrency primitives (spawn, join, channel, actor) use a work-stealing scheduler; cooperative cancel(task) and join_timeout(task, ms) are gated on both engines. No preemption of a running task is claimed.' },
      { type: 'note', title: 'Repository contradiction', kind: 'warning', text: 'status/scope.rst and feature-matrix.rst claim full kcc parity (Phase 137), while status/experimental.rst still says kcc codegen parity is deferred and recommends --engine go. This site keeps an experimental classification until the documents agree.' },
    ],
  }),
  lp({
    slug: 'parallelism',
    title: 'Parallelism',
    description: 'Parallel execution.',
    status: 'experimental',
    sources: [{ label: 'Concurrency', url: `${LANG}/concurrency.rst` }],
    blocks: [{ type: 'p', text: 'Parallelism is built on spawn-based tasks; the core is otherwise single-threaded. No benchmarks are claimed.' }],
  }),
  lp({
    slug: 'async',
    title: 'Asynchronous programming',
    description: 'Async status.',
    status: 'in-development',
    sources: [{ label: 'v1.3.0 checklist (v1.2.31 slice)', url: `${KARKAIN}/blob/develop/docs/release/v1.3.0-CHECKLIST.md` }, { label: 'std.async note', url: `${KARKAIN}/tree/develop/docs/source/stdlib/not-implemented.rst` }],
    blocks: [
      { type: 'p', text: 'A limited v1.2.31 first slice is implemented in development: `async f(args)` lowers to `spawn(f, args)` and `await t` to `join(t)`. There is no `async func`, generic await operand or stackless transform; SPEC.md still labels the surface Draft and scope.rst lists async/await as planned.' },
      { type: 'p', text: '`std.async` remains a source-only module with no runtime backing and is not importable. Async is not a fully qualified language feature.' },
    ],
  }),
  lp({
    slug: 'metaprogramming',
    title: 'Metaprogramming',
    description: 'macros, quote, comptime.',
    status: 'experimental',
    sources: [{ label: 'SPEC.md', url: SPEC }],
    blocks: [{ type: 'p', text: '`macro`, `quote`, `unquote`, `comptime` tokens exist; maturity is experimental. Verify against the compiler before use.' }],
  }),
  lp({
    slug: 'ffi',
    title: 'Foreign-function interoperability',
    description: 'C interoperability.',
    status: 'implemented-partial',
    sources: [{ label: 'SPEC.md', url: SPEC }],
    blocks: [{ type: 'p', text: 'Karkain compiles to C23 and links via a host C toolchain. C-free native targets shipped in v1.2.0: Linux ELF64 and Windows PE32+ execution are verified, while macOS Mach-O output is structurally supported only (native execution blocked/unverified). Typed C call linkage is not proven and no target supports dynamic library loading from a Karkain program.' }],
  }),
  lp({
    slug: 'systems',
    title: 'Systems programming',
    description: 'Systems-programming capabilities.',
    sources: [{ label: 'Memory model', url: `${LANG}/memory-model.rst` }, { label: 'Targets', url: `${KARKAIN}/tree/develop/docs/source/targets` }],
    blocks: [{ type: 'p', text: 'Statically typed core, bounds checking, raw pointers, native compilation and cross-compilation. Ownership/borrow checking and lifetime analysis are still declared-only in SPEC.md §16; not all targets execute. See supported targets and the capability ledger.' }],
  }),
  lp({
    slug: 'testing',
    title: 'Testing',
    description: 'karkain test and std.testing.',
    status: 'implemented-verified',
    sources: [{ label: 'karkain test', url: `${KARKAIN}/blob/develop/docs/source/tools/test.rst` }, { label: 'std.testing', url: `${KARKAIN}/tree/develop/docs/source/stdlib/testing.rst` }],
    blocks: [
      { type: 'p', text: '`karkain test` discovers `*_test.kark`, runs, `--filter`; `std.testing` provides assertion helpers. Exit code 4 on test failure.' },
    ],
  }),
  lp({
    slug: 'specification',
    title: 'Language specification',
    description: 'The single source of truth.',
    sources: [{ label: 'SPEC.md', url: SPEC }, { label: 'Sphinx docs', url: `${KARKAIN}/tree/develop/docs/source` }],
    blocks: [
      { type: 'p', text: 'The authoritative language specification is SPEC.md in the Karkain compiler repository; where it and the reference compiler disagree, the reference compiler wins. The Sphinx documentation in docs/source is the human-facing reference; some sections intentionally lag the implementation.' },
      { type: 'note', kind: 'warning', text: 'This website reproduces a verified subset and links to source; it does not reproduce copyrighted documentation in full.' },
    ],
  }),
  lp({
    slug: 'status',
    title: 'Capability status',
    description: 'Evidence-based feature status.',
    sources: [
      { label: 'Karkain status model', url: `${KARKAIN}/blob/develop/docs/source/status/index.rst` },
      { label: 'Status scope matrix', url: `${KARKAIN}/blob/develop/docs/source/status/scope.rst` },
      { label: 'Feature gates', url: `${KARKAIN}/blob/develop/docs/source/status/feature-matrix.rst` },
    ],
    blocks: [
      { type: 'p', text: 'Every significant capability carries an evidence-based status. Karkains own vocabulary has six levels (Stable, Implemented, Experimental, Developer Preview, Planned, Not Yet Implemented); this site maps them to: Implemented and verified, Implemented partially verified, Experimental, In development, Planned, Not yet implemented.' },
      { type: 'note', title: 'How to read this ledger', kind: 'note', text: 'Statuses reflect the audited repository state on 2026-11-29. Where compiler-repository documents disagree (for example concurrency parity or async), the evidence column states the conflict instead of resolving it silently.' },
      { type: 'table', headers: ['Capability', 'Status', 'Evidence and limitations'], rows: capabilityRows },
      { type: 'p', text: 'This table is the capability ledger previously available only through site search. Per-feature gate names and source links are listed in the Karkain status/scope and feature-matrix documents.' },
    ],
  }),
];


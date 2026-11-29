import { DocPage } from '../models/content.models';

const KARKAIN = 'https://github.com/ajit-ai/Karkain';
const DOCS = `${KARKAIN}/tree/develop/docs/source`;
const EXAMPLES = `${KARKAIN}/tree/develop/examples`;

function l(p: Omit<DocPage, 'section'>): DocPage {
  return { section: 'Learn', route: `/learn/${p.slug}`, ...p };
}

export const LEARN_PAGES: DocPage[] = [
  l({
    slug: 'getting-started',
    title: 'Getting started',
    description: 'Install Karkain and run your first program.',
    sources: [{ label: 'Getting started', url: `${DOCS}/getting-started` }],
    blocks: [
      { type: 'p', text: 'Karkain needs no backend for a hello-world. Install a verified binary or build from source, then run a `.kark` file.' },
      { type: 'code', language: 'kark', title: 'hello.kark', code: 'func main() {\n    println("Hello, Karkain!")\n}' },
      { type: 'code', language: 'sh', title: 'run', code: 'karkain run hello.kark', output: 'Hello, Karkain!' },
    ],
    related: [{ title: 'Installation', route: '/learn/installation' }, { title: 'Hello World', route: '/learn/hello-world' }],
  }),
  l({
    slug: 'installation',
    title: 'Installation',
    description: 'Install Karkain from binaries or source.',
    sources: [{ label: 'Installation', url: `${DOCS}/getting-started/installation.rst` }],
    blocks: [
      { type: 'h2', text: 'Prebuilt binaries' },
      { type: 'p', text: 'Published v1.2.0 (current stable) and v1.1.0 (historical) archives are on GitHub Releases with a checksums.txt. Always verify checksums. The v1.2.0 archives were locally built and were not CI-green. See /releases.' },
      { type: 'h2', text: 'Build from source' },
      { type: 'p', text: 'Requires Go 1.21+ and Git. The C-backed path also needs a C compiler (GCC, Clang, or MSVC); the C-free native targets do not.' },
      { type: 'code', language: 'sh', code: 'git clone https://github.com/ajit-ai/Karkain.git\ncd Karkain\ngo build -o karkain ./cmd/karkain\n./karkain --version' },
      { type: 'note', kind: 'note', text: 'Building from source is the reliable path for an unlisted platform.' },
    ],
  }),
  l({
    slug: 'hello-world',
    title: 'Hello World',
    description: 'Your first Karkain program.',
    sources: [{ label: 'Example', url: `${EXAMPLES}/01-fundamentals/01_hello_world.kark` }],
    blocks: [
      { type: 'code', language: 'kark', title: 'hello.kark', code: 'func main() {\n    println("Hello, Karkain!")\n}', output: 'Hello, Karkain!' },
      { type: 'list', ordered: true, items: ['Create hello.kark.', 'Run `karkain run hello.kark`.', 'Verify with `karkain check hello.kark`.'] },
    ],
  }),
  l({
    slug: 'first-project',
    title: 'First project',
    description: 'Project layout and manifest.',
    sources: [{ label: 'karkain pkg', url: `${DOCS}/tools/packages.rst` }],
    blocks: [
      { type: 'code', language: 'sh', code: 'karkain pkg init myapp   # project skeleton\nkarkain new myapp        # new project' },
      { type: 'p', text: 'A project uses a `karkain.toml` manifest. Source files use `.kark`.' },
    ],
  }),
  l({
    slug: 'fundamentals',
    title: 'Language fundamentals',
    description: 'Variables, types, functions, control flow.',
    sources: [{ label: 'Fundamentals', url: `${DOCS}/language/fundamentals.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func main() {\n    let x = 1\n    var y = 2\n    if x < y { println("ordered") }\n    while (y > 0) { y = y - 1 }\n}' },
    ],
  }),
  l({
    slug: 'functions-data',
    title: 'Functions and data structures',
    description: 'Functions, structs, enums.',
    sources: [{ label: 'Functions', url: `${DOCS}/language/functions.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'type Point struct { x int; y int }\n\nfunc sum(p) { return p.x + p.y }\n\nfunc main() {\n    let p = Point { x: 1, y: 2 }\n    println(sum(p))\n}', output: '3' },
    ],
  }),
  l({
    slug: 'collections',
    title: 'Collections',
    description: 'Arrays and maps.',
    sources: [{ label: 'Collections', url: `${DOCS}/language/collections.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func main() {\n    let xs = [1, 2, 3]\n    println(len(xs))\n    for x in xs { println(x) }\n    let m = { "k": 1 }\n    println(m)\n}' },
    ],
  }),
  l({
    slug: 'error-handling',
    title: 'Error handling',
    description: 'Option/Result.',
    sources: [{ label: 'Errors', url: `${DOCS}/language/errors.rst` }],
    blocks: [
      { type: 'code', language: 'kark', code: 'func main() {\n    match Some(1) {\n        Some(v) => println(v),\n        None => println(0)\n    }\n}' },
    ],
  }),
  l({
    slug: 'modules',
    title: 'Modules',
    description: 'import + public.',
    sources: [{ label: 'Modules', url: `${DOCS}/language/modules.rst` }],
    blocks: [{ type: 'code', language: 'kark', code: 'import std.string\n\nfunc main() {\n    println(std.string.to_upper("karkain"))\n}' }],
  }),
  l({
    slug: 'stdlib-tutorials',
    title: 'Standard library tutorials',
    description: 'Using std modules.',
    sources: [{ label: 'stdlib', url: `${DOCS}/stdlib` }],
    blocks: [{ type: 'code', language: 'kark', code: 'import std.string\nimport std.collections\n\nfunc main() {\n    println(std.string.to_upper("karkain"))\n}' }],
  }),
  l({
    slug: 'app-development',
    title: 'Application development',
    description: 'Building real applications.',
    sources: [{ label: 'Karkain-Applications', url: 'https://github.com/ajit-ai/Karkain-Applications' }],
    blocks: [{ type: 'p', text: 'See Karkain-Applications for real, runnable applications and capability experiments.' }],
  }),
  l({
    slug: 'testing',
    title: 'Testing',
    description: 'karkain test.',
    sources: [{ label: 'karkain test', url: `${DOCS}/tools/test.rst` }],
    blocks: [
      { type: 'code', language: 'kark', title: 'math_test.kark', code: 'func test_add() {\n    assert(add(1, 2) == 3)\n}' },
      { type: 'code', language: 'sh', code: 'karkain test .\nkarkain test . --filter add' },
    ],
  }),
  l({
    slug: 'advanced',
    title: 'Advanced programming',
    description: 'Concurrency, metaprogramming, FFI.',
    sources: [{ label: 'Concurrency', url: `${DOCS}/language/concurrency.rst` }],
    blocks: [{ type: 'p', text: 'spawn/join/channels (experimental); metaprogramming (experimental); FFI (partially verified).' }],
  }),
  l({
    slug: 'examples',
    title: 'Examples',
    description: 'Real, runnable Karkain programs.',
    sources: [{ label: 'examples', url: EXAMPLES }, { label: 'EXAMPLES.md', url: `${EXAMPLES}/EXAMPLES.md` }],
    blocks: [{ type: 'p', text: 'The compiler repository ships a gated example corpus across categories, pinned to golden output on both engines.' }],
  }),
  l({
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    description: 'Diagnostics and exit codes.',
    sources: [{ label: 'karkain explain', url: `${DOCS}/tools/cli.rst` }],
    blocks: [
      { type: 'list', items: ['`karkain check` - syntax + semantics (exit 3 on error).', '`karkain explain <code>` - explain an error code.', '`karkain lint` - full analysis (exit 7 on findings).', '`karkain target` - supported targets.', 'Exit code 6 = missing toolchain.'] },
    ],
  }),
  l({
    slug: 'migration',
    title: 'Migration guides',
    description: 'Moving between versions.',
    sources: [{ label: 'Release notes', url: `${KARKAIN}/blob/develop/docs/source/release-notes.rst` }],
    blocks: [{ type: 'p', text: 'Migration guidance follows releases: v1.1.0 is historical, v1.2.0 is the current stable release, v1.2.38 is a development state reported on 2026-11-28 (not a release), and v1.3.0 is prepared, not open. See release notes in the compiler repository.' }],
  }),
];

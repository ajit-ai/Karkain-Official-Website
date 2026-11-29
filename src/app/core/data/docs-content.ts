import { DocPage } from '../models/content.models';
import { LANGUAGE_PAGES } from './language-pages';

const KARKAIN = 'https://github.com/ajit-ai/Karkain';
const DOCS = `${KARKAIN}/tree/develop/docs/source`;

function d(p: Omit<DocPage, 'section'>): DocPage {
  return { section: 'Docs', route: `/docs/${p.slug}`, ...p };
}

export const DOC_PAGES: DocPage[] = [
  d({
    slug: 'overview',
    title: 'Documentation home',
    description: 'Karkain documentation: user manual, language reference, compiler reference, API, installation, configuration, compatibility, troubleshooting, FAQ.',
    sources: [{ label: 'Karkain docs', url: DOCS }],
    blocks: [
      { type: 'p', text: 'The authoritative source is the Karkain compiler repository. This portal organizes verified documentation and links to source; it does not duplicate or contradict source-of-truth documents.' },
      { type: 'note', kind: 'note', text: 'Versioned docs structure is ready for a version selector; see Versioning.' },
    ],
  }),
  d({
    slug: 'user-manual',
    title: 'User manual',
    description: 'Using Karkain day to day.',
    sources: [{ label: 'Getting started', url: `${DOCS}/getting-started` }, { label: 'Language guide', url: `${DOCS}/language` }],
    blocks: [{ type: 'p', text: 'Install Karkain, write .kark programs, run/check/build/test, use the standard library and CLI. See Getting started and the Language reference.' }],
  }),
  d({
    slug: 'language-reference',
    title: 'Language reference',
    description: 'Full language reference index.',
    sources: [{ label: 'Language guide', url: `${DOCS}/language` }, { label: 'SPEC.md', url: `${KARKAIN}/blob/develop/SPEC.md` }],
    blocks: [{ type: 'p', text: 'The 27-page language reference is under /language. The single source of truth is SPEC.md; reference compiler wins on conflicts.' }],
  }),
  d({
    slug: 'compiler-reference',
    title: 'Compiler reference',
    description: 'Compiler reference index.',
    sources: [{ label: 'Compiler docs', url: `${DOCS}/compiler` }],
    blocks: [{ type: 'p', text: 'Architecture, KIR, HIR, SSA, kcc, pipeline, runtime, bootstrap, CLI. See /compiler.' }],
  }),
  d({
    slug: 'api-reference',
    title: 'Standard library API reference',
    description: 'Standard-library API.',
    sources: [{ label: 'stdlib docs', url: `${DOCS}/stdlib` }, { label: 'KARKAIN_API_REFERENCE', url: `${KARKAIN}/blob/develop/KARKAIN_API_REFERENCE.md` }],
    blocks: [{ type: 'p', text: 'Per-module API for the verified standard-library modules. See /stdlib.' }],
  }),
  d({
    slug: 'installation',
    title: 'Installation guide',
    description: 'Install Karkain.',
    sources: [{ label: 'Installation', url: `${DOCS}/getting-started/installation.rst` }],
    blocks: [{ type: 'p', text: 'Prebuilt v1.2.0 and v1.1.0 archives for supported platforms, or build from source with Go 1.21+; a C compiler is required for the C-backed path, not for the C-free native targets. The v1.2.0 archives were locally built and were not CI-green. See /learn/installation and /releases.' }],
  }),
  d({
    slug: 'configuration',
    title: 'Configuration reference',
    description: 'karkain.toml and environment.',
    sources: [{ label: 'Packages', url: `${DOCS}/tools/packages.rst` }, { label: 'std.config', url: `${DOCS}/stdlib/config.rst` }],
    blocks: [{ type: 'p', text: 'Project manifest `karkain.toml`; `std.config` module; `KARKAIN_ENGINE`, `KARKAIN_KCC` environment variables; `karkain config`. Verify exact keys against the compiler.' }],
  }),
  d({
    slug: 'compatibility',
    title: 'Compatibility information',
    description: 'Version and platform compatibility.',
    sources: [{ label: 'Status', url: `${DOCS}/status` }, { label: 'Targets', url: `${DOCS}/targets` }],
    blocks: [{ type: 'p', text: 'Capability status model; supported targets; version policy (v1.1.0 historical -> v1.2.0 current stable -> v1.2.x development, reported at v1.2.38 on 2026-11-28 -> v1.3.0 prepared, not open). See /compiler/targets and /language/status.' }],
  }),
  d({
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    description: 'Common issues.',
    sources: [{ label: 'karkain explain', url: `${DOCS}/tools/cli.rst` }],
    blocks: [{ type: 'p', text: 'Use `karkain check`, `karkain explain <code>`, `karkain lint`, `karkain target`. Exit codes: 0 success, 1 failure, 2 usage, 3 compile/check error, 4 test failure, 6 missing toolchain, 7 lint findings. See /learn/troubleshooting.' }],
  }),
  d({
    slug: 'faq',
    title: 'FAQ',
    description: 'Frequently asked questions.',
    blocks: [
      { type: 'h3', text: 'Is Karkain production ready?' },
      { type: 'p', text: 'Karkain v1.2.0 is the current stable release (2026-11-14); v1.1.0 is historical. v1.2.38 is a development state reported on 2026-11-28, not a release. v1.3.0 is prepared, not open. Repository version documents disagree about later series, so none are claimed as open or released. Status is per-capability.' },
      { type: 'h3', text: 'What license?' },
      { type: 'p', text: 'MIT. See the Karkain repository LICENSE.' },
      { type: 'h3', text: 'Is there a package registry?' },
      { type: 'p', text: 'No live package registry; local resolution + lockfiles. A discovery interface is prepared.' },
      { type: 'h3', text: 'Can I run code in the browser?' },
      { type: 'p', text: 'No verified browser execution; the Playground is a planned interface, not a working sandbox.' },
      { type: 'h3', text: 'Does it need a backend?' },
      { type: 'p', text: 'Karkain programs need no backend for this website; this site is static.' },
    ],
  }),
  d({
    slug: 'versioning',
    title: 'Versioning & version selector',
    description: 'Documentation versioning.',
    blocks: [
      { type: 'p', text: 'Documentation distinguishes the v1.1.0 historical release, the v1.2.0 current stable release, the v1.2.x development state (reported at v1.2.38) and v1.3.0 prepared, not open. A version selector is provided; unreleased versions are marked as such.' },
    ],
  }),
];

/** Documentation navigation tree (scalable). */
export interface DocNavSection { title: string; route?: string; items: { title: string; route: string }[]; }

export const DOCS_NAV: DocNavSection[] = [
  { title: 'Start', items: [
    { title: 'Documentation home', route: '/docs/overview' },
    { title: 'Getting started', route: '/learn/getting-started' },
    { title: 'Installation', route: '/learn/installation' },
  ] },
  { title: 'User manual', items: [
    { title: 'User manual', route: '/docs/user-manual' },
    { title: 'Configuration', route: '/docs/configuration' },
    { title: 'Troubleshooting', route: '/docs/troubleshooting' },
    { title: 'FAQ', route: '/docs/faq' },
  ] },
  { title: 'Language reference', items: [
    { title: 'Overview', route: '/language/overview' },
    { title: 'Syntax & grammar', route: '/language/syntax' },
    { title: 'Types', route: '/language/types' },
    { title: 'Type system', route: '/language/type-system' },
    { title: 'Functions & methods', route: '/language/functions' },
    { title: 'Structs', route: '/language/structs' },
    { title: 'Enums', route: '/language/enums' },
    { title: 'Interfaces', route: '/language/interfaces' },
    { title: 'Generics', route: '/language/generics' },
    { title: 'Collections', route: '/language/collections' },
    { title: 'Modules', route: '/language/modules' },
    { title: 'Control flow', route: '/language/control-flow' },
    { title: 'Error handling', route: '/language/errors' },
    { title: 'Memory', route: '/language/memory' },
    { title: 'Concurrency', route: '/language/concurrency' },
    { title: 'Async', route: '/language/async' },
    { title: 'FFI', route: '/language/ffi' },
    { title: 'Specification', route: '/language/specification' },
    { title: 'Capability status', route: '/language/status' },
  ] },
  { title: 'Compiler', items: [
    { title: 'Compiler overview', route: '/compiler' },
    { title: 'Architecture', route: '/compiler/architecture' },
    { title: 'KIR', route: '/compiler/kir' },
    { title: 'Targets', route: '/compiler/targets' },
    { title: 'CLI reference', route: '/compiler/cli' },
  ] },
  { title: 'Standard library', items: [
    { title: 'stdlib overview', route: '/stdlib' },
  ] },
  { title: 'Reference', items: [
    { title: 'Language reference', route: '/docs/language-reference' },
    { title: 'Compiler reference', route: '/docs/compiler-reference' },
    { title: 'API reference', route: '/docs/api-reference' },
    { title: 'Compatibility', route: '/docs/compatibility' },
    { title: 'Versioning', route: '/docs/versioning' },
  ] },
];

export const ALL_DOCS_PAGES: DocPage[] = [...DOC_PAGES, ...LANGUAGE_PAGES];

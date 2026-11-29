import { DocPage } from '../models/content.models';

const KARKAIN = 'https://github.com/ajit-ai/Karkain';
const COMP = `${KARKAIN}/tree/develop/docs/source/compiler`;
const TGT = `${KARKAIN}/tree/develop/docs/source/targets`;

function c(p: Omit<DocPage, 'section'>): DocPage {
  return { section: 'Compiler', route: `/compiler/${p.slug}`, ...p };
}

export const COMPILER_PAGES: DocPage[] = [
  c({ slug: 'overview', title: 'Compiler overview', description: 'Karkain compiler.', sources: [{ label: 'Compiler docs', url: COMP }], blocks: [
    { type: 'p', text: 'Karkain is a statically typed language compiled to C23. Two engines produce byte-identical output on the verified surface: a reference Go front end and the self-hosted `kcc`.' },
    { type: 'p', text: 'Pipeline: lexer -> parser -> semantic analysis -> type checking -> KIR -> optimization -> code generation -> C23 -> host C toolchain, or C-free native back end.' },
  ], route: '/compiler' }),
  c({ slug: 'architecture', title: 'Architecture', description: 'Compiler architecture.', sources: [{ label: 'architecture.rst', url: `${COMP}/architecture.rst` }], blocks: [
    { type: 'p', text: 'The reference compiler is written in Go (cmd/karkain; pkg/lexer, parser, sema, codegen, ir/ssa, cli, pm, target, wasm, lsp, diagnostics...). The self-hosted kcc is written in Karkain (src/compiler/*.kark).' },
  ] }),
  c({ slug: 'lexer', title: 'Lexer', description: 'Tokenization.', sources: [{ label: 'SPEC sec.1', url: `${KARKAIN}/blob/develop/SPEC.md` }], blocks: [
    { type: 'p', text: 'UTF-8 source; keyword/identifier/literal tokenization; line comments; block comments (engine differences noted). Numeric error codes (e.g. K001 parse, K002 name resolution, K113 const reassign).' },
  ] }),
  c({ slug: 'parser', title: 'Parser', description: 'Syntax analysis.', sources: [{ label: 'SPEC sec.3', url: `${KARKAIN}/blob/develop/SPEC.md` }], blocks: [{ type: 'p', text: 'Concrete grammar per SPEC; match arms `=>`; struct/enum; functions. Parse error K001.' }] }),
  c({ slug: 'semantic-analysis', title: 'Semantic analysis', description: 'Name resolution + checks.', sources: [{ label: 'Compiler', url: COMP }], blocks: [{ type: 'p', text: 'Name resolution (K002), scope, duplicate definitions, dead-name analysis.' }] }),
  c({ slug: 'type-checking', title: 'Type checking', description: 'Static type checking.', sources: [{ label: 'Types', url: `${KARKAIN}/tree/develop/docs/source/language/types.rst` }], blocks: [{ type: 'p', text: 'Static typing with inference; exhaustive match checking on Go engine; documented kcc differences.' }] }),
  c({ slug: 'kir', title: 'KIR intermediate representation', description: 'KIR.', sources: [{ label: 'kir.rst', url: `${COMP}/kir.rst` }], blocks: [{ type: 'p', text: 'KIR v1 text is emitted via `karkain kir`; `--verify` checks its structure. KIR is not yet consumed by the build/run backend - emission and verification only. HIR and SSA stages exist in the Go front end.' }] }),
  c({ slug: 'optimization', title: 'Optimization', description: 'Optimizer.', status: 'implemented-partial', sources: [{ label: 'Compiler', url: COMP }], blocks: [{ type: 'p', text: 'Optimizer/memory/profiling (v1.1.0). No fabricated performance numbers.' }] }),
  c({ slug: 'code-generation', title: 'Code generation', description: 'C23 emission + native.', sources: [{ label: 'Targets', url: TGT }], blocks: [{ type: 'p', text: 'Emits C23; links via host C compiler; C-free native back end with machine-code encoders and ELF/PE/Mach-O writers shipped in v1.2.0. Mach-O is structural only; native execution is verified on Linux ELF and Windows PE, not macOS. `karkain transpile`.' }] }),
  c({ slug: 'execution-engines', title: 'Execution engines', description: 'Go front end + kcc.', sources: [{ label: 'kcc.rst', url: `${COMP}/kcc.rst` }], blocks: [{ type: 'p', text: '`kcc` default; `--engine go` / `KARKAIN_ENGINE=go`. Byte-identical output is claimed on the gated corpus, not universally. Stage-2 == stage-3 was verified historically (Phases 99/107), but the v1.2.0 self-bootstrap closure is carried to v1.3.0 as unmet. WASM is a Go-engine production candidate.' }] }),
  c({ slug: 'native-compilation', title: 'Native compilation', description: 'Native targets.', sources: [{ label: 'Targets', url: TGT }], blocks: [{ type: 'p', text: 'C-free native targets native-x86_64-windows/linux/macos (v1.2.0): Linux ELF execution green, Windows PE32+ execution verified, macOS Mach-O structurally supported only (native execution blocked/unverified). Qualified subset; outside it is refused by name.' }] }),
  c({ slug: 'targets', title: 'Supported targets', description: 'Target matrix.', sources: [{ label: 'Targets', url: TGT }, { label: 'karkain target', url: `${KARKAIN}/blob/develop/docs/source/tools/target.rst` }], blocks: [
    { type: 'p', text: 'Run `karkain target` for the host triple + matrix. C-free native-x86_64-{windows,linux,macos} (macOS output is structural, execution unverified); C-backed triples; wasm32-wasi (Go-engine production candidate, wasmtime-gated). Honest no-cross-linker diagnostics. Not all targets execute.' },
  ] }),
  c({ slug: 'cross-compilation', title: 'Cross-compilation', description: 'Cross targets.', status: 'implemented-partial', sources: [{ label: 'cross-compilation.rst', url: `${TGT}/cross-compilation.rst` }], blocks: [{ type: 'p', text: '`karkain build --target <triple>`; triple-prefixed cross-gcc then clang `--target`; never silent host fallback; `karkain run --target <foreign>` refused.' }] }),
  c({ slug: 'diagnostics', title: 'Diagnostics', description: 'Error model.', sources: [{ label: 'karkain explain', url: `${KARKAIN}/blob/develop/docs/source/tools/cli.rst` }], blocks: [{ type: 'p', text: 'Numeric error codes; `karkain explain <code>`. Runtime error model `runtime error: <kind> at <file>:<line>` with stack traces. Exit codes documented.' }] }),
  c({ slug: 'cli', title: 'Compiler command reference', description: 'CLI.', sources: [{ label: 'CLI reference', url: `${KARKAIN}/blob/develop/docs/source/tools/cli.rst` }], blocks: [
    { type: 'list', items: ['check', 'build', 'run', 'test', 'transpile', 'fmt', 'lint', 'debug', 'prof', 'target', 'pkg', 'workspace', 'clean', 'explain', 'bench', 'lsp', 'language-server', 'new', 'kir', 'wit', 'sbom', 'dap', 'coverage', 'config', 'ide info'].map(x => `karkain ${x}`) },
    { type: 'p', text: 'Use `-h/--help` for the authoritative list. Some commands are engine-bounded: `debug` and `prof` are Go-engine-only. `KARKAIN_ENGINE`, `KARKAIN_KCC`.' },
  ] }),
  c({ slug: 'build-process', title: 'Build process', description: 'Building Karkain programs.', sources: [{ label: 'karkain build', url: `${KARKAIN}/blob/develop/docs/source/tools/build.rst` }], blocks: [{ type: 'p', text: '`karkain build <file.kark>`; transpile to C + link; cross targets; `karkain clean`. Building the compiler needs Go 1.21+ + C compiler.' }] }),
];

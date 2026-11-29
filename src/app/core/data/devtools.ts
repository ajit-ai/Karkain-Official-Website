import { CatalogueEntry } from '../models/content.models';

const ORG = 'https://github.com/ajit-ai';
const KARKAIN = `${ORG}/Karkain`;

/** Developer tools. Only verified available functionality is marked as available. */
export interface DevToolEntry extends CatalogueEntry {
  /** id for routing/filtering */
  id: string;
}

export const DEV_TOOLS: DevToolEntry[] = [
  // ---- Tools shipped inside the Karkain compiler repository ----
  { id: 'formatter', name: 'Karkain Formatter (karkain fmt)', category: 'Formatter', purpose: 'Canonicalize formatting; --check to verify.', status: 'implemented-verified', repositoryUrl: KARKAIN, documentationUrl: `${KARKAIN}/blob/develop/docs/source/tools/fmt.rst`, karkainCompatibility: 'v1.1.0+', note: 'CLI command in the compiler.' },
  { id: 'linter', name: 'Karkain Linter (karkain lint)', category: 'Compiler utilities', purpose: 'Full front-end analysis including borrow checking.', status: 'implemented-verified', repositoryUrl: KARKAIN, documentationUrl: `${KARKAIN}/blob/develop/docs/source/tools`, karkainCompatibility: 'v1.1.0+', note: 'Exit code 7 on findings.' },
  { id: 'debugger', name: 'Karkain Debugger (karkain debug / dbg)', category: 'Debugger', purpose: 'Opt-in function enter/leave trace; DWARF debug info; live gdb walk with Karkain backtrace.', status: 'implemented-partial', repositoryUrl: KARKAIN, documentationUrl: `${KARKAIN}/blob/develop/docs/source/tools/debug.rst`, karkainCompatibility: 'Go-engine instrumentation', note: 'Debug trace + DWARF; profiling/debug Go-engine.' },
  { id: 'testing', name: 'Karkain Testing (karkain test)', category: 'Testing tools', purpose: 'Discover *_test.kark, run, --filter; assertion helpers in std.testing.', status: 'implemented-verified', repositoryUrl: KARKAIN, documentationUrl: `${KARKAIN}/blob/develop/docs/source/tools/test.rst`, karkainCompatibility: 'Both engines', note: 'Exit code 4 on test failure.' },
  { id: 'lsp', name: 'Karkain Language Server (karkain lsp)', category: 'Language server', purpose: 'Language Server Protocol over stdio.', status: 'implemented-verified', repositoryUrl: KARKAIN, documentationUrl: `${KARKAIN}/blob/develop/docs/source/tools/lsp.rst`, karkainCompatibility: 'LSP v2 (v1.1.0+)', note: 'Alias: karkain language-server.' },
  { id: 'profiler', name: 'Karkain Profiler (karkain prof)', category: 'Compiler utilities', purpose: 'Per-function counts/timings/flame-graph data.', status: 'implemented-partial', repositoryUrl: KARKAIN, documentationUrl: `${KARKAIN}/blob/develop/docs/source/tools/profile.rst`, karkainCompatibility: 'Go-engine instrumentation' },
  { id: 'kcc', name: 'Self-hosted kcc engine', category: 'Compiler utilities', purpose: 'Self-hosted Karkain compiler engine; owns native back end + machine-code encoders.', status: 'implemented-verified', repositoryUrl: KARKAIN, karkainCompatibility: 'default engine; Go front end selectable', note: 'Stage-2 == stage-3 was verified historically (Phases 99/107); the v1.2.0 self-bootstrap closure is carried to v1.3.0 as unmet, so it is not claimed as a released verification.' },
  { id: 'pkg', name: 'Karkain Package Manager (karkain pkg / workspace)', category: 'Compiler utilities', purpose: 'Local resolution + lockfiles; project skeleton; workspaces.', status: 'implemented-partial', repositoryUrl: KARKAIN, documentationUrl: `${KARKAIN}/blob/develop/docs/source/tools/packages.rst`, karkainCompatibility: 'v1.1.0+', note: 'Local registry; no live package registry.' },
  { id: 'karkain-new', name: 'Project scaffolding (karkain new / karkain pkg init)', category: 'Project manager', purpose: 'Create project skeletons.', status: 'implemented-verified', repositoryUrl: KARKAIN, karkainCompatibility: 'v1.1.0+' },

  // ---- Editor integrations ----
  { id: 'vscode', name: 'Karkain for VS Code', category: 'IDE', purpose: 'VS Code extension: syntax highlighting, snippets, language configuration, LSP client; .vsix artifacts.', status: 'implemented-verified', repositoryUrl: `${ORG}/Karkain-VSCode`, karkainCompatibility: 'Karkain toolchain', note: 'Real extension repository.' },
  { id: 'tmLanguage', name: 'karkain-tmLanguage', category: 'IDE', purpose: 'TextMate grammar for Karkain syntax highlighting in editors.', status: 'implemented-verified', repositoryUrl: `${ORG}/karkain-tmLanguage` },

  // ---- Standalone developer-tool projects ----
  { id: 'ide', name: 'Karkain IDE', category: 'IDE', purpose: 'Headless-first IDE for Karkain; CLI/TUI + local service (not a desktop GUI).', status: 'in-development', repositoryUrl: `${ORG}/Karkain-IDE`, karkainCompatibility: 'Karkain v1.2.0 toolchain' },
  { id: 'code-editor', name: 'Karkain Code Editor', category: 'Code editor', purpose: 'Standalone, terminal-first editor for Karkain source; works without Karkain IDE.', status: 'in-development', repositoryUrl: `${ORG}/Karkain-Code-Editor` },
  { id: 'project-manager', name: 'Karkain Project Manager', category: 'Project manager', purpose: 'Local-first CLI/TUI for planning work: projects, tasks, milestones, dependencies (not ERP/CRM).', status: 'in-development', repositoryUrl: `${ORG}/Karkain-Project-Manager`, note: 'Projects & work items partly planned.' },
  { id: 'build-manager', name: 'Karkain Build Manager', category: 'Build manager', purpose: 'CLI/TUI build orchestrator for Karkain workspaces: dependency graphs, incremental rebuilds, artifacts; distinct from the compiler.', status: 'in-development', repositoryUrl: `${ORG}/Karkain-Build-Manager` },
  { id: 'desktop-environment', name: 'Karkain Desktop Environment', category: 'IDE', purpose: 'Minimal native shell/window-management capability probe.', status: 'planned', repositoryUrl: `${ORG}/Karkain-Desktop-Environment`, note: 'PLANNED; NOT STARTED; blocked in Karkain v1.2.0.' },

  // ---- Playground & registry (clearly labelled) ----
  { id: 'playground', name: 'Karkain Playground', category: 'Playground', purpose: 'Browser playground UI + architecture for a future secure execution environment.', status: 'planned', note: 'No arbitrary code execution; not a live sandbox.', repositoryUrl: KARKAIN },
  { id: 'registry', name: 'Karkain Package Registry', category: 'Package registry', purpose: 'Ecosystem discovery interface; future-ready.', status: 'planned', note: 'No live package registry exists; local resolution only.', repositoryUrl: KARKAIN },
];

export const DEV_TOOL_CATEGORIES = [
  'IDE', 'Code editor', 'Project manager', 'Build manager', 'Formatter', 'Debugger',
  'Testing tools', 'Language server', 'Compiler utilities', 'Playground', 'Package registry',
];

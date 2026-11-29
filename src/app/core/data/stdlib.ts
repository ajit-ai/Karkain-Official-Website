import { CatalogueEntry } from '../models/content.models';

const KARKAIN = 'https://github.com/ajit-ai/Karkain';
const STDLIB_SRC = `${KARKAIN}/tree/develop/stdlib`;
const STDLIB_DOCS = `${KARKAIN}/tree/develop/docs/source/stdlib`;

/**
 * Core standard-library modules.
 * Source of truth: Karkain/docs/source/stdlib/index.rst on develop and the
 * Phase 132 API freeze report. The v1.1.0 tag lists 10 importable modules
 * (std.string through std.db); the remaining entries are v1.2.x development
 * state. Function counts are documented counts, not independently gate-verified.
 * "Implemented" = importable, tested, byte-identical on both engines per docs.
 */
export interface StdlibModule extends CatalogueEntry {
  module: string;
  functions?: number;
  importable: boolean;
  docPage?: string;
}

const CORE_STDLIB_MODULES: StdlibModule[] = [
  { module: 'std.string', name: 'std.string', category: 'Strings', purpose: 'String manipulation utilities', status: 'implemented-verified', functions: 27, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/strings`, repositoryUrl: STDLIB_SRC, docPage: 'strings' },
  { module: 'std.collections', name: 'std.collections', category: 'Collections', purpose: 'Array and map helpers', status: 'implemented-verified', functions: 24, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/collections`, repositoryUrl: STDLIB_SRC, docPage: 'collections' },
  { module: 'std.io', name: 'std.io', category: 'I/O', purpose: 'File and stream I/O', status: 'implemented-verified', functions: 11, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/io`, repositoryUrl: STDLIB_SRC, docPage: 'io' },
  { module: 'std.encoding', name: 'std.encoding', category: 'Encoding', purpose: 'Hex, Base64 and UTF-8 codecs', status: 'implemented-verified', functions: 7, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/encoding`, repositoryUrl: STDLIB_SRC, docPage: 'encoding' },
  { module: 'std.crypto', name: 'std.crypto', category: 'Crypto', purpose: 'SHA-256 / SHA-512 digests', status: 'implemented-verified', functions: 2, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/crypto`, repositoryUrl: STDLIB_SRC, docPage: 'crypto' },
  { module: 'std.testing', name: 'std.testing', category: 'Testing', purpose: 'Assertion and check helpers', status: 'implemented-verified', functions: 9, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/testing`, repositoryUrl: STDLIB_SRC, docPage: 'testing' },
  { module: 'std.numerics', name: 'std.numerics', category: 'Numerics', purpose: 'Numerical/ML foundation (vector/matrix/tensor ops)', status: 'implemented-verified', functions: 40, importable: true, karkainCompatibility: 'Both engines', repositoryUrl: STDLIB_SRC, docPage: 'numerics' },
  { module: 'std.net', name: 'std.net', category: 'Networking', purpose: 'TCP networking (Address/Endpoint/Connection/Listener)', status: 'implemented-verified', functions: 10, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/net`, repositoryUrl: STDLIB_SRC, docPage: 'net' },
  { module: 'std.http', name: 'std.http', category: 'Networking', purpose: 'HTTP/1.1 client/server building blocks', status: 'implemented-verified', functions: 20, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/http`, repositoryUrl: STDLIB_SRC, docPage: 'http', note: 'Partial web framework surface; no routing/middleware/TLS.' },
  { module: 'std.db', name: 'std.db', category: 'Database', purpose: 'Backend-neutral database layer (SQL subset)', status: 'implemented-verified', functions: 20, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/db`, repositoryUrl: STDLIB_SRC, docPage: 'db' },
  { module: 'std.path', name: 'std.path', category: 'Filesystem', purpose: 'Cross-platform path manipulation', status: 'implemented-verified', functions: 9, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/path`, repositoryUrl: STDLIB_SRC, docPage: 'path' },
  { module: 'std.env', name: 'std.env', category: 'Environment', purpose: 'Environment variable access', status: 'implemented-verified', functions: 9, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/env`, repositoryUrl: STDLIB_SRC, docPage: 'env' },
  { module: 'std.time', name: 'std.time', category: 'Time', purpose: 'Time and date utilities', status: 'implemented-verified', functions: 11, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/time`, repositoryUrl: STDLIB_SRC, docPage: 'time' },
  { module: 'std.random', name: 'std.random', category: 'Random', purpose: 'Random number generation', status: 'implemented-verified', functions: 7, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/random`, repositoryUrl: STDLIB_SRC, docPage: 'random' },
  { module: 'std.json', name: 'std.json', category: 'Encoding', purpose: 'JSON field extraction and serialization', status: 'implemented-verified', functions: 6, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/json`, repositoryUrl: STDLIB_SRC, docPage: 'json' },
  { module: 'std.core', name: 'std.core', category: 'Core', purpose: 'Core helpers (identity, clamp, min/max, range, sum, product, Option/Result predicates)', status: 'implemented-verified', functions: 20, importable: true, karkainCompatibility: 'Both engines; promoted in v1.2.x', documentationUrl: `${STDLIB_DOCS}/core`, repositoryUrl: STDLIB_SRC, docPage: 'core' },
  { module: 'std.math', name: 'std.math', category: 'Math', purpose: 'Math utilities (abs, sqrt, pow, gcd, lcm, factorial)', status: 'implemented-verified', functions: 15, importable: true, karkainCompatibility: 'Both engines; promoted in v1.2.x', documentationUrl: `${STDLIB_DOCS}/math`, repositoryUrl: STDLIB_SRC, docPage: 'math' },
  { module: 'std.filesystem', name: 'std.filesystem', category: 'Filesystem', purpose: 'File and directory operations', status: 'implemented-verified', functions: 14, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/filesystem`, repositoryUrl: STDLIB_SRC, docPage: 'filesystem' },
  { module: 'std.log', name: 'std.log', category: 'Logging', purpose: 'Structured logging', status: 'implemented-verified', functions: 6, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/log`, repositoryUrl: STDLIB_SRC, docPage: 'log' },
  { module: 'std.config', name: 'std.config', category: 'Configuration', purpose: 'Configuration management', status: 'implemented-verified', functions: 5, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/config`, repositoryUrl: STDLIB_SRC, docPage: 'config' },
  { module: 'std.process', name: 'std.process', category: 'Process', purpose: 'Process management and execution', status: 'implemented-verified', functions: 10, importable: true, karkainCompatibility: 'Both engines', documentationUrl: `${STDLIB_DOCS}/process`, repositoryUrl: STDLIB_SRC, docPage: 'process', note: 'develop stdlib/index.rst lists std.process as implemented, but the same page still contains a stale "does not exist" paragraph - contradiction disclosed; not independently re-verified.' },
  { module: 'std.generics', name: 'std.generics', category: 'Generics', purpose: 'Generic containers Stack[T] / Queue[T] (Phase 146, gated on both engines).', status: 'implemented-verified', importable: true, karkainCompatibility: 'Both engines; v1.2.x development', documentationUrl: `${KARKAIN}/blob/develop/docs/source/status/feature-matrix.rst`, repositoryUrl: STDLIB_SRC },
  { module: 'std.os', name: 'std.os', category: 'System', purpose: 'C23 OS metric / process enumeration module (v1.2.19).', status: 'implemented-verified', importable: true, karkainCompatibility: 'C23 path; v1.2.x development', documentationUrl: `${STDLIB_DOCS}/os`, repositoryUrl: STDLIB_SRC },
];

const V110_MODULES = new Set([
  'std.string', 'std.collections', 'std.io', 'std.encoding', 'std.crypto',
  'std.testing', 'std.numerics', 'std.net', 'std.http', 'std.db',
]);

/**
 * Availability distinguishes the v1.1.0 released baseline (10 modules) from
 * modules introduced in the v1.2.x development line. Function counts are
 * documented counts, not independently gate-verified counts.
 */
export const STDLIB_MODULES: StdlibModule[] = CORE_STDLIB_MODULES.map(m => ({
  ...m,
  karkainCompatibility: V110_MODULES.has(m.module)
    ? 'Both engines; importable in v1.1.0'
    : 'Both engines; v1.2.x development (not in v1.1.0)',
  note: m.functions === undefined ? m.note : `${m.note ?? ''}${m.note ? ' ' : ''}Function count is documented, not independently gate-verified.`.trim(),
}));

/** Modules present in stdlib/ but NOT importable (no runtime backing). */
export const STDLIB_NOT_IMPORTABLE: StdlibModule[] = [
  { module: 'std.system', name: 'std.system', category: 'System', purpose: 'System information', status: 'not-yet-implemented', importable: false, note: 'Non-canonical syntax; no runtime builtin backing (Phase 109 boundary).' },
  { module: 'std.gpu', name: 'std.gpu', category: 'Compute', purpose: 'GPU kernels', status: 'experimental', importable: false, note: 'Compile-only @target(gpu) surface; not an importable std module.' },
  { module: 'std.async', name: 'std.async', category: 'Async', purpose: 'Asynchronous operations', status: 'not-yet-implemented', importable: false, note: 'Non-canonical syntax; no runtime backing.' },
];

/** Identified needs with no module in the repository. */
export const STDLIB_NOT_PRESENT = ['std.memory', 'std.concurrency', 'std.diagnostics'];

/**
 * Advanced independent-library programme (separate from the core stdlib).
 * These are independent repositories, with qualification tied to a stable
 * v1.3.0 baseline if and when that version is opened.
 */
export const ADVANCED_LIBRARY_PROGRAMME_NOTE =
  'Advanced independent libraries are developed in separate Karkain repositories (frameworks, SDKs, numerics, networking, database, etc.) and are migration/qualification targets for a stable v1.3.0 baseline if and when it is opened. They are not part of the core standard library and are not represented as released here unless individually verified.';

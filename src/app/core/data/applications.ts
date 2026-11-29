import { CatalogueEntry } from '../models/content.models';

const REPO = 'https://github.com/ajit-ai/Karkain-Applications';

/**
 * Karkain Applications - real-world capability laboratory.
 * Source repository preserved: https://github.com/ajit-ai/Karkain-Applications
 * Existing applications are kept separate from proposed future applications.
 * Per-app status follows the repository's own vocabulary; unverified entries are marked.
 */
export interface ApplicationEntry extends CatalogueEntry {
  /** directory under applications/ in Karkain-Applications */
  path?: string;
  /** roadmap id (A01..A88) when mapped */
  roadmapId?: string;
}

const app = (a: ApplicationEntry): ApplicationEntry => ({
  category: 'Application',
  repositoryUrl: REPO,
  karkainCompatibility: 'Karkain v1.1.0 baseline (per repository); some features rely on v1.2.x additions',
  ...a,
});

/** Existing application projects in the repository (applications/). */
export const APPLICATIONS: ApplicationEntry[] = [
  app({ name: '01-csv-tool', path: 'applications/01-csv-tool', roadmapId: 'A05', status: 'implemented-verified', purpose: 'CSV/Data processing tool (filter/transform/aggregate/sort/output).', note: 'Verified execution pinned in expected.txt.' }),
  app({ name: '02-log-analyzer', path: 'applications/02-log-analyzer', roadmapId: 'A04', status: 'implemented-verified', purpose: 'Log analyzer (filter/search/aggregate/statistics).', note: 'Verified execution pinned.' }),
  app({ name: '03-source-analyzer', path: 'applications/03-source-analyzer', roadmapId: 'A07', status: 'implemented-verified', purpose: 'Source code analyzer (lines/functions/modules/imports; textual heuristics).', note: 'Verified execution pinned. Not an AST tool.' }),
  app({ name: '04-tcp-echo', path: 'applications/04-tcp-echo', roadmapId: 'A13/A14', status: 'implemented-verified', purpose: 'TCP echo server + client; real two-process loopback.', note: 'Verified pinned.' }),
  app({ name: '05-http-service', path: 'applications/05-http-service', roadmapId: 'A16/A17', status: 'implemented-verified', purpose: 'HTTP client + server; routes /hello /status 404/405; real loopback.', note: 'Subset; no routing framework/middleware.' }),
  app({ name: '06-db-crud', path: 'applications/06-db-crud', roadmapId: 'A20/A21', status: 'implemented-verified', purpose: 'Database CLI + CRUD over SQL-subset engine with file persistence.', note: 'Not a general SQL implementation.' }),
  app({ name: '07-worker-pool', path: 'applications/07-worker-pool', roadmapId: 'A25-A30', status: 'implemented-verified', purpose: 'Concurrency: worker pool, producer/consumer, concurrent file + HTTP, event processing, parallel data.', note: 'Channel-based; no preemptive pool/timeouts.' }),
  app({ name: '08-system-info', path: 'applications/08-system-info', roadmapId: 'A01', status: 'not-yet-implemented', purpose: 'System information tool.', note: 'BLOCKED: no implementation; capability boundary recorded.' }),
  app({ name: '09-file-tool', path: 'applications/09-file-tool', roadmapId: 'A02', status: 'implemented-partial', purpose: 'File management (flat list/read/probe/write/delete/search).', note: 'No recursive walk/stat.' }),
  app({ name: '10-config-manager', path: 'applications/10-config-manager', roadmapId: 'A03', status: 'implemented-partial', purpose: 'Configuration manager (INI-like show/get/validate).', note: 'No JSON.' }),
  app({ name: '11-backup', path: 'applications/11-backup', roadmapId: 'A06', status: 'implemented-partial', purpose: 'Backup utility (flat content-compare, idempotent).', note: 'No stat/mtime/mkdir/recursion.' }),
  app({ name: '12-project-explorer', path: 'applications/12-project-explorer', roadmapId: 'A08', status: 'implemented-verified', purpose: 'CLI project inspection (flat listing, sizes, totals, manifest check).', note: 'No recursion/stat.' }),
  app({ name: '13-dep-inspector', path: 'applications/13-dep-inspector', roadmapId: 'A09', status: 'implemented-verified', purpose: 'Dependency inspector (name/version/dependency listing).', note: 'No resolution/network.' }),
  app({ name: '14-code-format', path: 'applications/14-code-format', roadmapId: 'A10', status: 'implemented-partial', purpose: 'Code formatting (trailing-whitespace normalizer only).', note: 'No parser/AST API.' }),
  app({ name: '15-doc-gen', path: 'applications/15-doc-gen', roadmapId: 'A11', status: 'implemented-verified', purpose: 'Documentation generator (textual signatures + comment counts).', note: 'Not an AST tool.' }),
  app({ name: '16-build-assist', path: 'applications/16-build-assist', roadmapId: 'A12', status: 'implemented-partial', purpose: 'Build/project assistant (layout validation + next-command suggestions).', note: 'No toolchain invocation.' }),
  app({ name: '17-udp', path: 'applications/17-udp', roadmapId: 'A15', status: 'not-yet-implemented', purpose: 'UDP application.', note: 'BLOCKED: no UDP builtins; documentation only.' }),
  app({ name: '18-rest-tasks', path: 'applications/18-rest-tasks', roadmapId: 'A18', status: 'implemented-verified', purpose: 'REST task management (CRUD, validation, 200/201/400/404; in-memory store).', note: 'Text bodies; no external SQL.' }),
  app({ name: '19-task-service', path: 'applications/19-task-service', roadmapId: 'A22', status: 'implemented-verified', purpose: 'Database-backed REST service with file store + restart persistence.', note: 'No external SQL/joins.' }),
  app({ name: '20-db-transactions', path: 'applications/20-db-transactions', roadmapId: 'A23', status: 'implemented-verified', purpose: 'Transactional application (application-level snapshot/rollback recovery).', note: 'Not ACID; no native DB transactions.' }),
  app({ name: '21-db-admin', path: 'applications/21-db-admin', roadmapId: 'A24', status: 'implemented-verified', purpose: 'Database administration (read-only inspect/tables/schema/dump/validate/stats).', note: 'Strictly read-only; not production admin.' }),
  app({ name: '22-websocket', path: 'applications/22-websocket', roadmapId: 'A19', status: 'not-yet-implemented', purpose: 'WebSocket real-time dashboard.', note: 'BLOCKED: no WebSocket capability; documentation only.' }),
  app({ name: '23-batch-etl', path: 'applications/23-batch-etl', roadmapId: 'A36', status: 'implemented-verified', purpose: 'Application server / batch ETL (INI config, ordered steps, logging).', note: 'Foreground; no daemonize/signals.' }),
  app({ name: '24-gui', path: 'applications/24-gui', status: 'not-yet-implemented', purpose: 'GUI application.', note: 'BLOCKED: no GUI capability exists.' }),
  app({ name: '25-taskops', path: 'applications/25-taskops', status: 'implemented-verified', purpose: 'Task operations application.', note: 'docs/applications.rst records A62 as implemented (Phase 010) with pinned execution; not re-executed here.' }),
  app({ name: '26-advanced', path: 'applications/26-advanced', status: 'implemented-partial', purpose: 'Advanced application.', note: 'docs/applications.rst records A78-A81 as implemented/partial (Phase 011: two-database diff, loopback health mode, workbench and sweep); GUI-dependent variants remain blocked. Not re-executed here.' }),
  app({ name: '90-batch-ledger', path: 'applications/90-batch-ledger', status: 'in-development', purpose: 'Batch ledger application.', note: 'Present in repository; not re-verified here.' }),
  app({ name: '91-csv-validator', path: 'applications/91-csv-validator', status: 'in-development', purpose: 'CSV validator application.', note: 'Present in repository; not re-verified here.' }),
  app({ name: 'flagship', path: 'applications/flagship', status: 'implemented-partial', purpose: 'Flagship capability-laboratory application (status dashboard, runbook sessions, live SELECT, TCP probe).', note: 'See repository CAPABILITY records.' }),
];

/** Proposed future applications (A01-A88 roadmap), kept separate from existing apps. */
export const APPLICATION_ROADMAP_NOTE =
  'Karkain-Applications also records a proposed A01-A88 roadmap with per-entry status (planned/prototype/implemented/runnable/partial/blocked/retired). Proposed entries are NOT released products; see docs/applications.rst in the repository. Existing applications above are separate from proposed future applications.';

export const APPLICATIONS_REPO = REPO;
export const APPLICATION_COUNT = APPLICATIONS.length;

import { CatalogueEntry } from '../models/content.models';

const ORG = 'https://github.com/ajit-ai';

/**
 * The six coordinated Karkain SDKs.
 * Repository existence is verified from the GitHub organisation listing.
 * The previously cited Karkain-Ecosystem source is unavailable (404), so
 * recorded test counts and implementation status are NOT independently
 * verified and are labelled as such.
 */
export interface SdkEntry extends CatalogueEntry {
  family: string;
  repository: string;
  /** verified public API symbols when known */
  publicApi?: string[];
  testsRecorded?: string;
}

export const SDKS: SdkEntry[] = [
  {
    family: 'Application SDK',
    name: 'Karkain Application SDK',
    repository: 'Karkain-Application-SDK',
    repositoryUrl: `${ORG}/Karkain-Application-SDK`,
    category: 'Application',
    purpose: 'Application lifecycle: create/start/dispatch/shutdown with debug diagnostics; configuration profiles.',
    status: 'implemented-partial',
    karkainCompatibility: 'Karkain v1.2.x Go engine; verification not independently available',
    note: 'Repository exists. Recorded claim: only fully implemented SDK with 21/21 tests passing and backward compatibility; the cited source repository is unavailable, so this claim is not independently verified.',
    testsRecorded: '21 passed, 0 failed (recorded, unverified)',
    publicApi: ['app_dispatch', 'app_orchestrate', 'app_run_service', 'app_run_state', 'app_run_configured', 'app_diagnostic_event_status', 'app_debug_enabled', 'app_diagnostic_status', 'app_context_create', 'app_context_create_debug', 'app_config_default', 'app_config_development', 'app_config_production', 'app_config_to_context'],
  },
  {
    family: 'Data SDK',
    name: 'Karkain Data SDK',
    repository: 'Karkain-Data-SDK',
    repositoryUrl: `${ORG}/Karkain-Data-SDK`,
    category: 'Data',
    purpose: 'Dataset access scaffolding.',
    status: 'in-development',
    karkainCompatibility: 'Karkain v1.2.x Go engine',
    note: 'Repository exists. Recorded scaffold status: hardcoded returns; no typed data structure, field access, or serialization engine. Recorded 1/1 trivial test is unverified (source repository unavailable).',
    testsRecorded: '1 passed (trivial, recorded, unverified)',
    publicApi: ['dataset_name', 'dataset_records', 'dataset_to_json', 'dataset_from_json', 'dataset_count'],
  },
  {
    family: 'Database SDK',
    name: 'Karkain Database SDK',
    repository: 'Karkain-Database-SDK',
    repositoryUrl: `${ORG}/Karkain-Database-SDK`,
    category: 'Database',
    purpose: 'Database connection scaffolding.',
    status: 'in-development',
    karkainCompatibility: 'Karkain v1.2.x Go engine',
    note: 'Repository exists. Recorded scaffold status: no SQL engine integration, connection pool, or query support. Recorded 1/1 trivial test is unverified (source repository unavailable).',
    testsRecorded: '1 passed (trivial, recorded, unverified)',
    publicApi: ['db_connect', 'db_disconnect'],
  },
  {
    family: 'Web SDK',
    name: 'Karkain Web SDK',
    repository: 'Karkain-Web-SDK',
    repositoryUrl: `${ORG}/Karkain-Web-SDK`,
    category: 'Web',
    purpose: 'Web HTTP scaffolding.',
    status: 'in-development',
    karkainCompatibility: 'Karkain v1.2.x Go engine',
    note: 'Repository exists. Recorded scaffold status: no HTTP server, request/response types, routing, or middleware. Recorded 1/1 trivial test is unverified (source repository unavailable).',
    testsRecorded: '1 passed (trivial, recorded, unverified)',
    publicApi: ['http_health'],
  },
  {
    family: 'Systems SDK',
    name: 'Karkain Systems SDK',
    repository: 'Karkain-Systems-SDK',
    repositoryUrl: `${ORG}/Karkain-Systems-SDK`,
    category: 'Systems',
    purpose: 'System access scaffolding.',
    status: 'in-development',
    karkainCompatibility: 'Karkain v1.2.x Go engine',
    note: 'Repository exists. Recorded scaffold status: no process enumeration, system metrics, or command execution. Recorded 1/1 trivial test is unverified (source repository unavailable).',
    testsRecorded: '1 passed (trivial, recorded, unverified)',
    publicApi: ['system_info', 'system_proc_run'],
  },
  {
    family: 'Desktop SDK',
    name: 'Karkain Desktop SDK',
    repository: 'Karkain-Desktop-SDK',
    repositoryUrl: `${ORG}/Karkain-Desktop-SDK`,
    category: 'Desktop',
    purpose: 'Desktop window scaffolding.',
    status: 'in-development',
    karkainCompatibility: 'Karkain v1.2.x Go engine',
    note: 'Repository exists. Recorded scaffold status: no GUI backend, window handles, or native integration. Recorded 1/1 trivial test is unverified (source repository unavailable).',
    testsRecorded: '1 passed (trivial, recorded, unverified)',
    publicApi: ['window_create'],
  },
];

export const SDK_FAMILIES = ['Application', 'Data', 'Database', 'Web', 'Systems', 'Desktop'];
/** The only currently verifiable source is the organisation's repository list. */
export const SDK_SOURCE = 'https://github.com/orgs/ajit-ai/repositories';

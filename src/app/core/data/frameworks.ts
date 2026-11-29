import { CatalogueEntry } from '../models/content.models';

const ORG = 'https://github.com/ajit-ai';

/**
 * The 34-project Karkain framework portfolio.
 * Repository existence is verified from the GitHub organisation listing.
 * The previously cited Karkain-Ecosystem implementation register is
 * unavailable (404), so recorded test counts and the register verification
 * status are NOT independently verified and are presented as unverified records.
 * Final qualification is tied to a stable v1.3.0 baseline if and when opened.
 */
export interface FrameworkEntry extends CatalogueEntry {
  number: number;
  testsRecorded?: number;
  registerStatus?: string;
}

const raw: [number, string, number][] = [
  [1, 'Karkain-Testing', 20],
  [2, 'Karkain-CLI', 19],
  [3, 'Karkain-Validation', 35],
  [4, 'Karkain-DI', 20],
  [5, 'Karkain-Plugin', 19],
  [6, 'Karkain-Application', 19],
  [7, 'Karkain-Web', 19],
  [8, 'Karkain-API', 20],
  [9, 'Karkain-RPC', 20],
  [10, 'Karkain-Realtime', 19],
  [11, 'Karkain-WebSocket', 19],
  [12, 'Karkain-Microservices', 19],
  [13, 'Karkain-ORM', 19],
  [14, 'Karkain-Migrations', 19],
  [15, 'Karkain-Repository', 19],
  [16, 'Karkain-Security', 20],
  [17, 'Karkain-Identity', 19],
  [18, 'Karkain-Messaging', 18],
  [19, 'Karkain-GUI', 18],
  [20, 'Karkain-Desktop', 18],
  [21, 'Karkain-UI', 17],
  [22, 'Karkain-Mobile', 17],
  [23, 'Karkain-Concurrency', 18],
  [24, 'Karkain-Actor', 17],
  [25, 'Karkain-Workflow', 17],
  [26, 'Karkain-Jobs', 18],
  [27, 'Karkain-Event', 18],
  [28, 'Karkain-Distributed', 19],
  [29, 'Karkain-DataFramework', 16],
  [30, 'Karkain-AI', 17],
  [31, 'Karkain-Scientific', 18],
  [32, 'Karkain-Quantum', 16],
  [33, 'Karkain-Cloud', 18],
  [34, 'Karkain-Observability', 16],
];

export const FRAMEWORKS: FrameworkEntry[] = raw.map(([number, name, tests]) => ({
  number,
  name,
  category: 'Framework',
  status: 'in-development',
  registerStatus: 'UNVERIFIED (register unavailable)',
  testsRecorded: tests,
  repositoryUrl: `${ORG}/${name}`,
  karkainCompatibility: 'Repository existence verified; Karkain v1.2.0 baseline not audited here',
  note: `Repository exists (GitHub org listing). Recorded test count ${tests} is unverified because the cited register is unavailable.`,
}));

export const FRAMEWORK_COUNT = FRAMEWORKS.length;

/** The only currently verifiable source is the organisation's repository list. */
export const FRAMEWORK_SOURCE = 'https://github.com/orgs/ajit-ai/repositories';

/** Names of frameworks, alphabetical, for filtering. */
export const FRAMEWORK_CATEGORIES = ['Framework'];

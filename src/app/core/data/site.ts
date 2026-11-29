/** Site-wide configuration. Canonical site URL is the approved GitHub Pages project URL. */
export const SITE = {
  name: 'Karkain',
  tagline: 'One Language. Limitless Engineering.',
  description:
    'Karkain is a general-purpose programming language with its own compiler, standard library, independent libraries, frameworks, SDKs, applications and developer tools.',
  /** Approved canonical site URL; the runtime base path is configured in angular.json. */
  url: 'https://ajit-ai.github.io/Karkain-Official-Website/',
  githubOrg: 'https://github.com/ajit-ai',
  githubOrgName: 'ajit-ai',
  compilerRepo: 'https://github.com/ajit-ai/Karkain',
  websiteRepo: 'https://github.com/ajit-ai/Karkain-Official-Website',
  applicationsRepo: 'https://github.com/ajit-ai/Karkain-Applications',
  language: 'en',
};

export interface NavItem {
  label: string;
  route?: string;
  /** external URL instead of route */
  external?: string;
}

/** Primary navigation (10 sections, ordered). */
export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', route: '/' },
  { label: 'Language', route: '/language' },
  { label: 'Learn', route: '/learn' },
  { label: 'Compiler', route: '/compiler' },
  { label: 'Documentation', route: '/docs' },
  { label: 'Standard Library', route: '/stdlib' },
  { label: 'Ecosystem', route: '/ecosystem' },
  { label: 'Developer Tools', route: '/tools' },
  { label: 'Community', route: '/community' },
  { label: 'Downloads & Releases', route: '/releases' },
];

export const FOOTER_COLUMNS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Language',
    items: [
      { label: 'Language overview', route: '/language' },
      { label: 'Syntax and grammar', route: '/language/syntax' },
      { label: 'Type system', route: '/language/types' },
      { label: 'Language specification', route: '/language/specification' },
      { label: 'Capability status', route: '/language/status' },
    ],
  },
  {
    title: 'Learn',
    items: [
      { label: 'Getting started', route: '/learn/getting-started' },
      { label: 'Installation', route: '/learn/installation' },
      { label: 'Hello World', route: '/learn/hello-world' },
      { label: 'Examples', route: '/learn/examples' },
      { label: 'Troubleshooting', route: '/learn/troubleshooting' },
    ],
  },
  {
    title: 'Compiler',
    items: [
      { label: 'Compiler overview', route: '/compiler' },
      { label: 'Architecture', route: '/compiler/architecture' },
      { label: 'KIR', route: '/compiler/kir' },
      { label: 'Targets', route: '/compiler/targets' },
      { label: 'CLI reference', route: '/compiler/cli' },
    ],
  },
  {
    title: 'Ecosystem',
    items: [
      { label: 'Standard library', route: '/stdlib' },
      { label: 'Libraries', route: '/ecosystem/libraries' },
      { label: '34 frameworks', route: '/ecosystem/frameworks' },
      { label: 'Six SDKs', route: '/ecosystem/sdks' },
      { label: 'Applications', route: '/ecosystem/applications' },
      { label: 'Developer tools', route: '/tools' },
    ],
  },
  {
    title: 'Project',
    items: [
      { label: 'Downloads & releases', route: '/releases' },
      { label: 'Community', route: '/community' },
      { label: 'Contributing', route: '/community/contributing' },
      { label: 'Security', route: '/community/security' },
      { label: 'GitHub', external: SITE.githubOrg },
    ],
  },
];

export const REPO_LINKS = {
  compiler: SITE.compilerRepo,
  website: SITE.websiteRepo,
  applications: SITE.applicationsRepo,
  org: SITE.githubOrg,
  contributing: `${SITE.compilerRepo}/blob/develop/CONTRIBUTING.md`,
  codeOfConduct: `${SITE.compilerRepo}/blob/develop/CODE_OF_CONDUCT.md`,
  security: `${SITE.compilerRepo}/security/policy`,
  securityFile: `${SITE.compilerRepo}/blob/develop/SECURITY.md`,
  issues: `${SITE.compilerRepo}/issues`,
  pulls: `${SITE.compilerRepo}/pulls`,
  releases: `${SITE.compilerRepo}/releases`,
  license: `${SITE.compilerRepo}/blob/develop/LICENSE`,
  spec: `${SITE.compilerRepo}/blob/develop/SPEC.md`,
  docs: `${SITE.compilerRepo}/tree/develop/docs/source`,
};

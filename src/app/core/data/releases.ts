/** Release information. ONLY verified release evidence is listed. */

export interface ReleaseAsset {
  name: string;
  platform?: string;
  arch?: string;
  kind?: string;
  url?: string;
}

export interface Release {
  version: string;
  name: string;
  status: 'released' | 'development' | 'planned';
  /** ISO date when published, if known. */
  publishedAt?: string;
  notes?: string;
  /** Release page URL on GitHub (verified). */
  releaseUrl?: string;
  /** Verified asset names (no fabricated links). */
  assets?: ReleaseAsset[];
  /** Checksums asset name when verified. */
  checksums?: string;
  /** Honesty note about build provenance. */
  provenance?: string;
}

const KARKAIN_RELEASES = 'https://github.com/ajit-ai/Karkain/releases';

/**
 * Version policy for this programme.
 * The single source of truth for statuses is the Karkain repository.
 * Audited 2026-11-29: v1.2.0 is the current stable release; v1.2.38 is a
 * development state reported on 2026-11-28; v1.3.0 is prepared, not open.
 * Repository version documents disagree about later series, so no absolute
 * claim about their absence is made here.
 */
export const VERSION_POLICY = {
  historicalRelease: 'v1.1.0',
  historicalReleaseLabel: 'Karkain v1.1.0 (historical stable)',
  confirmedRelease: 'v1.2.0',
  confirmedReleaseLabel: 'Karkain v1.2.0 (current stable, released 2026-11-14)',
  developmentState: 'v1.2.38',
  developmentLabel: 'v1.2.x development state reported 2026-11-28; not a release',
  preparedTarget: 'v1.3.0',
  finalTarget: 'v1.3.0',
  finalTargetLabel: 'Prepared, not open; no v1.3.0 release exists',
  futureSeriesNote:
    'The repository version documents disagree: current owner numbering keeps active work on v1.2.x, while roadmap and version-plan rows still describe v1.3.0-v2.0.0. No v1.4+ series is claimed as open or released.',
  librariesNote:
    'Libraries, frameworks and SDKs are prepared in parallel; final migration and compatibility qualification follow a stable v1.3.0 baseline if and when it is opened.',
  neverClaimV13Released: 'v1.3.0 is prepared, not open; its features are not released.',
  provenanceNote:
    'The v1.2.0 archives were built locally on a Windows host from the tagged commit and were not CI-green.',
};

/**
 * Verified GitHub Releases observed for ajit-ai/Karkain.
 * Asset names are taken from the published releases; no assets are invented.
 */
export const RELEASES: Release[] = [
  {
    version: 'v1.2.0',
    name: 'Karkain v1.2.0 - Native Independence (current stable)',
    status: 'released',
    publishedAt: '2026-11-14T04:24:45Z',
    releaseUrl: `${KARKAIN_RELEASES}/tag/v1.2.0`,
    checksums: 'checksums.txt',
    notes: 'Current stable release. The v1.2.x continuation develops this released line; it is not itself a release.',
    provenance:
      'Published locally from the tagged commit (peeled commit 77d7069) on a Windows host using Go 1.21.13 with CGO_ENABLED=0. The tag-triggered CI release matrix did not complete because of an account billing/payment restriction. This is a locally built and published release, NOT a CI-green release. Verify every archive against checksums.txt.',
    assets: [
      { name: 'karkain-v1.2.0-windows-amd64.zip', platform: 'Windows', arch: 'amd64', kind: 'zip' },
      { name: 'karkain-v1.2.0-windows-arm64.zip', platform: 'Windows', arch: 'arm64', kind: 'zip' },
      { name: 'karkain-v1.2.0-linux-amd64.tar.gz', platform: 'Linux', arch: 'amd64', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-linux-arm64.tar.gz', platform: 'Linux', arch: 'arm64', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-linux-arm.tar.gz', platform: 'Linux', arch: 'arm', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-linux-386.tar.gz', platform: 'Linux', arch: '386', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-linux-ppc64le.tar.gz', platform: 'Linux', arch: 'ppc64le', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-linux-s390x.tar.gz', platform: 'Linux', arch: 's390x', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-darwin-amd64.tar.gz', platform: 'macOS', arch: 'amd64', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-darwin-arm64.tar.gz', platform: 'macOS', arch: 'arm64', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-freebsd-amd64.tar.gz', platform: 'FreeBSD', arch: 'amd64', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-netbsd-amd64.tar.gz', platform: 'NetBSD', arch: 'amd64', kind: 'tar.gz' },
      { name: 'karkain-v1.2.0-openbsd-amd64.tar.gz', platform: 'OpenBSD', arch: 'amd64', kind: 'tar.gz' },
      { name: 'checksums.txt', kind: 'SHA-256 checksums' },
    ],
  },
  {
    version: 'v1.1.0',
    name: 'Karkain v1.1.0 (historical stable)',
    status: 'released',
    publishedAt: '2026-09-25T23:58:58Z',
    releaseUrl: `${KARKAIN_RELEASES}/tag/v1.1.0`,
    checksums: 'checksums.txt',
    notes: 'Historical stable release, superseded by v1.2.0.',
    assets: [
      { name: 'karkain-v1.1.0-windows-amd64.zip', platform: 'Windows', arch: 'amd64', kind: 'zip' },
      { name: 'karkain-v1.1.0-windows-arm64.zip', platform: 'Windows', arch: 'arm64', kind: 'zip' },
      { name: 'karkain-v1.1.0-linux-amd64.tar.gz', platform: 'Linux', arch: 'amd64', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-linux-arm64.tar.gz', platform: 'Linux', arch: 'arm64', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-linux-arm.tar.gz', platform: 'Linux', arch: 'arm', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-linux-386.tar.gz', platform: 'Linux', arch: '386', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-linux-ppc64le.tar.gz', platform: 'Linux', arch: 'ppc64le', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-linux-s390x.tar.gz', platform: 'Linux', arch: 's390x', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-darwin-amd64.tar.gz', platform: 'macOS', arch: 'amd64', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-darwin-arm64.tar.gz', platform: 'macOS', arch: 'arm64', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-freebsd-amd64.tar.gz', platform: 'FreeBSD', arch: 'amd64', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-netbsd-amd64.tar.gz', platform: 'NetBSD', arch: 'amd64', kind: 'tar.gz' },
      { name: 'karkain-v1.1.0-openbsd-amd64.tar.gz', platform: 'OpenBSD', arch: 'amd64', kind: 'tar.gz' },
      { name: 'checksums.txt', kind: 'SHA-256 checksums' },
    ],
  },
];

export const RELEASE_HISTORY_NOTE =
  'Only releases with verified evidence are listed. Earlier tags (v0.x, v1.0.0) exist in the compiler repository; see the full GitHub Releases page. Assets are linked only where verified; no download links are fabricated. v1.2.38 is a development state reported on 2026-11-28, not a release. v1.3.0 is prepared, not open.';

/** Supported platforms summary derived from the verified v1.1.0 and v1.2.0 archive names. */
export const SUPPORTED_PLATFORMS = [
  { os: 'Windows', archs: ['amd64', 'arm64'] },
  { os: 'Linux', archs: ['amd64', 'arm64', 'arm', '386', 'ppc64le', 's390x'] },
  { os: 'macOS', archs: ['amd64', 'arm64'] },
  { os: 'FreeBSD', archs: ['amd64'] },
  { os: 'NetBSD', archs: ['amd64'] },
  { os: 'OpenBSD', archs: ['amd64'] },
];

export const BUILD_FROM_SOURCE = `git clone https://github.com/ajit-ai/Karkain.git
cd Karkain
go build -o karkain ./cmd/karkain        # Windows: go build -o karkain.exe ./cmd/karkain
./karkain --version`;

export const RELEASES_URL = KARKAIN_RELEASES;

/** Maintainable static content model for the Karkain website. */

/** Evidence-based capability status model (see /language/status). */
export type CapabilityStatus =
  | 'implemented-verified'
  | 'implemented-partial'
  | 'experimental'
  | 'in-development'
  | 'planned'
  | 'not-yet-implemented';

export interface StatusMeta {
  id: CapabilityStatus;
  label: string;
  short: string;
  cssClass: string;
  description: string;
}

export const STATUS_META: Record<CapabilityStatus, StatusMeta> = {
  'implemented-verified': {
    id: 'implemented-verified',
    label: 'Implemented and verified',
    short: 'Verified',
    cssClass: 'badge-verified',
    description: 'Real and exercised by an automated gate test through the real compiler pipeline.',
  },
  'implemented-partial': {
    id: 'implemented-partial',
    label: 'Implemented, partially verified',
    short: 'Partial',
    cssClass: 'badge-partial',
    description: 'Real capability exists; parts are unverified, engine-specific, or have documented gaps.',
  },
  experimental: {
    id: 'experimental',
    label: 'Experimental',
    short: 'Experimental',
    cssClass: 'badge-experimental',
    description: 'Real and testable, but the surface may change; stated reason attached.',
  },
  'in-development': {
    id: 'in-development',
    label: 'In development',
    short: 'In development',
    cssClass: 'badge-development',
    description: 'Work is underway; not yet a released, verified capability.',
  },
  planned: {
    id: 'planned',
    label: 'Planned',
    short: 'Planned',
    cssClass: 'badge-planned',
    description: 'Designed intent; no code exists yet. Not presented as available.',
  },
  'not-yet-implemented': {
    id: 'not-yet-implemented',
    label: 'Not yet implemented',
    short: 'Not yet',
    cssClass: 'badge-not-implemented',
    description: 'An identified need with no implementation; nothing is presented as available.',
  },
};

export function statusMeta(s: CapabilityStatus): StatusMeta {
  return STATUS_META[s];
}

/** A documented language/technical capability with evidence. */
export interface Capability {
  id: string;
  name: string;
  category: string;
  status: CapabilityStatus;
  /** Short evidence note (engine, phase, gate, or documented gap). */
  evidence?: string;
  /** Link to source documentation in the Karkain repository. */
  source?: string;
}

/** Content block types for a documentation page. */
export type DocBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string; id?: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'code'; language?: string; code: string; title?: string; output?: string }
  | { type: 'note'; title?: string; text: string; kind?: 'note' | 'warning' | 'experimental' | 'planned' }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'status'; status: CapabilityStatus; text?: string };

export interface DocPage {
  slug: string;
  title: string;
  description: string;
  /** Site section this page belongs to (for breadcrumbs/search). */
  section: string;
  /** full route override */
  route?: string;
  status?: CapabilityStatus;
  statusNote?: string;
  /** Source-of-truth links in the Karkain repositories. */
  sources?: { label: string; url: string }[];
  blocks: DocBlock[];
  /** Related page routes. */
  related?: { title: string; route: string }[];
}

/** Ecosystem catalogue entry. Missing metadata is left undefined, never invented. */
export interface CatalogueEntry {
  name: string;
  description?: string;
  category?: string;
  purpose?: string;
  repositoryUrl?: string;
  version?: string;
  status: CapabilityStatus;
  /** Karkain compatibility statement when verified. */
  karkainCompatibility?: string;
  documentationUrl?: string;
  license?: string;
  /** Extra note (e.g. scaffold, verified test counts). */
  note?: string;
}

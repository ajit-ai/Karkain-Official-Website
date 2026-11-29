import { Injectable } from '@angular/core';
import { Capability, DocPage } from '../models/content.models';
import { CAPABILITIES } from '../data/capabilities';
import { STDLIB_MODULES } from '../data/stdlib';
import { FRAMEWORKS } from '../data/frameworks';
import { SDKS } from '../data/sdks';
import { APPLICATIONS } from '../data/applications';
import { DEV_TOOLS } from '../data/devtools';
import { PRIMARY_NAV } from '../data/site';
import { ALL_DOCS_PAGES as DOC_PAGES } from '../data/docs-content';

export interface SearchResult {
  title: string;
  subtitle?: string;
  route: string;
  kind: string;
  /** lowercase haystack */
  haystack: string;
}

/** Client-side static search over version-controlled content. No backend. */
@Injectable({ providedIn: 'root' })
export class SearchService {
  private index: SearchResult[] | null = null;

  buildIndex(): SearchResult[] {
    if (this.index) return this.index;
    const out: SearchResult[] = [];

    for (const n of PRIMARY_NAV) {
      if (!n.external && n.route) out.push({ title: n.label, route: n.route, kind: 'Section', haystack: n.label.toLowerCase() });
    }

    for (const p of DOC_PAGES) out.push(this.fromDoc(p));

    for (const c of CAPABILITIES as Capability[]) {
      out.push({ title: c.name, subtitle: c.category, route: '/language/status', kind: 'Capability', haystack: `${c.name} ${c.category} ${c.evidence ?? ''}`.toLowerCase() });
    }

    for (const m of STDLIB_MODULES) {
      out.push({ title: m.module, subtitle: m.purpose, route: `/stdlib/${m.docPage ?? ''}`.replace(/\/$/, '') || '/stdlib', kind: 'Standard library', haystack: `${m.module} ${m.purpose} ${m.category}`.toLowerCase() });
    }

    for (const f of FRAMEWORKS) {
      out.push({ title: f.name, route: '/ecosystem/frameworks', kind: 'Framework', haystack: `${f.name} framework`.toLowerCase() });
    }

    for (const s of SDKS) {
      out.push({ title: s.name, subtitle: s.family, route: '/ecosystem/sdks', kind: 'SDK', haystack: `${s.name} ${s.family} sdk`.toLowerCase() });
    }

    for (const a of APPLICATIONS) {
      out.push({ title: a.name, subtitle: a.purpose, route: '/ecosystem/applications', kind: 'Application', haystack: `${a.name} ${a.purpose ?? ''}`.toLowerCase() });
    }

    for (const t of DEV_TOOLS) {
      out.push({ title: t.name, subtitle: t.category, route: '/tools', kind: 'Developer tool', haystack: `${t.name} ${t.category} ${t.purpose ?? ''}`.toLowerCase() });
    }

    this.index = out;
    return out;
  }

  private fromDoc(p: DocPage): SearchResult {
    const bodyText = p.blocks.map(b => {
      if (b.type === 'p' || b.type === 'note') return b.text;
      if (b.type === 'h2' || b.type === 'h3') return b.text;
      if (b.type === 'list') return b.items.join(' ');
      if (b.type === 'code') return b.title ?? '';
      return '';
    }).join(' ');
    return {
      title: p.title,
      subtitle: p.section,
      route: p.route ?? `/${p.section.toLowerCase().replace(/\s+/g, '-')}/${p.slug}`,
      kind: 'Documentation',
      haystack: `${p.title} ${p.description} ${p.section} ${bodyText}`.toLowerCase(),
    };
  }

  search(query: string, limit = 40): SearchResult[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    return this.buildIndex()
      .map(r => ({ r, score: score(r, terms) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(x => x.r);
  }
}

function score(r: SearchResult, terms: string[]): number {
  let s = 0;
  const title = r.title.toLowerCase();
  for (const t of terms) {
    if (title === t) s += 10;
    else if (title.startsWith(t)) s += 6;
    else if (title.includes(t)) s += 4;
    if (r.haystack.includes(t)) s += 1;
  }
  return s;
}

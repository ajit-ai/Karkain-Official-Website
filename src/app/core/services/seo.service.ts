import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SITE } from '../data/site';

export interface SeoInput {
  title: string;
  description: string;
  /** route path beginning with / */
  path?: string;
  type?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  set(input: SeoInput): void {
    const fullTitle = input.title.includes('Karkain') ? input.title : `${input.title} . Karkain`;
    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: input.description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: input.description });
    this.meta.updateTag({ property: 'og:type', content: input.type ?? 'website' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: input.description });

    // SITE.url is the approved canonical site URL; input.path is appended to it.
    const origin = SITE.url?.replace(/\/$/, '') ?? '';
    const canonical = origin + (input.path ?? '');
    if (origin && canonical) {
      this.setLink('canonical', canonical);
      this.meta.updateTag({ property: 'og:url', content: canonical });
    } else {
      this.removeLink('canonical');
    }
  }

  private setLink(rel: string, href: string): void {
    let el = this.doc.head.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = this.doc.createElement('link');
      el.setAttribute('rel', rel);
      this.doc.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }

  private removeLink(rel: string): void {
    this.doc.head.querySelector(`link[rel="${rel}"]`)?.remove();
  }
}

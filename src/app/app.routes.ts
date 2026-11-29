import { Routes } from '@angular/router';
import { LANGUAGE_PAGES } from './core/data/language-pages';
import { LEARN_PAGES } from './core/data/learn-pages';
import { COMPILER_PAGES } from './core/data/compiler-pages';
import { DOC_PAGES } from './core/data/docs-content';

const langLinks = LANGUAGE_PAGES.map(p => ({ title: p.title, route: p.route!, description: p.description }));
const learnLinks = LEARN_PAGES.map(p => ({ title: p.title, route: p.route!, description: p.description }));
const compilerLinks = COMPILER_PAGES.map(p => ({ title: p.title, route: (p.route ?? `/compiler/${p.slug}`), description: p.description }));
const docsLinks = DOC_PAGES.map(p => ({ title: p.title, route: p.route!, description: p.description }));
const languageLogos = [
  { name: 'Karkain', src: 'languages/karkain.svg' },
  { name: 'Rust', src: 'languages/rust.svg' },
  { name: 'Go', src: 'languages/go.svg' },
  { name: 'Zig', src: 'languages/zig.svg' },
  { name: 'Swift', src: 'languages/swift.svg' },
  { name: 'V', src: 'languages/v.svg' },
];

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home), title: 'Karkain - One Language. Limitless Engineering.' },

  // ---- Language ----
  {
    path: 'language',
    children: [
      { path: 'comparison', loadComponent: () => import('./pages/language/comparison-page').then(m => m.ComparisonPage) },
      { path: '', loadComponent: () => import('./pages/section-index').then(m => m.SectionIndex),
        data: { title: 'Language', lede: 'Karkain language reference.', links: langLinks, seoPath: '/language', logos: languageLogos } },
      { path: ':slug', loadComponent: () => import('./pages/doc-page-host').then(m => m.DocPageHost),
        data: { pages: LANGUAGE_PAGES, section: 'Language', sectionRoute: '/language' } },
    ],
  },

  // ---- Learn ----
  {
    path: 'learn',
    children: [
      { path: '', loadComponent: () => import('./pages/section-index').then(m => m.SectionIndex),
        data: { title: 'Learn', lede: 'Tutorials, examples, migration guides.', links: learnLinks, seoPath: '/learn', logos: [] } },
      { path: 'gallery', loadComponent: () => import('./pages/learn/gallery-page').then(m => m.GalleryPage) },
      { path: ':slug', loadComponent: () => import('./pages/doc-page-host').then(m => m.DocPageHost),
        data: { pages: LEARN_PAGES, section: 'Learn', sectionRoute: '/learn' } },
    ],
  },

  // ---- Compiler ----
  {
    path: 'compiler',
    children: [
      { path: '', loadComponent: () => import('./pages/doc-page-host').then(m => m.DocPageHost),
        data: { pages: COMPILER_PAGES, section: 'Compiler', sectionRoute: '/compiler', slug: 'overview' } },
      { path: ':slug', loadComponent: () => import('./pages/doc-page-host').then(m => m.DocPageHost),
        data: { pages: COMPILER_PAGES, section: 'Compiler', sectionRoute: '/compiler' } },
    ],
  },

  // ---- Documentation ----
  {
    path: 'docs',
    loadComponent: () => import('./pages/docs-section').then(m => m.DocsSection),
    children: [
      { path: '', loadComponent: () => import('./pages/doc-page-host').then(m => m.DocPageHost),
        data: { pages: DOC_PAGES, section: 'Documentation', sectionRoute: '/docs', slug: 'overview' } },
      { path: ':slug', loadComponent: () => import('./pages/doc-page-host').then(m => m.DocPageHost),
        data: { pages: DOC_PAGES, section: 'Documentation', sectionRoute: '/docs' } },
    ],
  },

  // ---- Standard Library ----
  { path: 'stdlib', loadComponent: () => import('./pages/stdlib/stdlib-page').then(m => m.StdlibPage) },
  { path: 'stdlib/:module', loadComponent: () => import('./pages/stdlib/stdlib-page').then(m => m.StdlibPage) },

  // ---- Ecosystem ----
  {
    path: 'ecosystem',
    children: [
      { path: '', loadComponent: () => import('./pages/ecosystem/ecosystem-page').then(m => m.EcosystemPage), data: { view: 'home' } },
      { path: 'libraries', loadComponent: () => import('./pages/ecosystem/ecosystem-page').then(m => m.EcosystemPage), data: { view: 'libraries' } },
      { path: 'frameworks', loadComponent: () => import('./pages/ecosystem/ecosystem-page').then(m => m.EcosystemPage), data: { view: 'frameworks' } },
      { path: 'sdks', loadComponent: () => import('./pages/ecosystem/ecosystem-page').then(m => m.EcosystemPage), data: { view: 'sdks' } },
      { path: 'applications', loadComponent: () => import('./pages/ecosystem/ecosystem-page').then(m => m.EcosystemPage), data: { view: 'applications' } },
      { path: 'registry', loadComponent: () => import('./pages/ecosystem/ecosystem-page').then(m => m.EcosystemPage), data: { view: 'registry' } },
    ],
  },

  // ---- Developer Tools ----
  {
    path: 'tools',
    children: [
      { path: '', loadComponent: () => import('./pages/tools/tools-page').then(m => m.ToolsPage) },
      { path: 'playground', loadComponent: () => import('./pages/tools/playground-page').then(m => m.PlaygroundPage) },
      { path: 'registry', loadComponent: () => import('./pages/tools/registry-page').then(m => m.RegistryPage) },
    ],
  },

  // ---- Community ----
  {
    path: 'community',
    children: [
      { path: '', loadComponent: () => import('./pages/community/community-page').then(m => m.CommunityPage), data: { view: 'home' } },
      { path: 'contributing', loadComponent: () => import('./pages/community/community-page').then(m => m.CommunityPage), data: { view: 'contributing' } },
      { path: 'guidelines', loadComponent: () => import('./pages/community/community-page').then(m => m.CommunityPage), data: { view: 'guidelines' } },
      { path: 'security', loadComponent: () => import('./pages/community/community-page').then(m => m.CommunityPage), data: { view: 'security' } },
    ],
  },

  // ---- Downloads & Releases ----
  { path: 'releases', loadComponent: () => import('./pages/releases/releases-page').then(m => m.ReleasesPage) },

  // ---- 404 ----
  { path: 'not-found', loadComponent: () => import('./pages/not-found-page').then(m => m.NotFoundPage) },
  { path: '**', loadComponent: () => import('./pages/not-found-page').then(m => m.NotFoundPage) },
];





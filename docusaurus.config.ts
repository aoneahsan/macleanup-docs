import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import noGlobalHighlighter from './plugins/no-global-highlighter';
import words, { LOCALE, productLinks, speakerFor } from './plugins/words';
import { LANGUAGES, languageOf } from './src/words/languages';
import reactApart from './plugins/react-apart';
import { createSitemapItems } from './plugins/site-pages';
import faqSchema from './plugins/faq-schema';
import { seoRedirects } from './plugins/seo-redirects.mts';
import { BLOG_DESCRIPTION, BLOG_PATH, BLOG_TITLE } from './src/data/blog';
import { OTHER_PLATFORMS } from './src/data/platforms';
import { siteGraph } from './src/data/structured-data';

// ---------------------------------------------------------------------------
// macleanup — Documentation site config
// Author: Ahsan Mahmood (https://aoneahsan.com)
// Source package: https://github.com/aoneahsan/macleanup (npm: macleanup)
//
// Deployment: GitHub Pages ONLY, built here and pushed to `gh-pages` by hand (no GitHub Actions).
// This repo is PUBLIC and holds no secrets — every analytics provider below is
// gated on its own env var, so an absent key skips it and the build still runs.
// ---------------------------------------------------------------------------

/** This configuration is read once per language; `say` gives its English sentences in that language. */
const say = speakerFor('config');
const LANGUAGE = languageOf(LOCALE);
/** The website's page in this language. */
const product = (page: string): string => `https://macleanup.aoneahsan.com${LOCALE === 'en' ? page : `/${LOCALE}${page === '/' ? '' : page}`}`;
/** A place macleanup is released, by its name in this language; the website opens in this language too. */
const released = (platform: (typeof OTHER_PLATFORMS)[number]) => ({ label: say(platform.name), href: platform.id === 'web' ? product('/') : platform.href });

const SITE_URL = 'https://macleanup-docs.aoneahsan.com';

/**
 * Whether blog/ holds a post yet. Until it does, the blog stays off: an empty blog page would sit in sitemap.xml with
 * nothing on it, and a Blog link would point at it. The first post added to blog/ turns on the blog, its RSS and Atom
 * feeds, its search index, its dated sitemap entries, its Blog group on /sitemap and Posts on /feed, and the Blog links.
 */
const BLOG_DIR = fileURLToPath(new URL('./blog', import.meta.url));
const HAS_POSTS = existsSync(BLOG_DIR) && readdirSync(BLOG_DIR).some((name) => name.endsWith('.md') || name.endsWith('.mdx'));
const PKG_VERSION = '5.3.3';
// Update flow, layer 2: this docs build's own version and where its release record is read.
// The URL and publishable key are public by design (the desktop app ships them too).
const DOCS_VERSION: string = require('./package.json').version;
const RELEASE = {
  platform: 'docs',
  channel: process.env.MACLEANUP_RELEASE_CHANNEL === 'test' ? 'test' : 'production',
  version: DOCS_VERSION,
  api: 'https://epcuzfzldixtftnbudba.supabase.co',
  key: 'sb_publishable_WGrkaVhhrzJE8_8XcF_svQ_KCm3XNLM',
};

// Build values come from a git-ignored `.env`; without one nothing is counted.
try {
  process.loadEnvFile('.env');
} catch {
  // no .env
}

// Optional analytics. Absent ⇒ provider skipped entirely (no tag, no init).
const GA_MEASUREMENT_ID = process.env.GA_MEASUREMENT_ID || '';
const CLARITY_PROJECT_ID = process.env.CLARITY_PROJECT_ID || '';

// Build-time visibility without ever printing a value.
// eslint-disable-next-line no-console
console.log(
  `[macleanup-docs] GA_MEASUREMENT_ID: ${GA_MEASUREMENT_ID ? 'SET' : 'NOT SET'} · ` +
    `CLARITY_PROJECT_ID: ${CLARITY_PROJECT_ID ? 'SET' : 'NOT SET'}`,
);

/** A markdown node as rehype hands it over: only the fields this step reads or sets. */
interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

/**
 * Wide tables scroll sideways on a phone; a scroll region must take keyboard focus
 * (axe `scrollable-region-focusable`), so every table gets tabIndex 0.
 */
function focusableTables() {
  const walk = (node: HastNode): void => {
    if (node.type === 'element' && node.tagName === 'table') {
      node.properties = { ...node.properties, tabIndex: 0 };
    }
    node.children?.forEach(walk);
  };
  return (tree: HastNode): void => walk(tree);
}

type PrismTheme = typeof prismThemes.github;

/** `#rgb`, `#rrggbb` or `rgb(r, g, b)` as three 0–255 channels; null for anything else. */
function channels(color: string): [number, number, number] | null {
  const rgb = /^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/i.exec(color);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  let hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color)?.[1];
  if (!hex) return null;
  if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

/** WCAG contrast ratio between two colours given as channels. */
function contrast(a: [number, number, number], b: [number, number, number]): number {
  const lum = (c: [number, number, number]) => {
    const [r, g, bl] = c.map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/**
 * The stock code themes keep some token colours under 4.5:1 on their own background
 * (GitHub numbers 2.6:1, Dracula comments 3.0:1). Mix each such colour toward the
 * theme's plain text colour, in small steps, until it reads at 4.6:1; hues stay close.
 */
function readable(theme: PrismTheme): PrismTheme {
  const bg = channels(theme.plain.backgroundColor ?? '');
  const text = channels(theme.plain.color ?? '');
  if (!bg || !text) return theme;
  const fix = (color: string): string => {
    const start = channels(color);
    if (!start || contrast(start, bg) >= 4.6) return color;
    for (let t = 0.05; t <= 1; t += 0.05) {
      const mixed = start.map((v, i) => Math.round(v + (text[i] - v) * t)) as [number, number, number];
      if (contrast(mixed, bg) >= 4.6) return `rgb(${mixed.join(', ')})`;
    }
    return theme.plain.color ?? color;
  };
  return {
    ...theme,
    styles: theme.styles.map((s) => (s.style.color ? { ...s, style: { ...s.style, color: fix(s.style.color) } } : s)),
  };
}

const config: Config = {
  customFields: { pageCount: { id: GA_MEASUREMENT_ID }, release: RELEASE },
  title: 'macleanup',
  tagline: say('A safe-by-default macOS cleanup CLI with 28 targeted sections, confirmation by default, and a dry run that deletes no files.'),
  favicon: 'img/favicon.svg',

  // Production URL — GitHub Pages on the custom domain macleanup-docs.aoneahsan.com.
  // Repository Pages settings own the domain for Actions deployments;
  // static/CNAME remains a matching build artifact.
  url: SITE_URL,
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'macleanup-docs',

  // The build IS the link checker.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  future: { v4: true },

  // One key for all ten languages, or a reader's dark mode is lost when they change language. '53b' is the key the
  // English site already used, so nobody's saved choice is dropped.
  storage: { namespace: '53b' },

  i18n: {
    defaultLocale: 'en',
    locales: LANGUAGES.map(({ code }) => code),
    // Each language is built by itself, and Docusaurus then leaves the prefix out unless the path is given here.
    localeConfigs: Object.fromEntries(LANGUAGES.map(({ code, name, dir }) => [code, { label: name, direction: dir, htmlLang: code, calendar: 'gregory', baseUrl: code === 'en' ? '/' : `/${code}/` }])),
  },

  // Every page is `<route>/index.html`: GitHub Pages then 301s `/x` to `/x/`. With `false` it served `x.html` and
  // 404ed every slashed link (`/docs/` and the rest, macleanup-docs#1, SA-P26).
  trailingSlash: true,

  markdown: {
    mermaid: true,
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // SEO + AI-citability head tags. The JSON-LD payloads let Google Rich
  // Results, Perplexity, ChatGPT and Claude extract structured entity data
  // when citing this documentation.
  // NOTE: no `rel=canonical` here. Docusaurus already emits a correct
  // SELF-REFERENTIAL canonical on every page. A hardcoded root canonical in
  // headTags would mark every route a duplicate of "/" and is a known cause of
  // "Alternate page with proper canonical tag" in Search Console.
  headTags: [
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: say('macleanup Docs') },
    },
    {
      tagName: 'meta',
      attributes: { name: 'apple-mobile-web-app-title', content: 'macleanup' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', content: '#005F45' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify(siteGraph(SITE_URL, PKG_VERSION, LOCALE, say('The manual for macleanup, a macOS cleanup tool with 28 numbered sections, per-section confirmation and a dry run that previews deletion without deleting files.'))),
    },
    // Microsoft Clarity — emitted ONLY when the project id is configured.
    // The tag comes with the reader's first touch, key or scroll, never with the page (owner, 2026-12-21).
    ...(CLARITY_PROJECT_ID
      ? [
          {
            tagName: 'script',
            attributes: { type: 'text/javascript' },
            innerHTML: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};var e=["pointerdown","keydown","wheel","touchstart"];y=function(){e.forEach(function(n){c.removeEventListener(n,y,true)});t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;l.head.appendChild(t)};e.forEach(function(n){c.addEventListener(n,y,{capture:true,passive:true})})})(window, document, "clarity", "script", ${JSON.stringify(
              CLARITY_PROJECT_ID,
            )});`,
          },
        ]
      : []),
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/macleanup-docs/edit/main/',
          editLocalizedFiles: true,
          remarkPlugins: [productLinks],
          showLastUpdateTime: true,
          breadcrumbs: true,
          rehypePlugins: [focusableTables],
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            'PACKAGES.md',
            'story/**',
            // docs/search-consoles/ is the fleet's fixed-path record of search-console work, never a page.
            'search-consoles/**',
          ],
        },
        blog: HAS_POSTS && {
          path: 'blog',
          routeBasePath: BLOG_PATH.slice(1),
          blogTitle: BLOG_TITLE,
          blogDescription: BLOG_DESCRIPTION,
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 10,
          postsPerPage: 10,
          showReadingTime: false,
          // A post's last update comes from git, like a doc's: shown under the post, and its sitemap lastmod.
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          // Every author and tag is defined once, in blog/authors.yml (and blog/tags.yml when a post uses one).
          onInlineAuthors: 'throw',
          onInlineTags: 'throw',
          // markdown.format is 'detect', so a post written as .md marks its excerpt with <!-- truncate -->.
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: BLOG_TITLE,
            description: BLOG_DESCRIPTION,
            copyright: 'Made by the macleanup team.',
            language: 'en-GB',
          },
        },
        theme: {
          // The letters Latin and Cyrillic faces cannot write are self-hosted, and only that language's pages load them.
          customCss: ['./src/css/custom.css', './src/css/languages.css', ...(LANGUAGE.face ? [`./node_modules/@fontsource-variable/${LANGUAGE.face}/wght.css`] : [])],
        },
        // Google ignores changefreq and priority, so neither is emitted.
        // lastmod is the day each page's words last changed, and /search stays
        // out — see createSitemapItems in plugins/site-pages.ts.
        sitemap: {
          changefreq: null,
          priority: null,
          lastmod: 'date',
          // The blog's tag, author, archive and later list pages only repeat its posts; each post is listed once.
          ignorePatterns: ['/tags/**', '/search', '/blog/tags/**', '/blog/authors/**', '/blog/archive', '/blog/page/**'],
          createSitemapItems,
        },
      } satisfies Preset.Options,
    ],
  ],

  // /sitemap, /feed, /feed.xml and the 404 head fix.
  plugins: [
    words,
    reactApart,
    noGlobalHighlighter,
    './plugins/ecosystem-pages.ts',
    './plugins/site-pages.ts',
    // FAQPage JSON-LD read off the built /faq/ page, so the markup is the page (SA-P30).
    faqSchema,
    // The retired /tags/* pages lead to real pages; plugins/seo-contract.ts re-checks every one after the build.
    ['@docusaurus/plugin-client-redirects', {redirects: seoRedirects(fileURLToPath(new URL('.', import.meta.url)))}],
  ],
  clientModules: ['./src/clientModules/pageCount.ts', './src/clientModules/quietPrefetch.ts', './src/clientModules/wholePageForLinks.ts', './src/clientModules/releaseGate.ts'],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      // The package name, never require.resolve(): Docusaurus ships the site config to the browser, and a resolved
      // path would publish this machine's folders in main.js (the site-pages gate fails the build if it does).
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: HAS_POSTS,
        blogRouteBasePath: BLOG_PATH,
        indexPages: true,
        docsRouteBasePath: '/',
        language: [...LANGUAGE.search],
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 12,
        searchResultContextMaxLength: 60,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      { name: 'yandex-verification', content: 'bfb02722189028cf' },
      {
        name: 'description',
        content: say('Documentation for macleanup — a safe-by-default macOS cleanup CLI with 28 targeted sections, per-section confirmation, and a real --dry-run. Learn exactly what it deletes before you run it.'),
      },
      {
        name: 'keywords',
        content:
          'macleanup, mac cleanup, macos cleanup tool, free up disk space mac, clear cache mac, delete node_modules, xcode derivedData cleanup, homebrew cache clean, mac maintenance cli, dry run cleanup, uninstall mac apps completely, macos disk space',
      },
      { name: 'author', content: 'Ahsan Mahmood' },
      {
        name: 'robots',
        content:
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@aoneahsan' },
      { name: 'twitter:site', content: '@aoneahsan' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: say('macleanup Docs') },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'article:author', content: 'Ahsan Mahmood' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    navbar: {
      title: 'macleanup',
      logo: {
        alt: say('macleanup logo'),
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar',
          position: 'left',
          label: say('Docs'),
        },
        {
          to: '/before-you-run/what-gets-deleted',
          label: say('What it deletes'),
          position: 'left',
        },
        { to: '/reference/cli', label: say('CLI'), position: 'left' },
        { to: '/faq', label: say('FAQ'), position: 'left' },
        ...(HAS_POSTS ? [{ to: BLOG_PATH, label: say('Blog'), position: 'left' as const }] : []),
        {
          type: 'dropdown',
          label: say('Get macleanup'),
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map(released),
            { label: say('All apps'), to: '/apps' },
          ],
        },
        {
          href: 'https://www.npmjs.com/package/macleanup',
          label: 'npm',
          position: 'right',
        },
        {
          href: 'https://github.com/aoneahsan/macleanup',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: say('Get macleanup'),
          items: [
            ...OTHER_PLATFORMS.map(released),
            { label: say('Download page'), href: product('/download') },
            { label: say('Pricing'), href: product('/pricing') },
            { label: say('All apps'), to: '/apps' },
          ],
        },
        {
          title: say('Before you run'),
          items: [
            { label: say('What gets deleted'), to: '/before-you-run/what-gets-deleted' },
            { label: say('Preview with --dry-run'), to: '/before-you-run/dry-run' },
            { label: say('Safety model'), to: '/before-you-run/safety-model' },
          ],
        },
        {
          title: say('Documentation'),
          items: [
            { label: say('Introduction'), to: '/intro' },
            { label: say('Installation'), to: '/getting-started/installation' },
            { label: say('CLI reference'), to: '/reference/cli' },
            { label: say('The 28 sections'), to: '/reference/sections' },
          ],
        },
        {
          title: say('Help'),
          items: [
            { label: say('Recipes'), to: '/recipes' },
            { label: say('Troubleshooting'), to: '/troubleshooting' },
            { label: say('Recovery'), to: '/recovery' },
            { label: say('FAQ'), to: '/faq' },
          ],
        },
        {
          title: say('Project'),
          items: [
            { label: say('Source (GitHub)'), href: 'https://github.com/aoneahsan/macleanup' },
            { label: say('npm package'), href: 'https://www.npmjs.com/package/macleanup' },
            { label: say('Report an issue'), href: 'https://github.com/aoneahsan/macleanup/issues' },
            { label: say('About and contact'), to: '/about-the-author' },
            { label: say('About the developer'), to: '/about-developer' },
            { label: say('The macleanup project page'), href: 'https://aoneahsan.com/projects/com.aoneahsan.macleanup' },
          ],
        },
        {
          title: say('Find everything'),
          items: [
            ...(HAS_POSTS ? [{ label: say('Blog'), to: BLOG_PATH }] : []),
            { label: say('Sitemap'), to: '/sitemap' },
            { label: say('Moving to macleanup'), to: '/compare' },
            { label: say('Release feed'), to: '/feed' },
            { label: say('More apps by Ahsan Mahmood'), to: '/ecosystem' },
            // feed.xml is written after the build, where the link checker
            // cannot see it, so it is linked by its absolute URL.
            { label: say('RSS (feed.xml)'), href: `${SITE_URL}/feed.xml` },
            { label: say('llms.txt'), href: `${SITE_URL}/llms.txt` },
          ],
        },
      ],
      // The about-developer standard: the credit line, and the copyright belongs to the product.
      copyright: `${say('macleanup — developed with love by the <1>Zaions</1> team').replace('<1>', '<a href="https://zaions.com/">').replace('</1>', '</a>')} · © ${new Date().getFullYear()} macleanup · ${say('MIT-licensed, with no warranty.')}`,
    },
    prism: {
      theme: readable(prismThemes.github),
      darkTheme: readable(prismThemes.dracula),
      additionalLanguages: ['bash', 'json', 'ini', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

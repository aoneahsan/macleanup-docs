/**
 * Every English sentence the site's own pages, components, configuration and data hold, by part: the list each
 * `i18n/<code>/site/<part>.json` must match exactly. The Markdown pages are not here; each language has its own copy
 * under `i18n/<code>/docusaurus-plugin-content-docs/`.
 *
 * `node plugins/sentences.mts` prints the list as JSON.
 */
import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import * as about from '../src/data/about-developer.ts';
import * as home from '../src/data/docs-home.ts';
import * as guide from '../src/data/docs-home-guide.ts';
import {APPS_PAGE, OTHER_PLATFORMS, PLATFORMS} from '../src/data/platforms.ts';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file: string): string => readFileSync(path.join(SITE_DIR, file), 'utf8');
const json = <T,>(file: string): T => JSON.parse(read(`src/data/${file}`)) as T;

/** The sentences written straight into `say('…')`, `title="…"` of a home section, `head={[…]}` and link labels. */
function written(...files: string[]): string[] {
  return files.flatMap((file) => {
    const source = read(file);
    const found = [...source.matchAll(/\bsay\(\s*(?:'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)")/g)].map((m) => m[1] ?? m[2] ?? '');
    if (file.includes('DocsHomeGuide')) {
      found.push(...[...source.matchAll(/<Part id="[^"]+" title="([^"]+)"/g)].map((m) => m[1] ?? ''));
      found.push(...[...source.matchAll(/head=\{\[([^\]]+)\]\}/g)].flatMap((m) => [...(m[1] ?? '').matchAll(/'([^']+)'/g)].map((cell) => cell[1] ?? '')));
      found.push(...[...source.matchAll(/\blabel: '([^']+)'/g)].map((m) => m[1] ?? ''));
    }
    if (file.endsWith('pages/index.tsx')) found.push(...[...source.matchAll(/^ {4}(?:title|body): '((?:[^'\\\n]|\\.)*)'/gm)].map((m) => m[1] ?? ''));
    return found.map((sentence) => sentence.replace(/\\(.)/g, '$1'));
  });
}

/** Every string under the named fields of a data structure. */
function fields(value: unknown, names: readonly string[], inside = false): string[] {
  if (typeof value === 'string') return inside ? [value] : [];
  if (Array.isArray(value)) return value.flatMap((item) => fields(item, names, inside));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([name, item]) => fields(item, names, typeof item === 'string' ? names.includes(name) : inside));
  return [];
}

type Roster = {products: {line: string; os: string}[]};
type Rival = {whatItIs: string; prices: {plan: string; note?: string}[]; features: Record<string, {note?: string}>};
type Hub = {features: {label: string}[]; ours: {features: Record<string, {note?: string}>}; competitors: Rival[]};

/** A table cell with a word in it: code, dashes and numbers are the same in every language. */
const cell = (value: string): boolean => !/^(?:`.*`|—|\d+|macleanup\.dmg)$/.test(value);

/** The Markdown pages the site publishes, by path under `docs/`: the ones `docusaurus.config.ts` does not exclude. */
export function publishedPages(): string[] {
  return readdirSync(path.join(SITE_DIR, 'docs'), {recursive: true, encoding: 'utf8'})
    .filter((file) => /\.mdx?$/.test(file) && !/^(?:story|search-consoles|features|tracking)[/\\]|^(?:MANUAL-TASKS|PACKAGES)/.test(file)).sort();
}

/** Topic labels from the front matter of the published pages. */
const topics = (): string[] => publishedPages()
  .flatMap((file) => (/^topics: \[([^\]]*)\]/m.exec(read(`docs/${file}`))?.[1] ?? '').split(',').map((topic) => topic.trim()).filter(Boolean));

/** The sentences of every part, in page order, each once. */
export function sentences(): Record<string, string[]> {
  const roster = json<Roster>('ecosystem.json').products;
  const hub = json<Hub>('competitors.json');
  const parts: Record<string, string[]> = {
    config: [...written('docusaurus.config.ts', 'sidebars.ts'), ...OTHER_PLATFORMS.map(({name}) => name)],
    common: [...written('src/components/Languages/index.tsx', 'src/components/MoreApps/index.tsx'), ...roster.flatMap(({line, os}) => [line, os])],
    home: [
      ...written('src/pages/index.tsx'), ...OTHER_PLATFORMS.map(({name}) => name), home.HOME_DEFINITION, ...home.HOME_INTRO,
      ...fields([home.START_HERE, home.POPULAR_GUIDES, home.HOME_FAQ], ['title', 'line', 'question', 'answer', 'label']),
      ...written('src/components/DocsHomeGuide/index.tsx'), ...guide.SETUP_LEAD, ...guide.SETUP_AFTER, guide.FIRST_TASK_LEAD, guide.PREVIEW_LEAD, ...guide.HELP_LEAD,
      ...[...guide.SETUP_METHODS, ...guide.COMMON_FLAGS, ...guide.ON_DISK].flat().filter(cell),
      ...fields([guide.SETUP_LINKS, guide.FIRST_TASK, guide.PREVIEW_POINTS, guide.CONCEPTS, guide.GLOSSARY, guide.TROUBLE_MAP], ['label', 'title', 'body', 'term', 'meaning', 'symptom']),
    ],
    about: [...written('src/pages/about-developer.tsx'), ...about.JOURNEY.flatMap(({tag, text}) => (/^\d/.test(tag) ? [text] : [tag, text])), ...fields([about.BUILT, about.MORE_LINKS], ['title', 'body', 'label', 'line'])],
    ecosystem: written('src/pages/ecosystem.tsx', 'src/components/EcosystemDetail/index.tsx'),
    details: fields(json('ecosystem-details.json'), ['title', 'description', 'intro', 'q', 'a']),
    compare: [
      ...written('src/components/RivalFacts/index.tsx'), ...hub.features.map(({label}) => label),
      ...hub.competitors.flatMap((rival) => [rival.whatItIs, ...rival.prices.flatMap(({plan, note}) => [plan, note ?? '']), ...Object.values(rival.features).map(({note}) => note ?? '')]),
      ...Object.values(hub.ours.features).map(({note}) => note ?? ''),
    ],
    site: [
      ...written('src/pages/apps.tsx', 'src/components/SitemapPage/index.tsx', 'src/components/FeedPage/index.tsx', 'plugins/site-pages.ts'),
      ...Object.values(APPS_PAGE), ...PLATFORMS.flatMap(({name, title, text, cta}) => [name, title, text, cta]), ...topics(),
    ],
  };
  return Object.fromEntries(Object.entries(parts).map(([part, list]) => [part, [...new Set(list.filter(Boolean))]]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.stdout.write(`${JSON.stringify(sentences(), null, 1)}\n`);

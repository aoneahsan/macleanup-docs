/**
 * The ten-language contract, run on the built site by `seo-contract.mts`.
 *
 * - Words: every language has exactly the sentences `sentences.mts` lists, with the same `{values}`, `<n>` tags and
 *   command-line names, and a translated copy of every published Markdown page with the same headings.
 * - Pages: every language serves the pages English serves, in its own `lang` and `dir`, canonical to itself, with the
 *   ten alternates and `x-default`, a translated title, and no sentence left in the marks `say()` puts on a missing one.
 * - `sitemap.xml` lists each of those pages with the same eleven alternates.
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {LANGUAGES, MISSING} from '../src/words/languages.ts';
import {publishedPages, sentences} from './sentences.mts';

const OTHERS = LANGUAGES.filter(({code}) => code !== 'en');
const sorted = (text: string, pattern: RegExp): string => [...text.matchAll(pattern)].map(([found]) => found).sort().join(' ');
const FIXED = [
  {what: '{value}', pattern: /\{\w+\}/g},
  {what: '<n> tag', pattern: /<\/?\d+>/g},
  {what: 'command or path', pattern: /(?<![\w-])--[a-z][a-z0-9-]*|~\/[\w./-]*[\w/]|MACLEANUP_[A-Z_]+/g},
];

/** Heading anchors of a page: `{#id}` in Markdown, `{/* #id *\/}` in MDX. */
const anchors = (source: string): string[] => [...source.matchAll(/^#{2,6} .*?\{(?:\/\* )?#([\w-]+)(?: \*\/)?\}$/gm)].map(([, id = '']) => id);
const headings = (source: string): number => source.replace(/^```[\s\S]*?^```/gm, '').match(/^#{2,6} /gm)?.length ?? 0;

/** Checks one language's catalogues and Markdown copies against English. */
function wordProblems(siteDir: string, code: string, expected: Record<string, string[]>): string[] {
  const problems: string[] = [];
  for (const [part, list] of Object.entries(expected)) {
    const file = path.join(siteDir, 'i18n', code, 'site', `${part}.json`);
    if (!existsSync(file)) { problems.push(`${part}.json is missing`); continue; }
    const words = JSON.parse(readFileSync(file, 'utf8')) as Record<string, string>;
    for (const sentence of list) {
      const text = words[sentence];
      if (!text?.trim()) problems.push(`${part}.json lacks “${sentence.slice(0, 70)}”`);
      else for (const {what, pattern} of FIXED) if (sorted(sentence, pattern) !== sorted(text, pattern)) problems.push(`${part}.json: a ${what} differs in “${sentence.slice(0, 70)}”`);
    }
    for (const sentence of Object.keys(words)) if (!list.includes(sentence)) problems.push(`${part}.json holds a sentence the site no longer says: “${sentence.slice(0, 70)}”`);
  }
  const copies = path.join(siteDir, 'i18n', code, 'docusaurus-plugin-content-docs', 'current');
  for (const page of publishedPages()) {
    const file = path.join(copies, page);
    if (!existsSync(file)) { problems.push(`${page} is not translated`); continue; }
    const source = readFileSync(file, 'utf8');
    const wanted = headings(readFileSync(path.join(siteDir, 'docs', page), 'utf8'));
    if (anchors(source).length !== wanted) problems.push(`${page} has ${anchors(source).length} headings with an anchor, English has ${wanted}`);
  }
  return problems;
}

/** English path to HTML for every page of a language that is not a redirect, the 404 or the search. */
function pagesOf(folder: string, skip: ReadonlySet<string>): Map<string, string> {
  const pages = new Map<string, string>();
  for (const file of readdirSync(folder, {recursive: true, encoding: 'utf8'})) {
    const page = file.split(path.sep).join('/');
    if (!page.endsWith('index.html') || page === 'search/index.html' || skip.has(page.split('/')[0] ?? '')) continue;
    const html = readFileSync(path.join(folder, file), 'utf8');
    if (!/http-equiv=["']?refresh/i.test(html)) pages.set(`/${page.slice(0, -'index.html'.length)}`, html);
  }
  return pages;
}

const attribute = (tag: string, name: string): string => new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag)?.slice(1).find((value) => value !== undefined) ?? '';
const tagsOf = (html: string, pattern: RegExp): string[] => [...html.matchAll(pattern)].map(([tag]) => tag);
const titleOf = (html: string): string => /<title[^>]*>([^<]*)/.exec(html)?.[1] ?? '';

/**
 * Checks the ten languages.
 *
 * @param siteDir - the repository
 * @param siteUrl - the site's origin
 * @returns the problems found
 */
export function languageProblems(siteDir: string, siteUrl: string): string[] {
  const build = path.join(siteDir, 'build');
  const expected = sentences();
  const address = (code: string, page: string): string => `${siteUrl}${code === 'en' ? '' : `/${code}`}${page}`;
  const alternatesOf = (page: string): string => [...LANGUAGES.map(({code}) => `${code} ${address(code, page)}`), `x-default ${address('en', page)}`].sort().join('\n');
  const english = pagesOf(build, new Set(OTHERS.map(({code}) => code)));
  const sitemap = new Map(tagsOf(readFileSync(path.join(build, 'sitemap.xml'), 'utf8'), /<url>.*?<\/url>/gs).map((entry) => [/<loc>([^<]+)/.exec(entry)?.[1] ?? '', entry]));
  const problems: string[] = [];
  let checked = 0;
  for (const {code, dir} of LANGUAGES) {
    const own: string[] = code === 'en' ? [] : wordProblems(siteDir, code, expected);
    const folder = path.join(build, code === 'en' ? '' : code);
    if (!existsSync(path.join(folder, 'index.html'))) { problems.push(`${code}: not built`, ...own.map((problem) => `${code}: ${problem}`)); continue; }
    const pages = code === 'en' ? english : pagesOf(folder, new Set());
    for (const page of english.keys()) if (!pages.has(page)) own.push(`${page} is missing`);
    for (const [page, html] of pages) {
      checked += 1;
      if (!english.has(page)) own.push(`${page} has no English page`);
      const root = /<html[^>]*>/.exec(html)?.[0] ?? '';
      if (attribute(root, 'lang') !== code || attribute(root, 'dir') !== dir) own.push(`${page}: <html> is not lang=${code} dir=${dir}`);
      const links = tagsOf(html, /<link[^>]*>/g);
      const alternates = links.filter((tag) => attribute(tag, 'rel') === 'alternate' && attribute(tag, 'hreflang')).map((tag) => `${attribute(tag, 'hreflang')} ${attribute(tag, 'href')}`).sort().join('\n');
      if (alternates !== alternatesOf(page)) own.push(`${page}: the page's alternates are not the ten languages and x-default`);
      const canonical = links.find((tag) => attribute(tag, 'rel') === 'canonical');
      if (canonical && attribute(canonical, 'href') !== address(code, page) && attribute(canonical, 'href').startsWith(siteUrl)) own.push(`${page}: canonical is ${attribute(canonical, 'href')}`);
      if (code !== 'en' && titleOf(html) === titleOf(english.get(page) ?? '')) own.push(`${page}: the title is still English`);
      const missing = html.indexOf(MISSING[0]);
      if (missing >= 0) own.push(`${page}: untranslated “${html.slice(missing + 1, html.indexOf(MISSING[1], missing)).slice(0, 70)}”`);
      const entry = sitemap.get(address(code, page));
      const listed = entry && tagsOf(entry, /<xhtml:link[^>]*>/g).map((tag) => `${attribute(tag, 'hreflang')} ${attribute(tag, 'href').replace(/\/$/, '/')}`).sort().join('\n');
      if (listed !== alternatesOf(page)) own.push(`${page}: sitemap.xml ${entry ? 'has other alternates' : 'does not list it'}`);
    }
    problems.push(...own.map((problem) => `${code}: ${problem}`));
  }
  if (!checked) problems.push('languages: no page was checked');
  process.stdout.write(`languages: ${checked} pages in ${LANGUAGES.length} languages, ${Object.values(expected).flat().length} sentences, ${publishedPages().length} Markdown pages each\n`);
  return problems;
}

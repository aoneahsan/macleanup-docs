/**
 * Builds the documentation in its ten languages: English first, because its build clears the output folder, then the
 * others two at a time. Each language has its own process: the search index keeps the first language it was given for as
 * long as its process lives. Each has its own generated folder too: two builds sharing one overwrite each other's settings,
 * and a page then carries the other language's address. Then one `sitemap.xml` lists every page in every language, each with its nine alternates.
 *
 * `MACLEANUP_DOCS_LANGUAGES=en,ur` builds only those, to look at while translating; the language contract refuses to
 * pass such a build.
 */
import {spawn} from 'node:child_process';
import {existsSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {LANGUAGES} from '../src/words/languages.ts';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD_DIR = path.join(SITE_DIR, 'build');
const DOCUSAURUS = path.join(SITE_DIR, 'node_modules/@docusaurus/core/bin/docusaurus.mjs');
const ORIGIN = 'https://macleanup-docs.aoneahsan.com';
const AT_ONCE = 2;
/** One language takes about ten seconds. The bundler has stalled once with nothing running, so a build this long is stopped by name. */
const LIMIT_MS = 180_000;

/** Builds one language and prints its log in one piece. */
function build(code: string): Promise<void> {
  return new Promise((done, fail) => {
    const child = spawn(process.execPath, [DOCUSAURUS, 'build', '--locale', code], {cwd: SITE_DIR, env: {...process.env, DOCUSAURUS_CURRENT_LOCALE: code, DOCUSAURUS_GENERATED_FILES_DIR_NAME: `.docusaurus/${code}`}, timeout: LIMIT_MS, killSignal: 'SIGKILL'});
    let log = '';
    child.stdout.on('data', (text) => { log += text; });
    child.stderr.on('data', (text) => { log += text; });
    child.on('close', (exit, signal) => {
      process.stdout.write(`\n── ${code} ──\n${log}`);
      if (exit === 0) done();
      else fail(new Error(signal ? `${code}: no result after ${LIMIT_MS / 1000} seconds, stopped; run the build again` : `${code}: the build stopped with exit ${exit}`));
    });
  });
}

const asked = process.env.MACLEANUP_DOCS_LANGUAGES?.split(',');
const codes = LANGUAGES.map(({code}) => code as string).filter((code) => !asked || asked.includes(code));
await build('en');
const waiting = codes.filter((code) => code !== 'en');
await Promise.all(Array.from({length: AT_ONCE}, async () => {
  for (let code = waiting.shift(); code; code = waiting.shift()) await build(code);
}));

/** A language's own sitemap: English path to its date. */
function pagesOf(code: string): Map<string, string> {
  const file = path.join(BUILD_DIR, code === 'en' ? '' : code, 'sitemap.xml');
  if (!existsSync(file)) return new Map();
  const start = ORIGIN + (code === 'en' ? '' : `/${code}`);
  return new Map([...readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)/g)].map(([, address = '', date = '']) => [address.slice(start.length), date]));
}

const maps = codes.map((code) => ({code, pages: pagesOf(code)}));
const addressOf = (code: string, page: string): string => `${ORIGIN}${code === 'en' ? '' : `/${code}`}${page}`;
const entries = maps.flatMap(({code, pages}) => [...pages].map(([page, date]) => {
  const alternates = maps.filter((map) => map.pages.has(page)).map((map) => `<xhtml:link rel="alternate" hreflang="${map.code}" href="${addressOf(map.code, page)}"/>`);
  return `<url><loc>${addressOf(code, page)}</loc><lastmod>${date}</lastmod>${alternates.join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${addressOf('en', page)}"/></url>`;
}));
writeFileSync(path.join(BUILD_DIR, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>`);
// The files a site has once are copied into every language's folder; only the ones at the root are read.
for (const {code} of maps) if (code !== 'en') for (const file of ['sitemap.xml', 'robots.txt', 'CNAME', 'llms.txt', 'humans.txt']) rmSync(path.join(BUILD_DIR, code, file), {force: true});
process.stdout.write(`\nlanguages: ${codes.length} built, ${entries.length} addresses in sitemap.xml\n`);

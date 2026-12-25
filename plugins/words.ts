import {existsSync, readFileSync} from 'node:fs';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {sentenceIn, type Words} from '../src/words/languages';

const SITE_DIR = path.resolve(__dirname, '..');

/** The language being built. Docusaurus sets it before it reads the configuration, the sidebars and the plugins. */
export const LOCALE = process.env.DOCUSAURUS_CURRENT_LOCALE || 'en';

/**
 * The lookup for one part of the site, for the code that runs in Node (configuration, sidebars, plugins).
 *
 * @param part - the file under `i18n/<locale>/site/`
 * @returns `say`, which gives an English sentence in the language being built
 */
export function speakerFor(part: string): (sentence: string) => string {
  const file = path.join(SITE_DIR, 'i18n', LOCALE, 'site', `${part}.json`);
  const words = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Words) : {};
  return (sentence) => sentenceIn(words, LOCALE, sentence);
}

type Node = {type: string; url?: string; children?: Node[]};
const PRODUCT_PAGE = /^https:\/\/macleanup\.aoneahsan\.com(\/[\w/-]*)?(#.*)?$/;

/** Markdown links to a page of the macleanup website open it in the language of the page they are on. */
export function productLinks() {
  const visit = (node: Node): void => {
    const page = LOCALE === 'en' ? null : PRODUCT_PAGE.exec(node.url ?? '');
    if (page) node.url = `https://macleanup.aoneahsan.com/${LOCALE}${page[1] === '/' ? '' : page[1] ?? ''}${page[2] ?? ''}`;
    node.children?.forEach(visit);
  };
  return visit;
}

/** Points `@words/<part>.json` at this language's sentences, so each page loads only its own part in its own language. */
export default function words(context: LoadContext): Plugin {
  const locale = context.i18n.currentLocale;
  const folder = locale === 'en' ? 'src/words/en' : `i18n/${locale}/site`;
  return {
    name: 'words',
    configureWebpack: () => ({resolve: {alias: {'@words': path.join(context.siteDir, folder)}}}),
  };
}

/**
 * The docs home's half of the SEO contract (projects-finalization-record#2, standard A and B, and the owner's
 * 2026-12-18 rule that no word of a home is crawler-only). `seo-contract.mts` runs it on `build/index.html`.
 *
 * It checks: an intro of 150 to 250 words; "Start here" with 3 to 5 steps; "Popular guides" with 8 to 12; a
 * visible FAQ of 4 to 6 questions mirrored word for word by FAQPage; a visible last-updated date equal to the
 * home's sitemap lastmod; links to the product home, /pricing and the download page; "More apps by Ahsan
 * Mahmood" with 15 to 20 of our other products; at least 500 visible words; and no word inside a hidden, inert,
 * noscript, template or closed-details container.
 */

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const PRODUCT = 'https://macleanup.aoneahsan.com';

const decode = (s: string): string =>
  s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&');
const text = (html: string): string => decode(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const words = (html: string): number => text(html).split(' ').filter(Boolean).length;

/**
 * The minified build drops attribute quotes; put them back so one set of patterns reads every page.
 *
 * @param html - the built page
 */
const quoted = (html: string): string =>
  html.replace(/<[a-zA-Z][^>]*>/g, (tag) => tag.replace(/(\s[a-zA-Z:-]+)=([^\s"'>=`]+)/g, '$1="$2"'));

/**
 * The part of the page inside the section labelled by `id`.
 *
 * @param html - the built page
 * @param id - the heading id the section's `aria-labelledby` names
 */
function section(html: string, id: string): string {
  const start = html.search(new RegExp(`<section[^>]*aria-labelledby="${id}"`));
  if (start < 0) return '';
  const end = html.indexOf('</section>', start);
  return html.slice(start, end < 0 ? undefined : end);
}

/**
 * Words between `<main` and the footer that a person cannot see on load.
 *
 * @param html - the built page
 * @returns up to five offending snippets
 */
export function hiddenWords(html: string): string[] {
  const start = html.indexOf('<main');
  const end = html.indexOf('<footer', start);
  const region = html.slice(start, end > start ? end : undefined).replace(/<!--[\s\S]*?-->/g, '');
  const stack: Array<{tag: string; hides: boolean; closedDetails: boolean}> = [];
  const found: string[] = [];
  const hiddenNow = (): boolean =>
    stack.some((s) => s.hides) || stack.some((s, i) => s.closedDetails && !stack.slice(i + 1).some((t) => t.tag === 'summary'));
  for (const m of region.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>|([^<]+)/g)) {
    const [, closing, rawTag = '', attrs = '', selfClose, chunk] = m;
    if (chunk !== undefined) {
      const t = decode(chunk).replace(/\u200b/g, '').trim();
      if (t && hiddenNow() && found.length < 5) found.push(t.slice(0, 60));
      continue;
    }
    const tag = rawTag.toLowerCase();
    if (closing) {
      const at = stack.map((s) => s.tag).lastIndexOf(tag);
      if (at >= 0) stack.length = at;
      continue;
    }
    if (VOID.has(tag) || selfClose) continue;
    const hides = tag === 'noscript' || tag === 'template' || /\s(?:hidden|inert)(?:[\s=]|$)/.test(attrs);
    stack.push({tag, hides, closedDetails: tag === 'details' && !/\sopen(?:[\s=]|$)/.test(attrs)});
  }
  return found;
}

/**
 * Checks the built docs home.
 *
 * @param html - build/index.html
 * @param sitemap - build/sitemap.xml
 * @param siteUrl - this docs host, without a trailing slash
 * @returns the problems found, each prefixed with the page
 */
export function homeProblems(built: string, sitemap: string, siteUrl: string): string[] {
  const p: string[] = [];
  const html = quoted(built);
  const intro = words(section(html, 'about-docs').replace(/<h2[\s\S]*?<\/h2>/, ''));
  if (intro < 150 || intro > 250) p.push(`the intro has ${intro} words; the standard is 150 to 250`);
  const steps = (section(html, 'start-here').match(/<li/g) ?? []).length;
  if (steps < 3 || steps > 5) p.push(`"Start here" has ${steps} steps; the standard is 3 to 5`);
  const guides = (section(html, 'popular-guides').match(/<li/g) ?? []).length;
  if (guides < 8 || guides > 12) p.push(`"Popular guides" has ${guides} links; the standard is 15 to 20`);
  const faqHtml = section(html, 'home-faq');
  const visible = [...faqHtml.matchAll(/<dt>([\s\S]*?)(?:<\/dt>)?\s*<dd><p>([\s\S]*?)<\/p>/g)].map((m) => [text(m[1] ?? ''), text(m[2] ?? '')]);
  if (visible.length < 4 || visible.length > 6) p.push(`the FAQ shows ${visible.length} questions; the standard is 4 to 6`);
  const ld = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => JSON.parse(m[1] ?? '{}') as {'@type'?: string; mainEntity?: Array<{name: string; acceptedAnswer: {text: string}}>})
    .find((b) => b['@type'] === 'FAQPage');
  const marked = ld?.mainEntity?.map((q) => [q.name, q.acceptedAnswer.text]) ?? [];
  if (JSON.stringify(marked) !== JSON.stringify(visible)) p.push('FAQPage does not match the visible questions word for word');
  const dated = /This page was last updated <time datetime="(\d{4}-\d{2}-\d{2})"/.exec(html)?.[1];
  const lastmod = new RegExp(`<loc>${siteUrl.replace(/\./g, '\\.')}/</loc><lastmod>(\\d{4}-\\d{2}-\\d{2})`).exec(sitemap)?.[1];
  if (!dated || dated !== lastmod) p.push(`the visible last-updated date (${dated}) is not the sitemap lastmod (${lastmod})`);
  for (const href of [`${PRODUCT}/"`, `${PRODUCT}/pricing"`, `${PRODUCT}/download"`]) if (!html.includes(`href="${href}`)) p.push(`no link to ${href.slice(0, -1)}`);
  const apps = section(html, 'more-apps-title');
  const hosts = new Set([...apps.matchAll(/<a href="https:\/\/([^/"]+)[^"]*" target="_blank" rel="noopener">/g)].map((m) => m[1]));
  hosts.delete('aoneahsan.com');
  hosts.delete('zaions.com');
  if (hosts.size < 15 || hosts.size > 20) p.push(`"More apps by Ahsan Mahmood" links ${hosts.size} other products; the standard is 15 to 20`);
  const body = html.slice(html.indexOf('<body')).replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/g, ' ');
  const total = words(body);
  if (total < 500) p.push(`${total} visible words; the standard is at least 500`);
  for (const m of html.matchAll(/<(noscript|template)\b[^>]*>([\s\S]*?)<\/\1>/g)) if (text(m[2] ?? '')) p.push(`words inside <${m[1]}>: "${text(m[2] ?? '').slice(0, 60)}"`);
  for (const snippet of hiddenWords(html)) p.push(`words a person cannot see on load: "${snippet}"`);
  return p.map((problem) => `/ index.html: ${problem}`);
}

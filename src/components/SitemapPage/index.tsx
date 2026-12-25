import React, { useMemo, type ReactNode } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import wordsHere from '@words/site.json';
import { rich, speaker } from '@site/src/words';
import type { SitemapCard, SitemapGroup } from '@site/plugins/site-pages';
import styles from './styles.module.css';

const say = speaker(wordsHere);

type Props = { data: { groups: SitemapGroup[] } };

/** One SVG per group, drawn for what the group holds. */
const ICONS: Record<string, ReactNode> = {
  start: <path d="M4 12h12M12 6l6 6-6 6" />,
  'before-you-run': <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4" />,
  'getting-started': <path d="M12 3v12M7 10l5 5 5-5M5 19h14" />,
  reference: <path d="M5 4h10l4 4v12H5zM14 4v5h5M8 13h8M8 17h6" />,
  compare: <path d="M4 5h6v14H4zM14 5h6v14h-6zM10 12h4" />,
  'desktop-app': <path d="M3 5h18v11H3zM8 20h8M12 16v4" />,
  help: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM9.5 9a2.5 2.5 0 114 2c-1 .6-1.5 1.2-1.5 2.5M12 17h.01" />,
  about: <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-6 8-6s8 2 8 6" />,
  more: <path d="M4 6h16M4 12h16M4 18h10" />,
  site: <path d="M3 11l9-7 9 7v9H5v-9M10 20v-6h4v6" />,
};

function GroupIcon({ name }: { name: string }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name] ?? ICONS.more}
    </svg>
  );
}

/** The letters without accents, Arabic vowel marks or hamza, and with one form of the letters Arabic and Urdu write apart. */
const fold = (text: string): string =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '').normalize('NFC')
    .replace(/[\u0649\u06cc]/g, '\u064a').replace(/\u0629/g, '\u0647').replace(/\u06a9/g, '\u0643');

/** How many slips apart two words are: a wrong, missing, extra or swapped letter is one. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
    }
  }
  return rows[a.length][b.length];
}

const words = (text: string) => fold(text).split(/[^\p{L}\p{M}\p{N}.+-]+/u).filter(Boolean);

/** True when every query word is a substring of, or one or two typos from, a card word. */
function matches(card: SitemapCard, query: string): boolean {
  const haystack = words([card.title, card.description, card.permalink, ...card.tags, ...card.keywords].join(' '));
  return words(query).every((q) => {
    const allowed = q.length >= 7 ? 2 : q.length >= 4 ? 1 : 0;
    return haystack.some((w) => w.includes(q) || distance(q, w.slice(0, q.length + allowed), allowed) <= allowed);
  });
}

/** /sitemap — every docs page as a card, grouped in sidebar order. */
export default function SitemapPage({ data }: Props): ReactNode {
  const location = useLocation();
  const history = useHistory();
  const query = new URLSearchParams(location.search).get('q') ?? '';
  const groups = useMemo(
    () =>
      data.groups
        .map((g) => ({ ...g, cards: query.trim() ? g.cards.filter((c) => matches(c, query)) : g.cards }))
        .filter((g) => g.cards.length > 0),
    [data.groups, query],
  );
  const total = groups.reduce((n, g) => n + g.cards.length, 0);

  const onChange = (value: string) => {
    const params = new URLSearchParams(location.search);
    if (value) params.set('q', value);
    else params.delete('q');
    const search = params.toString();
    history.replace({ pathname: location.pathname, search: search ? `?${search}` : '' });
  };

  return (
    <Layout title={say('Sitemap of the macleanup documentation')} description={say('Every page of the macleanup documentation grouped by topic, from before-you-run to reference and the Mac app, with a search that tolerates typos.')}>
      <main className="container margin-vert--lg">
        <h1>{say('Sitemap')}</h1>
        <p>{say('Every page of the macleanup documentation, grouped in the order of the sidebar.')}</p>
        <ul className={styles.machine}>
          <li>
            {rich(say('<1>sitemap.xml</1> — the same pages as a file search engines read.'), [(text) => <a href="/sitemap.xml">{text}</a>])}
          </li>
          <li>
            {rich(say('<1>feed.xml</1> — an RSS feed of macleanup releases; the readable list is the <2>release feed</2>.'), [
              (text) => <a href="/feed.xml">{text}</a>,
              (text) => <Link to="/feed">{text}</Link>,
            ])}
          </li>
          <li>
            {rich(say('<1>llms.txt</1> — a plain-text index of these docs for AI assistants.'), [(text) => <a href="/llms.txt">{text}</a>])}
          </li>
        </ul>
        <label className={styles.searchLabel} htmlFor="sitemap-search">
          {say('Search pages')}
        </label>
        <input
          id="sitemap-search"
          className={styles.search}
          type="search"
          value={query}
          placeholder={say('Try dry run, json, gatekeeper, trash')}
          onChange={(e) => onChange(e.target.value)}
        />
        <p className={styles.count} role="status">
          {query.trim() ? say('Pages that match “{query}”: {total}', { query, total }) : say('Pages: {total}', { total })}
        </p>
        {groups.map((group) => (
          <section key={group.key} className={styles.group} aria-labelledby={`group-${group.key}`}>
            <h2 id={`group-${group.key}`} className={styles.groupTitle}>
              <GroupIcon name={group.key} />
              {group.label}
            </h2>
            <ul className={styles.grid}>
              {group.cards.map((card) => (
                <li key={card.permalink} className={styles.card}>
                  <Link to={card.permalink} className={styles.cardLink}>
                    {card.title}
                  </Link>
                  <p className={styles.description}>{card.description}</p>
                  {card.tags.length > 0 && (
                    <ul className={styles.tags} aria-label={say('Tags')}>
                      {card.tags.map((tag) => (
                        <li key={tag} className={styles.tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
        {total === 0 && (
          <p>
            {say('No page matches “{query}”. Clear the search, or use the site search in the navigation bar for words inside a page.', { query })}
          </p>
        )}
      </main>
    </Layout>
  );
}

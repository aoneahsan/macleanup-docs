import type { ReactNode } from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import { OTHER_PLATFORMS } from '@site/src/data/platforms';
import { HOME_DEFINITION, HOME_FAQ, HOME_INTRO, HOME_UPDATED, POPULAR_GUIDES, START_HERE, type HomeLink } from '@site/src/data/docs-home';
import words from '@words/home.json';
import { AHEAD, day, productPage, rich, speaker } from '@site/src/words';
import DocsHomeGuide from '@site/src/components/DocsHomeGuide';
import styles from './index.module.css';

const say = speaker(words);

type Card = {
  title: string;
  body: string;
};

const WHAT_IT_REMOVES: Card[] = [
  {
    title: 'Developer caches',
    body: 'Xcode DerivedData and simulators, Gradle and Android caches, and the package-manager caches for npm, yarn, pnpm, Homebrew, pip, CocoaPods, cargo, go, Ruby and Flutter. All regenerate on next use.',
  },
  {
    title: 'System, user and browser caches',
    body: '~/Library/Caches and Saved Application State, /Library/Caches (sudo), and the cache directories of Chrome, Brave, Edge, Vivaldi, Chromium, Opera, DuckDuckGo, Arc and the Firefox family. Bookmarks, history and passwords are not touched.',
  },
  {
    title: 'Logs, temp files and update caches',
    body: 'Old user and system logs, your own old top-level files in $TMPDIR and /tmp, and downloaded update caches. Trash is emptied only when you say so.',
  },
  {
    title: 'Stale build artefacts',
    body: 'node_modules, vendor, dist, .next, target, Pods and similar directories inside your scan roots — but only when they have been untouched (atime AND mtime) for the full idle threshold.',
  },
  {
    title: 'Orphaned app data and unused apps',
    body: 'Leftover application-support and container data with no installed app, and applications idle past your threshold. Apps go to the Trash, so they are recoverable until you empty it.',
  },
  {
    title: 'Reports, not deletions',
    body: 'Several sections only look: system health, installer leftovers, large files, LaunchAgents audit and a disk-usage report write a dated .txt to ~/.macleanup/reports/ and delete nothing.',
  },
];

const SAFETY: Card[] = [
  {
    title: '--dry-run deletes nothing',
    body: 'Every destructive helper checks the flag and prints what it would remove instead of removing it. Since 4.6.1 a dry run also estimates the space that would be freed.',
  },
  {
    title: 'Per-section confirmation',
    body: 'Destructive operations prompt before running unless you pass --yes. Section 14 additionally requires a typed "yes" and a reboot afterwards.',
  },
  {
    title: 'The deep sections never auto-run',
    body: 'Sections 6, 10, 11, 14, 21 and 24 are refused in batch mode unless you add --i-understand-deep on top of --yes. --all (even --all --yes) never runs them.',
  },
  {
    title: 'Two conditions before a non-cache delete',
    body: 'In sections 12, 21, 23 and 24 an item is removed automatically only when it is both unused by any installed tool and untouched for at least --idle-days days.',
  },
  {
    title: 'Toolchain directories are off limits',
    body: 'A hard allowlist stops section 23 entering ~/.bun, ~/.pnpm-store, ~/.volta and friends, and it refuses to scan without explicit roots rather than falling back to your entire home directory.',
  },
  {
    title: 'No telemetry',
    body: 'The script makes no network calls. The single exception is the opt-in --check-update, an unauthenticated GET to the npm registry that sends no data about you.',
  },
];

function HomepageHeader(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        <p className={styles.heroTagline}>{say(HOME_DEFINITION)}</p>
        <p className={styles.heroTagline}>{siteConfig.tagline}</p>
        <div className={styles.heroCode}>npx macleanup --dry-run --all</div>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/before-you-run/what-gets-deleted"
          >
            {say('See what it deletes')}
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/getting-started/installation"
          >
            {say('Install')}
          </Link>
        </div>
        <p className={styles.also}>
          <span>{say('Get macleanup')}</span>
          {OTHER_PLATFORMS.map((platform) => (
            <Link key={platform.id} href={platform.id === 'web' ? productPage('/') : platform.href}>{say(platform.name)}</Link>
          ))}
          <Link to="/apps">{say('All apps')} {AHEAD}</Link>
        </p>
      </div>
    </header>
  );
}

/** A list of linked guides, each with its one-line purpose. */
function GuideList({ links }: { links: readonly HomeLink[] }): ReactNode {
  return (
    <ul className={styles.guides}>
      {links.map((link) => (
        <li key={link.to}><Link to={link.to}>{say(link.title)}</Link><span>{say(link.line)}</span></li>
      ))}
    </ul>
  );
}

/** FAQPage JSON-LD from the same questions the page shows. */
const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((item) => ({ '@type': 'Question', name: say(item.question), acceptedAnswer: { '@type': 'Answer', text: say(item.answer) } })),
};

function CardGrid({ cards }: { cards: Card[] }): ReactNode {
  return (
    <div className={clsx('row', styles.cardGrid)}>
      {cards.map((card) => (
        <div className="col col--4" key={card.title}>
          <div className={styles.card}>
            <div className={styles.cardTitle}>{say(card.title)}</div>
            <p className={styles.cardBody}>{say(card.body)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={say('macleanup docs: sections, flags and recovery')}
      description={say('The macleanup manual: what each of the 28 sections deletes and how to recover it, every flag and profile, the dry run, the desktop app and common fixes.')}
    >
      <Head>
        <script type="application/ld+json">{JSON.stringify(FAQ_LD)}</script>
      </Head>
      <HomepageHeader />

      <div className={styles.warningStrip}>
        {rich(say('<1>macleanup permanently deletes files.</1> Most of what it removes is regenerable cache, but not all of it is — <2>read what gets deleted</2> and preview with <3>--dry-run</3> before your first real run.'), [
          (text) => <strong>{text}</strong>,
          (text) => <Link to="/before-you-run/what-gets-deleted">{text}</Link>,
          (text) => <Link to="/before-you-run/dry-run"><code>{text}</code></Link>,
        ])}
      </div>

      <main>
        <section className={styles.section} aria-labelledby="about-docs">
          <div className="container">
            <h2 id="about-docs" className={styles.sectionTitle}>{say('What these docs are for')}</h2>
            <div className={styles.intro}>
              {HOME_INTRO.map((paragraph) => <p key={paragraph.slice(0, 24)}>{say(paragraph)}</p>)}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="start-here">
          <div className="container">
            <h2 id="start-here" className={styles.sectionTitle}>{say('Start here')}</h2>
            <ol className={styles.steps}>
              {START_HERE.map((step) => (
                <li key={step.to}><Link to={step.to}>{say(step.title)}</Link><span>{say(step.line)}</span></li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2 className={styles.sectionTitle}>{say('What it removes')}</h2>
            <p className={styles.sectionLead}>
              {say('Twenty-eight numbered sections, each one chosen from a menu or by number. Nothing runs that you did not select.')}
            </p>
            <CardGrid cards={WHAT_IT_REMOVES} />
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2 className={styles.sectionTitle}>{say('How it avoids surprises')}</h2>
            <p className={styles.sectionLead}>
              {rich(say('The guarantees below are real, and they are not a substitute for a backup. macleanup runs <1>rm -rf</1> and <2>sudo</2> on your machine, and you are responsible for verifying its output.'), [
                (text) => <code>{text}</code>,
                (text) => <code>{text}</code>,
              ])}
            </p>
            <CardGrid cards={SAFETY} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="popular-guides">
          <div className="container">
            <h2 id="popular-guides" className={styles.sectionTitle}>{say('Popular guides')}</h2>
            <GuideList links={POPULAR_GUIDES} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="get-app">
          <div className="container">
            <h2 id="get-app" className={styles.sectionTitle}>{say('The app and the plans')}</h2>
            <p className={styles.sectionLead}>
              {rich(say('The command line is free and MIT licensed. The Mac app runs the same script; previews are free on every plan, the Free plan includes 15 real runs a month on each Mac, and Pro removes the limit. <1>Go to the macleanup website</1>, read <2>the plans and prices</2>, or <3>download the Mac app</3>.'), [
                (text) => <Link href={productPage('/')}>{text}</Link>,
                (text) => <Link href={productPage('/pricing')}>{text}</Link>,
                (text) => <Link href={productPage('/download')}>{text}</Link>,
              ])}
            </p>
          </div>
        </section>

        <DocsHomeGuide />

        <section className={styles.section} aria-labelledby="home-faq">
          <div className="container">
            <h2 id="home-faq" className={styles.sectionTitle}>{say('Questions people ask first')}</h2>
            <dl className={styles.faq}>
              {HOME_FAQ.map((item) => (
                <div key={item.question}>
                  <dt>{say(item.question)}</dt>
                  <dd><p>{say(item.answer)}</p><Link to={item.more.to}>{say(item.more.label)} {AHEAD}</Link></dd>
                </div>
              ))}
            </dl>
            <p className={styles.updated}>
              {rich(say('This page was last updated <1>{date}</1>. <2>All questions and answers</2>.', { date: day(HOME_UPDATED) }), [
                (date) => <time dateTime={HOME_UPDATED}>{date}</time>,
                (text) => <Link to="/faq">{text}</Link>,
              ])}
            </p>
          </div>
        </section>

      </main>
    </Layout>
  );
}

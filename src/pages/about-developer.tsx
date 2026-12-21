import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {OurLink} from '@site/src/components/MoreApps';
import {ABOUT_UPDATED, BUILT, JOURNEY, MORE_LINKS} from '@site/src/data/about-developer';
import styles from './about-developer.module.css';

const SITE_URL = 'https://macleanup-docs.aoneahsan.com';
const PAGE_URL = `${SITE_URL}/about-developer/`;
const PERSON_ID = 'https://aoneahsan.com/#person';
const TITLE = 'About the developer of macleanup: Ahsan Mahmood';
const DESCRIPTION = 'Who writes macleanup and why: Ahsan Mahmood at Zaions. The reason he built it, its dated milestones since April 2026, and how the script and Mac app are made.';

const date = (iso: string, month: 'short' | 'long'): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {day: 'numeric', month, year: 'numeric', timeZone: 'UTC'});

/** `/about-developer/`: the person behind macleanup, his reason, the journey and how it is built. */
export default function AboutDeveloper(): ReactNode {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage', '@id': `${PAGE_URL}#page`, url: PAGE_URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en',
        dateModified: ABOUT_UPDATED, mainEntity: {'@id': PERSON_ID}, about: {'@id': PERSON_ID}, breadcrumb: {'@id': `${PAGE_URL}#breadcrumb`},
      },
      {
        '@type': 'BreadcrumbList', '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'macleanup docs', item: `${SITE_URL}/`},
          {'@type': 'ListItem', position: 2, name: 'About the developer', item: PAGE_URL},
        ],
      },
    ],
  };
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <section className={styles.hero} aria-labelledby="about-title">
          <p className={styles.kicker}>About the developer</p>
          <Heading as="h1" id="about-title">Built by Ahsan Mahmood</Heading>
          <p className={styles.lead}>
            macleanup is written and maintained by Ahsan Mahmood (aoneahsan) at Zaions. He made it for his own 512 GB
            Mac, which kept dropping to a few gigabytes of free space, after finding that the cleaners able to fix it
            cost more than he thought a cleanup should.
          </p>
          <p className={styles.lead}>
            If you are reading the manual to decide whether to let a script delete files, this page says who wrote
            it, why, and what changed release by release.
          </p>
          <div className={styles.actions}>
            <OurLink href="https://aoneahsan.com" className="button button--primary button--lg">
              Visit Ahsan&apos;s portfolio <span aria-hidden="true">↗</span>
            </OurLink>
            <OurLink href="https://zaions.com/">Zaions, where he publishes his apps ↗</OurLink>
          </div>
        </section>

        <section className={styles.block} aria-labelledby="vision">
          <Heading as="h2" id="vision">Why it exists</Heading>
          <p>
            Caches, logs and the leftovers of apps he had already uninstalled kept filling Ahsan&apos;s disk. The tools
            that cleared them well were priced beyond what he wanted to pay, and he did not think most Mac owners should
            have to pay that either. As he put it: &ldquo;I wanted one app to manage it all.&rdquo; In his view, macOS
            should have shipped this itself.
          </p>
          <p>Three decisions follow from that:</p>
          <ul>
            <li>One place to inspect and clean caches, logs and what removed apps leave behind.</li>
            <li>Basic cleanup stays cheap: the command line is free and MIT-licensed, and the Mac app has a free plan.</li>
            <li>Every change can be previewed before a file is removed. Start with <Link to="/before-you-run/dry-run">--dry-run</Link>.</li>
          </ul>
          <p className={styles.note}>
            His 512 GB Mac is one machine, not a typical result. How much space a run frees depends on what is on yours.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="journey">
          <Heading as="h2" id="journey">The journey</Heading>
          <p>
            Dates are read from the git history, the <Link to="/changelog">changelog</Link> and GitHub releases. A bare
            number is a command-line release; &ldquo;app&rdquo; marks the desktop app.
          </p>
          <ol className={styles.journey}>
            {JOURNEY.map((m) => (
              <li key={`${m.date}-${m.tag}`}>
                <time dateTime={m.date}>{date(m.date, 'short')}</time>
                <b>{m.tag}</b>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.block} aria-labelledby="built">
          <Heading as="h2" id="built">How it is built</Heading>
          <dl className={styles.built}>
            {BUILT.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
          <p>
            The full list of what each section removes is on <Link to="/before-you-run/what-gets-deleted">what gets
            deleted</Link>, and the source is on <OurLink href="https://github.com/aoneahsan/macleanup">GitHub ↗</OurLink>.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="more">
          <Heading as="h2" id="more">More from Ahsan and Zaions</Heading>
          <ul className={styles.links}>
            {MORE_LINKS.map((link) => (
              <li key={link.href}>
                {link.href.startsWith('/') ? <Link to={link.href}>{link.label}</Link> : <OurLink href={link.href}>{link.label} ↗</OurLink>}
                <span>{link.line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="contact">
          <Heading as="h2" id="contact">Contact</Heading>
          <p>
            Questions and bug reports go to the{' '}
            <OurLink href="https://github.com/aoneahsan/macleanup/issues">issue tracker ↗</OurLink>; run{' '}
            <code>macleanup --report-issue</code> to prefill your versions and the latest log path, which stays on your
            Mac until you press Submit. Security problems are reported privately, as{' '}
            <OurLink href="https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md">SECURITY.md ↗</OurLink> explains.
            Every route is on <Link to="/about-the-author">About and contact</Link>.
          </p>
          <p className={styles.updated}>
            Last updated <time dateTime={ABOUT_UPDATED}>{date(ABOUT_UPDATED, 'long')}</time>
          </p>
        </section>
      </main>
    </Layout>
  );
}

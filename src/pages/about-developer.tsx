import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {OurLink} from '@site/src/components/MoreApps';
import {ABOUT_UPDATED, BUILT, JOURNEY, MORE_LINKS} from '@site/src/data/about-developer';
import words from '@words/about.json';
import {addressOf, day, LANGUAGE, OUT, rich, speaker} from '@site/src/words';
import styles from './about-developer.module.css';

const say = speaker(words);
const PAGE_URL = addressOf('/about-developer/');
const PERSON_ID = 'https://aoneahsan.com/#person';
const TITLE = say('About the developer of macleanup: Ahsan Mahmood');
const DESCRIPTION = say('Who writes macleanup and why: Ahsan Mahmood at Zaions. The reason he built it, its dated milestones since April 2026, and how the script and Mac app are made.');

/** `/about-developer/`: the person behind macleanup, his reason, the journey and how it is built. */
export default function AboutDeveloper(): ReactNode {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage', '@id': `${PAGE_URL}#page`, url: PAGE_URL, name: TITLE, description: DESCRIPTION, inLanguage: LANGUAGE.code,
        dateModified: ABOUT_UPDATED, mainEntity: {'@id': PERSON_ID}, about: {'@id': PERSON_ID}, breadcrumb: {'@id': `${PAGE_URL}#breadcrumb`},
      },
      {
        '@type': 'BreadcrumbList', '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: say('macleanup docs'), item: addressOf('/')},
          {'@type': 'ListItem', position: 2, name: say('About the developer'), item: PAGE_URL},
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
          <p className={styles.kicker}>{say('About the developer')}</p>
          <Heading as="h1" id="about-title">{say('Built by Ahsan Mahmood')}</Heading>
          <p className={styles.lead}>
            {say('macleanup is written and maintained by Ahsan Mahmood (aoneahsan) at Zaions. He made it for his own 512 GB Mac, which kept dropping to a few gigabytes of free space, after finding that the cleaners able to fix it cost more than he thought a cleanup should.')}
          </p>
          <p className={styles.lead}>
            {say('If you are reading the manual to decide whether to let a script delete files, this page says who wrote it, why, and what changed release by release.')}
          </p>
          <div className={styles.actions}>
            <OurLink href="https://aoneahsan.com" className="button button--primary button--lg">
              {say("Visit Ahsan's portfolio")} <span aria-hidden="true">{OUT}</span>
            </OurLink>
            <OurLink href="https://zaions.com/">{say('Zaions, where he publishes his apps')} {OUT}</OurLink>
          </div>
        </section>

        <section className={styles.block} aria-labelledby="vision">
          <Heading as="h2" id="vision">{say('Why it exists')}</Heading>
          <p>
            {say('Caches, logs and the leftovers of apps he had already uninstalled kept filling Ahsan\'s disk. The tools that cleared them well were priced beyond what he wanted to pay, and he did not think most Mac owners should have to pay that either. As he put it: “I wanted one app to manage it all.” In his view, macOS should have shipped this itself.')}
          </p>
          <p>{say('Three decisions follow from that:')}</p>
          <ul>
            <li>{say('One place to inspect and clean caches, logs and what removed apps leave behind.')}</li>
            <li>{say('Basic cleanup stays cheap: the command line is free and MIT-licensed, and the Mac app has a free plan.')}</li>
            <li>{rich(say('Every change can be previewed before a file is removed. Start with <1>--dry-run</1>.'), [(text) => <Link to="/before-you-run/dry-run">{text}</Link>])}</li>
          </ul>
          <p className={styles.note}>
            {say('His 512 GB Mac is one machine, not a typical result. How much space a run frees depends on what is on yours.')}
          </p>
        </section>

        <section className={styles.block} aria-labelledby="journey">
          <Heading as="h2" id="journey">{say('The journey')}</Heading>
          <p>
            {rich(say('Dates are read from the git history, the <1>changelog</1> and GitHub releases. A bare number is a command-line release; “app” marks the desktop app.'), [(text) => <Link to="/changelog">{text}</Link>])}
          </p>
          <ol className={styles.journey}>
            {JOURNEY.map((m) => (
              <li key={`${m.date}-${m.tag}`}>
                <time dateTime={m.date}>{day(m.date, 'short')}</time>
                <b>{/^\d/.test(m.tag) ? m.tag : say(m.tag)}</b>
                <p>{say(m.text)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.block} aria-labelledby="built">
          <Heading as="h2" id="built">{say('How it is built')}</Heading>
          <dl className={styles.built}>
            {BUILT.map((item) => (
              <div key={item.title}>
                <dt>{say(item.title)}</dt>
                <dd>{say(item.body)}</dd>
              </div>
            ))}
          </dl>
          <p>
            {rich(say('The full list of what each section removes is on <1>what gets deleted</1>, and the source is on <2>GitHub</2>.'), [
              (text) => <Link to="/before-you-run/what-gets-deleted">{text}</Link>,
              (text) => <OurLink href="https://github.com/aoneahsan/macleanup">{text} {OUT}</OurLink>,
            ])}
          </p>
        </section>

        <section className={styles.block} aria-labelledby="more">
          <Heading as="h2" id="more">{say('More from Ahsan and Zaions')}</Heading>
          <ul className={styles.links}>
            {MORE_LINKS.map((link) => (
              <li key={link.href}>
                {link.href.startsWith('/') ? <Link to={link.href}>{say(link.label)}</Link> : <OurLink href={link.href}>{say(link.label)} {OUT}</OurLink>}
                <span>{say(link.line)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="contact">
          <Heading as="h2" id="contact">{say('Contact')}</Heading>
          <p>
            {rich(say('Questions and bug reports go to the <1>issue tracker</1>; run <2>macleanup --report-issue</2> to prefill your versions and the latest log path, which stays on your Mac until you press Submit. Security problems are reported privately, as <3>SECURITY.md</3> explains. Every route is on <4>About and contact</4>.'), [
              (text) => <OurLink href="https://github.com/aoneahsan/macleanup/issues">{text} {OUT}</OurLink>,
              (text) => <code>{text}</code>,
              (text) => <OurLink href="https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md">{text} {OUT}</OurLink>,
              (text) => <Link to="/about-the-author">{text}</Link>,
            ])}
          </p>
          <p className={styles.updated}>
            {rich(say('Last updated <1>{date}</1>', {date: day(ABOUT_UPDATED)}), [(text) => <time dateTime={ABOUT_UPDATED}>{text}</time>])}
          </p>
        </section>
      </main>
    </Layout>
  );
}

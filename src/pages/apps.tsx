import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import words from '@words/site.json';
import {productPage, speaker} from '@site/src/words';
import {APPS_PAGE, CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import styles from './apps.module.css';

const say = speaker(words);

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  return (
    <Layout title={say(APPS_PAGE.metaTitle)} description={say(APPS_PAGE.description)}>
      <main className={`container margin-vert--xl ${styles.page}`}>
        <Heading as="h1">{say(APPS_PAGE.title)}</Heading>
        <p className={styles.lead}>{say(APPS_PAGE.lead)}</p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const current = platform.id === CURRENT_SURFACE;
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{say(platform.name)}</span>
                <Heading as="h2" className={styles.title}>{say(platform.title)}</Heading>
                <p>{say(platform.text)}</p>
                {current
                  ? <span className={styles.here}>{say("You're reading it")}</span>
                  : <Link className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={platform.id === 'web' ? productPage('/') : platform.href}>{say(platform.cta)}</Link>}
              </article>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}

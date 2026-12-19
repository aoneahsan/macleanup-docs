import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {GROUPS, OurLink, PRODUCTS} from '@site/src/components/MoreApps';
import roster from '@site/src/data/ecosystem.json';
import styles from './ecosystem.module.css';

const SITE_URL = 'https://macleanup-docs.aoneahsan.com';

/** `/ecosystem`: every other product by the person who makes macleanup, grouped for a macleanup reader. */
export default function Ecosystem(): ReactNode {
  const list = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'More apps by Ahsan Mahmood',
    url: `${SITE_URL}/ecosystem/`,
    dateModified: roster.vendored,
    author: {'@id': 'https://aoneahsan.com/#person'},
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PRODUCTS.map((product, i) => ({'@type': 'ListItem', position: i + 1, name: product.name, url: product.url})),
    },
  };
  return (
    <Layout
      title="More apps by Ahsan Mahmood"
      description={`${PRODUCTS.length} other apps and packages from the maker of macleanup: linux-cleanup and windowsweep for the same cleanup on other systems, developer packages, and Android and web apps.`}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(list)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <p className={styles.kicker}>Zaions</p>
        <Heading as="h1">Other apps by the maker of macleanup</Heading>
        <p className={styles.lead}>
          macleanup is written by <OurLink href="https://aoneahsan.com/">Ahsan Mahmood</OurLink>, who publishes his
          products under <OurLink href="https://zaions.com/">Zaions</OurLink>. If you read these docs to clean a Mac,
          the first two below do the same job on Linux and Windows, with the same dry run before anything is removed.
          The others solve unrelated problems; each line says what the app does, and its links open the app&apos;s own
          site and documentation.
        </p>
        {GROUPS.map((group) => (
          <section key={group.key} className={styles.group} aria-labelledby={`eco-${group.key}`}>
            <Heading as="h2" id={`eco-${group.key}`}>{group.title}</Heading>
            <ul className={styles.list}>
              {PRODUCTS.filter((product) => product.group === group.key).map((product) => (
                <li key={product.id} className={styles.row}>
                  <img src={`/img/ecosystem/${product.id}.svg`} width={40} height={40} alt="" loading="lazy" />
                  <div>
                    <Heading as="h3" className={styles.name}>{product.name}</Heading>
                    <p>{product.line}</p>
                    <p className={styles.meta}>{product.os}</p>
                  </div>
                  <div className={styles.actions}>
                    <OurLink href={product.url}>Visit {product.visitName ?? product.name} ↗</OurLink>
                    {product.docs ? <OurLink href={product.docs}>Documentation ↗</OurLink> : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className={styles.back}>
          Back to the manual: <Link to="/before-you-run/dry-run">preview a run with --dry-run</Link>, or{' '}
          <Link to="/">the documentation home</Link>.
        </p>
      </main>
    </Layout>
  );
}

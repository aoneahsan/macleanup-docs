import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {NewTab, OurLink, PRODUCTS} from '@site/src/components/MoreApps';
import roster from '@site/src/data/ecosystem.json';
import styles from './styles.module.css';

const PERSON = {'@id': 'https://aoneahsan.com/#person'};

/** One product's page, as `plugins/ecosystem-pages.ts` hands it over (src/data/ecosystem-details.json). */
export type ProductPage = {id: string; title: string; description: string; intro: string; sections: {q: string; a: string}[]};

/** Plain words, with `code` in backticks. */
function Prose({text}: {text: string}): ReactNode {
  return text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

/** `/ecosystem/<id>/`: how one of the maker's other products works, in the manual's own words. */
export default function EcosystemDetail({page}: {page: ProductPage}): ReactNode {
  const product = PRODUCTS.find(({id}) => id === page.id);
  if (!product) throw new Error(`EcosystemDetail: ${page.id} is not in the roster`);
  const visit = product.visitName ?? product.name;
  const graph = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    url: `https://macleanup-docs.aoneahsan.com/ecosystem/${page.id}/`,
    inLanguage: 'en',
    dateModified: roster.vendored,
    author: PERSON,
    about: product.visitName
      ? PERSON
      : {'@type': 'SoftwareApplication', name: product.name, url: product.url, applicationCategory: product.category, operatingSystem: product.os, creator: PERSON},
  };
  return (
    <Layout title={`${product.name}: ${page.title}`} description={page.description}>
      <Head><script type="application/ld+json">{JSON.stringify(graph)}</script></Head>
      <main className="container margin-vert--xl">
        <Link className={styles.back} to="/ecosystem"><span aria-hidden="true">← </span>All products from Zaions</Link>
        <div className={styles.head}>
          <img src={`/img/ecosystem/${product.id}.svg`} width={72} height={72} alt="" />
          <div>
            <p className={styles.name}>{product.name}</p>
            <Heading as="h1">{page.title}</Heading>
          </div>
        </div>
        <p className={styles.intro}><Prose text={page.intro} /></p>
        <div className={styles.answers}>
          {page.sections.map(({q, a}) => (
            <section key={q}>
              <Heading as="h2">{q}</Heading>
              <p><Prose text={a} /></p>
            </section>
          ))}
        </div>
        <p className={styles.runs}>Runs on: {product.os}.</p>
        <div className={styles.actions}>
          <OurLink className="button button--primary button--lg" href={product.url}>Visit {visit}<NewTab /></OurLink>
          {product.docs ? <OurLink className={styles.manual} href={product.docs}>Read {product.visitName ? 'his' : 'its'} documentation<NewTab /></OurLink> : null}
        </div>
      </main>
    </Layout>
  );
}

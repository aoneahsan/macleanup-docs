import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {NewTab, OurLink, PRODUCTS} from '@site/src/components/MoreApps';
import common from '@words/common.json';
import words from '@words/ecosystem.json';
import roster from '@site/src/data/ecosystem.json';
import {addressOf, BACK, LANGUAGE, speaker} from '@site/src/words';
import styles from './styles.module.css';

const say = speaker({...common, ...words});
const PERSON = {'@id': 'https://aoneahsan.com/#person'};

/** Search results cut a title near 60 characters, so a long one drops the site name, then the product name. */
function pageTitle(named: string, title: string): string {
  if (`${named} | macleanup`.length <= 60) return `${named} | macleanup`;
  return named.length <= 60 ? named : `${title} | macleanup`;
}

/** An English description under 140 characters also says whose page it is; a search result has room for it. */
function describe(text: string, locale: string): string {
  return locale === 'en' && text.length < 140 ? `macleanup docs: ${text}` : text;
}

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
  const named = `${product.name}: ${page.title}`;
  const graph = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    url: addressOf(`/ecosystem/${page.id}/`),
    inLanguage: LANGUAGE.code,
    dateModified: roster.vendored,
    author: PERSON,
    about: product.visitName
      ? PERSON
      : {'@type': 'SoftwareApplication', name: product.name, url: product.url, applicationCategory: product.category, operatingSystem: product.os, creator: PERSON},
  };
  return (
    <Layout title={named} description={describe(page.description, LANGUAGE.code)}>
      <Head><title>{pageTitle(named, page.title)}</title><script type="application/ld+json">{JSON.stringify(graph)}</script></Head>
      <main className="container margin-vert--xl">
        <Link className={styles.back} to="/ecosystem"><span aria-hidden="true">{BACK} </span>{say('All products from Zaions')}</Link>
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
        <p className={styles.runs}>{say('Runs on: {systems}.', {systems: say(product.os)})}</p>
        <div className={styles.actions}>
          <OurLink className="button button--primary button--lg" href={product.url}>{say('Visit {name}', {name: visit})}<NewTab /></OurLink>
          {product.docs ? <OurLink className={styles.manual} href={product.docs}>{product.visitName ? say('Read his documentation') : say('Read its documentation')}<NewTab /></OurLink> : null}
        </div>
      </main>
    </Layout>
  );
}

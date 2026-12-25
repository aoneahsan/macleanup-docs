import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {OurLink, PRODUCTS, ProductLinks} from '@site/src/components/MoreApps';
import common from '@words/common.json';
import words from '@words/ecosystem.json';
import roster from '@site/src/data/ecosystem.json';
import {addressOf, LANGUAGE, rich, speaker} from '@site/src/words';
import styles from './ecosystem.module.css';

const say = speaker({...common, ...words});
const VIEWS = ['grid', 'list', 'table'] as const;
const VIEW_NAMES = {grid: say('Grid'), list: say('List'), table: say('Table')};
type View = (typeof VIEWS)[number];

/** The view in the address (`?view=list`). The built page is the grid, so the address counts only once it is open. */
function useView(): [View, (view: View) => void] {
  const history = useHistory();
  const {pathname, search} = useLocation();
  const asked = new URLSearchParams(useIsBrowser() ? search : '').get('view');
  const view = VIEWS.find((name) => name === asked) ?? 'grid';
  return [view, (next) => history.push(next === 'grid' ? pathname : `${pathname}?view=${next}`)];
}

function Products({view}: {view: View}): ReactNode {
  const logo = (id: string) => <img src={`/img/ecosystem/${id}.svg`} width={44} height={44} alt="" loading="lazy" />;
  if (view === 'table') {
    return (
      <table className={styles.table} tabIndex={0}>
        <thead><tr><th scope="col">{say('Product')}</th><th scope="col">{say('Runs on')}</th><th scope="col">{say('Links')}</th></tr></thead>
        <tbody>
          {PRODUCTS.map((product) => (
            <tr key={product.id}>
              <th scope="row"><span>{logo(product.id)}{product.name}</span></th>
              <td>{say(product.os)}</td>
              <td><ProductLinks product={product} className={styles.links} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return (
    <ul className={view === 'grid' ? styles.grid : styles.list}>
      {PRODUCTS.map((product) => (
        <li key={product.id}>
          {logo(product.id)}
          <div>
            <Heading as="h2" className={styles.name}>{product.name}</Heading>
            <p>{say(product.line)}</p>
            <p className={styles.meta}>{say(product.os)}</p>
          </div>
          <ProductLinks product={product} className={styles.links} />
        </li>
      ))}
    </ul>
  );
}

/** `/ecosystem`: every other product by the person who makes macleanup, his main ones first. */
export default function Ecosystem(): ReactNode {
  const [view, show] = useView();
  const list = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: say('More apps by Ahsan Mahmood'),
    url: addressOf('/ecosystem/'),
    inLanguage: LANGUAGE.code,
    dateModified: roster.vendored,
    author: {'@id': 'https://aoneahsan.com/#person'},
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PRODUCTS.map((product, i) => ({'@type': 'ListItem', position: i + 1, name: product.name, url: addressOf(`/ecosystem/${product.id}/`)})),
    },
  };
  return (
    <Layout
      title={say('More apps by Ahsan Mahmood')}
      description={say('{count} other apps and packages from the maker of macleanup: linux-cleanup and windowsweep for Linux and Windows, developer packages, and Android and web apps.', {count: PRODUCTS.length})}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(list)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <p className={styles.kicker}>Zaions</p>
        <Heading as="h1">{say('Other apps by the maker of macleanup')}</Heading>
        <p className={styles.lead}>
          {rich(say('macleanup is written by <1>Ahsan Mahmood</1>, who publishes his products under <2>Zaions</2>. If you read these docs to clean a Mac, linux-cleanup and windowsweep do the same job on Linux and Windows, with the same dry run before anything is removed. The others solve unrelated problems; each line says how that app does its work.'), [
            (name) => <OurLink href="https://aoneahsan.com/">{name}</OurLink>,
            (name) => <OurLink href="https://zaions.com/">{name}</OurLink>,
          ])}
        </p>
        <div className={styles.views} role="group" aria-label={say('Show the products as')}>
          {VIEWS.map((name) => (
            <button key={name} type="button" aria-pressed={view === name} onClick={() => show(name)}>{VIEW_NAMES[name]}</button>
          ))}
        </div>
        <Products view={view} />
        <p className={styles.back}>
          {rich(say('Back to the manual: <1>preview a run with --dry-run</1>, or <2>the documentation home</2>.'), [
            (text) => <Link to="/before-you-run/dry-run">{text}</Link>,
            (text) => <Link to="/">{text}</Link>,
          ])}
        </p>
      </main>
    </Layout>
  );
}

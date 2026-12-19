import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import roster from '@site/src/data/ecosystem.json';
import styles from './styles.module.css';

/**
 * A product from the vendored roster (`src/data/ecosystem.json`, a copy of the website's
 * `content/ecosystem.json`, itself from projects-finalization-record/ecosystem/products.json).
 */
export type EcoProduct = (typeof roster.products)[number] & {visitName?: string};

/** Products that never appear, whatever the roster says (ecosystem-showcase law). */
const NEVER = new Set(['macleanup', 'sngdc', 'ahsan-notebook', 'fileshub']);

/** Every product a reader may see, in roster order. */
export const PRODUCTS: readonly EcoProduct[] = roster.products.filter((product) => !NEVER.has(product.id));
export const GROUPS = roster.groups;

/**
 * An outbound link to one of our own products: followed (no nofollow) and in a new tab.
 *
 * @param props.href - the product's own URL
 * @param props.children - the link text
 */
export function OurLink({href, children, className}: {href: string; children: ReactNode; className?: string}): ReactNode {
  return <a className={className} href={href} target="_blank" rel="noopener">{children}</a>;
}

/**
 * "More apps by Ahsan Mahmood": rendered before the footer on every docs page (through the Footer
 * wrapper), so it is in the HTML each page is built to, not added after load.
 */
export default function MoreApps(): ReactNode {
  const picks = roster.home.map((id) => PRODUCTS.find((product) => product.id === id)).filter((p): p is EcoProduct => Boolean(p));
  return (
    <section className={styles.band} aria-labelledby="more-apps-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className={styles.kicker}>More from Zaions</p>
            <Heading as="h2" id="more-apps-title" className={styles.title}>More apps by Ahsan Mahmood</Heading>
          </div>
          <p className={styles.lead}>
            macleanup is written by <OurLink href="https://aoneahsan.com/">Ahsan Mahmood</OurLink> at{' '}
            <OurLink href="https://zaions.com/">Zaions</OurLink>. linux-cleanup and windowsweep run the same
            preview-first cleanup on Linux and Windows; the rest are his tools for developers and for everyday use.{' '}
            <Link to="/ecosystem">See all {PRODUCTS.length} →</Link>
          </p>
        </div>
        <ul className={styles.grid}>
          {picks.map((product) => (
            <li key={product.id} className={styles.card}>
              <img src={`/img/ecosystem/${product.id}.svg`} width={36} height={36} alt="" loading="lazy" />
              <div>
                <Heading as="h3" className={styles.name}>
                  <OurLink href={product.url}>{product.name} <span aria-hidden="true">↗</span></OurLink>
                </Heading>
                <p>{product.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

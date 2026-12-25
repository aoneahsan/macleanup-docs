import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import common from '@words/common.json';
import roster from '@site/src/data/ecosystem.json';
import {AHEAD, rich, speaker} from '@site/src/words';
import styles from './styles.module.css';

/**
 * A product from the vendored roster (`src/data/ecosystem.json`, a copy of the website's
 * `content/ecosystem.json`, itself from projects-finalization-record/ecosystem/products.json).
 */
export type EcoProduct = (typeof roster.products)[number] & {visitName?: string};

const say = speaker(common);

/** Products that never appear, whatever the roster says (ecosystem-showcase law). */
const NEVER = new Set(['macleanup', 'sngdc', 'fileshub']);

/** Every product a reader may see, his main ones first. */
export const PRODUCTS: readonly EcoProduct[] = roster.products.filter((product) => !NEVER.has(product.id));

/** How long one slide stays. */
const SLIDE_MS = 10_000;

/** The words only a screen reader needs on a link that leaves the page. */
export function NewTab(): ReactNode {
  return <span className={styles.spoken}> {say('(opens in a new tab)')}</span>;
}

/**
 * An outbound link to one of our own products: followed (no nofollow) and in a new tab.
 *
 * @param props.href - the product's own URL
 * @param props.children - the link text
 */
export function OurLink({href, children, className}: {href: string; children: ReactNode; className?: string}): ReactNode {
  return <a className={className} href={href} target="_blank" rel="noopener">{children}</a>;
}

/** A product's two links: its own site, and its page here. */
export function ProductLinks({product, className}: {product: EcoProduct; className?: string}): ReactNode {
  return (
    <span className={className}>
      <OurLink href={product.url}>{say('Visit {name}', {name: product.visitName ?? product.name})}<NewTab /></OurLink>
      <Link to={`/ecosystem/${product.id}`}>{say('Details')}<span className={styles.spoken}>: {product.name}</span></Link>
    </span>
  );
}

function Arrow({d}: {d: string}): ReactNode {
  return (
    <svg className={styles.arrow} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/**
 * "More from Zaions": the carousel before the footer of every docs page. Every slide is in the HTML the page is built
 * to. It moves by itself only while it is on screen, and never under the pointer, with focus inside, while paused, or
 * for a reader who asked for less motion.
 */
export default function MoreApps(): ReactNode {
  const picks = roster.home.map((id) => PRODUCTS.find((product) => product.id === id)).filter((p): p is EcoProduct => Boolean(p));
  const band = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const busy = useRef(false);
  const [held, setHeld] = useState(false);

  const step = (by: 1 | -1) => {
    const list = track.current;
    const [first, second] = [...(list?.children ?? [])] as HTMLElement[];
    if (!list || !first || !second) return;
    const one = Math.abs(second.offsetLeft - first.offsetLeft);
    const end = list.scrollWidth - list.clientWidth;
    const at = Math.abs(list.scrollLeft);
    let to = Math.min(end, Math.max(0, at + by * one));
    if (by > 0 && at >= end - 4) to = 0;
    if (by < 0 && at <= 4) to = end;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({left: getComputedStyle(list).direction === 'rtl' ? -to : to, behavior: still ? 'auto' : 'smooth'});
  };

  useEffect(() => setHeld(window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);

  useEffect(() => {
    if (held || !band.current) return undefined;
    let seen = false;
    const watch = new IntersectionObserver(([entry]) => { seen = Boolean(entry?.isIntersecting); });
    watch.observe(band.current);
    // Moves the slides only; it fetches nothing.
    const timer = window.setInterval(() => { if (seen && !busy.current && !document.hidden) step(1); }, SLIDE_MS);
    return () => { watch.disconnect(); window.clearInterval(timer); };
  }, [held]);

  const hold = held ? say('Play the slides') : say('Pause the slides');
  const setBusy = (value: boolean) => () => { busy.current = value; };
  return (
    <section ref={band} className={styles.band} aria-labelledby="more-apps-title" onPointerEnter={setBusy(true)} onPointerLeave={setBusy(false)} onFocus={setBusy(true)} onBlur={setBusy(false)}>
      <div className="container">
        <div className={styles.head}>
          <Heading as="h2" id="more-apps-title" className={styles.title}>{say('More from Zaions')}</Heading>
          <p className={styles.lead}>
            {rich(say('macleanup is written by <1>Ahsan Mahmood</1> at <2>Zaions</2>. linux-cleanup and windowsweep run the same preview-first cleanup on Linux and Windows; the rest are his tools for developers and for everyday use.'), [
              (name) => <OurLink href="https://aoneahsan.com/">{name}</OurLink>,
              (name) => <OurLink href="https://zaions.com/">{name}</OurLink>,
            ])}
          </p>
        </div>
        <div className={styles.tools}>
          <button type="button" aria-label={say('Previous products')} title={say('Previous products')} onClick={() => step(-1)}><Arrow d="M19 12H5m6-6-6 6 6 6" /></button>
          <button type="button" aria-label={say('Next products')} title={say('Next products')} onClick={() => step(1)}><Arrow d="M5 12h14m-6-6 6 6-6 6" /></button>
          <button type="button" aria-label={hold} title={hold} onClick={() => setHeld(!held)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={held ? 'M8 5v14l11-7z' : 'M7 5h4v14H7zM13 5h4v14h-4z'} /></svg>
          </button>
          <Link className={styles.all} to="/ecosystem">{say('See all products from Zaions')} <span className={styles.arrow} aria-hidden="true">{AHEAD}</span></Link>
        </div>
        {/* A list that scrolls sideways takes the keyboard's focus, so the arrow keys reach what is off its edge. */}
        <ul ref={track} className={styles.track} tabIndex={0} aria-label={say('More from Zaions')}>
          {picks.map((product) => (
            <li key={product.id} className={styles.slide}>
              <div className={styles.who}>
                <img src={`/img/ecosystem/${product.id}.svg`} width={44} height={44} alt="" loading="lazy" />
                <div>
                  <Heading as="h3" className={styles.name}>{product.name}</Heading>
                  <span>{say(product.os)}</span>
                </div>
              </div>
              <p>{say(product.line)}</p>
              <ProductLinks product={product} className={styles.links} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

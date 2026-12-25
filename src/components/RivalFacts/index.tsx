import React, { type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import hub from '@site/src/data/competitors.json';
import words from '@words/compare.json';
import { day, LANGUAGE, rich, speaker } from '@site/src/words';
import styles from './styles.module.css';

const say = speaker(words);

type Status = 'yes' | 'no' | 'partial' | 'not-stated';
type Cell = { status: Status; source?: string; checkedOn?: string; note?: string };
type Price = { plan: string; amount: number | null; period: string; note?: string; source: string; checkedOn: string };
type Rival = {
  slug: string;
  name: string;
  officialUrl: string;
  whatItIs: string;
  lastChecked: string;
  prices: Price[];
  features: Record<string, Cell>;
};

const WORD: Record<Status, string> = {
  yes: say('Yes'),
  no: say('No'),
  partial: say('Partial'),
  'not-stated': say('Not stated on the pages we checked'),
};
const rivals = hub.competitors as unknown as Rival[];
const ours = hub.ours.features as unknown as Record<string, Cell>;

/** Whole dollars without cents, in the way this language writes USD; English keeps the plain `$4`. The closing mark keeps the sign beside US in Arabic. */
function dollars(amount: number): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  if (LANGUAGE.code === 'en') return `$${amount.toFixed(digits)}`;
  return new Intl.NumberFormat(LANGUAGE.format, { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits }).format(amount).replace(/[\u200e\u200f]/g, '').replace(/US\$$/, '$&\u200e');
}

/** A link to someone else's site: new tab, and it passes no ranking credit. */
function Theirs({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" aria-label={label}>
      {children}
    </a>
  );
}

function money(p: Price): string {
  if (p.amount === null) return WORD['not-stated'];
  const price = dollars(p.amount);
  if (p.period === 'once') return p.amount === 0 ? price : say('{price} once', { price });
  return p.period === 'year' ? say('{price} a year', { price }) : say('{price} a month', { price });
}

/**
 * The dated fact table for one rival, from the same data the marketing site's page reads.
 * `hideNotStated` drops the rows their pages said nothing about; the guide says once which ones.
 */
export default function RivalFacts({ slug, hideNotStated = false }: { slug: string; hideNotStated?: boolean }): ReactNode {
  const rival = rivals.find((r) => r.slug === slug);
  if (!rival) throw new Error(`RivalFacts: no rival "${slug}" in src/data/competitors.json`);
  return (
    <div className={styles.facts}>
      <p className={styles.checked}>
        {rich(say('Last checked <1>{date}</1>.', { date: day(rival.lastChecked) }), [(date) => <time dateTime={rival.lastChecked}>{date}</time>])}{' '}
        <Theirs href={rival.officialUrl}>{say('Check {name} yourself', { name: rival.name })}</Theirs>
      </p>
      <table tabIndex={0}>
        <thead>
          <tr>
            <th>{say('{name} plan', { name: rival.name })}</th>
            <th>{say('Price')}</th>
            <th>{say('Source')}</th>
          </tr>
        </thead>
        <tbody>
          {rival.prices.map((p) => (
            <tr key={p.plan}>
              <td>
                {say(p.plan)}
                {p.note ? <span className={styles.note}>{say(p.note)}</span> : null}
              </td>
              <td>{money(p)}</td>
              <td>
                <Theirs href={p.source} label={say('Source for {name}: {fact}', { name: rival.name, fact: say(p.plan) })}>
                  {say('Source')}
                </Theirs>
                <span className={styles.note}>{day(p.checkedOn)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        {rich(say("macleanup's own prices are on <1>Plans and allowance</1>."), [(text) => <Link to="/desktop-app/plans">{text}</Link>])}
      </p>
      <table tabIndex={0}>
        <thead>
          <tr>
            <th>{say('What')}</th>
            <th>{rival.name}</th>
            <th>macleanup</th>
          </tr>
        </thead>
        <tbody>
          {hub.features
            .filter((f) => !hideNotStated || rival.features[f.key].status !== 'not-stated')
            .map((f) => {
              const theirs = rival.features[f.key];
              const mine = ours[f.key];
              return (
                <tr key={f.key}>
                  <td>{say(f.label)}</td>
                  <td>
                    {WORD[theirs.status]}
                    {theirs.note ? <span className={styles.note}>{say(theirs.note)}</span> : null}
                    {theirs.source ? (
                      <span className={styles.note}>
                        <Theirs href={theirs.source} label={say('Source for {name}: {fact}', { name: rival.name, fact: say(f.label) })}>
                          {say('Source')}
                        </Theirs>
                      </span>
                    ) : null}
                  </td>
                  <td>
                    {WORD[mine.status]}
                    {mine.note ? <span className={styles.note}>{say(mine.note)}</span> : null}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}

/** The guides, listed from the data so a new rival cannot be left out. */
export function RivalIndex(): ReactNode {
  return (
    <>
      <p className={styles.checked}>
        {rich(say('Last checked <1>{date}</1>.', { date: day(hub.lastChecked) }), [(date) => <time dateTime={hub.lastChecked}>{date}</time>])}
      </p>
      <ul>
        {rivals.map((r) => (
          <li key={r.slug}>
            {rich(say('<1>Moving from {name}</1>.', { name: r.name }), [(text) => <Link to={`/compare/${r.slug}`}>{text}</Link>])} {say(r.whatItIs)}
          </li>
        ))}
      </ul>
    </>
  );
}

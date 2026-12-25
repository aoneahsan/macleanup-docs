import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

import {
  COMMON_FLAGS,
  CONCEPTS,
  FIRST_TASK,
  FIRST_TASK_LEAD,
  GLOSSARY,
  HELP_LEAD,
  PREVIEW_LEAD,
  PREVIEW_POINTS,
  ON_DISK,
  SETUP_AFTER,
  SETUP_LEAD,
  SETUP_LINKS,
  SETUP_METHODS,
  TROUBLE_MAP,
  type GuideLink,
  type GuideRow,
} from '@site/src/data/docs-home-guide';
import words from '@words/home.json';
import { speaker } from '@site/src/words';
import styles from '@site/src/pages/index.module.css';

const say = speaker(words);

/** Flags, paths and variables inside a sentence, set in code so they read the way they are typed. */
const CODE_TOKEN = /(--[a-z][a-z0-9-]*|~\/[A-Za-z0-9._/-]*[A-Za-z0-9_/]|MACLEANUP_[A-Z_]+)/g;

/**
 * A sentence with its flags, paths and variable names in `<code>`.
 *
 * @param text - plain text from the guide data
 * @returns the sentence as React nodes
 */
function Prose({ text }: { text: string }): ReactNode {
  return say(text).split(CODE_TOKEN).map((part, i) => (i % 2 === 1 ? <code key={`${part}-${i}`}>{part}</code> : part));
}

/** One table cell: a value wrapped in backticks in the data renders as code, and one with no word in it as it is. */
function Cell({ value }: { value: string }): ReactNode {
  if (/^(?:—|\d+|macleanup\.dmg)$/.test(value)) return value;
  return /^`.*`$/.test(value) ? <code>{value.slice(1, -1)}</code> : <Prose text={value} />;
}

/** A table with a header row and plain-text rows. */
function Table({ head, rows }: { head: readonly string[]; rows: readonly GuideRow[] }): ReactNode {
  return (
    <table tabIndex={0}>
      <thead><tr>{head.map((h) => <th key={h}>{say(h)}</th>)}</tr></thead>
      <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((value, i) => <td key={`${row[0]}-${i}`}><Cell value={value} /></td>)}</tr>)}</tbody>
    </table>
  );
}

/** A section of the home with its titled heading. */
function Part({ id, title, children }: { id: string; title: string; children: ReactNode }): ReactNode {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className="container">
        <h2 id={id} className={styles.sectionTitle}>{say(title)}</h2>
        {children}
      </div>
    </section>
  );
}

/** "Read more" links under a section. */
function More({ links }: { links: readonly GuideLink[] }): ReactNode {
  return <p className={styles.intro}>{links.map((l, i) => <span key={l.to}>{i ? ' · ' : ''}<Link to={l.to}>{say(l.label)}</Link></span>)}</p>;
}

/**
 * The docs home's long guide: setup, a worked first task, concepts, the common flags, where files live, a glossary,
 * a troubleshooting map and where to get help. Placed between "The app and the plans" and the FAQ.
 */
export default function DocsHomeGuide(): ReactNode {
  return (
    <>
      <Part id="setup" title="Setting up macleanup">
        <div className={styles.intro}>{SETUP_LEAD.map((p) => <p key={p.slice(0, 24)}><Prose text={p} /></p>)}</div>
        <Table head={['Way to run it', 'Command', 'Needs', 'Suits']} rows={SETUP_METHODS} />
        <div className={styles.intro}>{SETUP_AFTER.map((p) => <p key={p.slice(0, 24)}><Prose text={p} /></p>)}</div>
        <More links={SETUP_LINKS} />
      </Part>

      <Part id="first-task" title="A first task: space back from developer caches">
        <p className={styles.sectionLead}>{say(FIRST_TASK_LEAD)}</p>
        <ol className={clsx(styles.steps, styles.taskSteps)}>
          {FIRST_TASK.map((step) => (
            <li key={step.title}>
              <strong>{say(step.title)}</strong>
              <code>{step.command}</code>
              <span><Prose text={step.body} /></span>
            </li>
          ))}
        </ol>
        <More links={[{ label: 'Your first run', to: '/getting-started/first-run' }, { label: 'Recipes by goal', to: '/recipes' }, { label: 'Profiles', to: '/reference/profiles' }]} />
      </Part>

      <Part id="reading-a-preview" title="Reading a preview, and where it stops">
        <p className={styles.sectionLead}>{say(PREVIEW_LEAD)}</p>
        <dl className={styles.faq}>
          {PREVIEW_POINTS.map((point) => (
            <div key={point.title}><dt>{say(point.title)}</dt><dd><p><Prose text={point.body} /></p></dd></div>
          ))}
        </dl>
        <More links={[{ label: 'Preview with --dry-run', to: '/before-you-run/dry-run' }]} />
      </Part>

      <Part id="concepts" title="Ideas the rest of the manual assumes">
        <p className={styles.sectionLead}>{say('Twelve rules explain almost every prompt, skip and refusal you will see. Each one has a full page behind it.')}</p>
        <div className={clsx('row', styles.cardGrid)}>
          {CONCEPTS.map((c) => (
            <div className="col col--4" key={c.id}>
              <div className={styles.card}>
                <h3 id={c.id} className={styles.cardTitle}>{say(c.title)}</h3>
                <p className={styles.cardBody}><Prose text={c.body} /></p>
              </div>
            </div>
          ))}
        </div>
        <More links={[{ label: 'Safety model', to: '/before-you-run/safety-model' }, { label: 'What gets deleted', to: '/before-you-run/what-gets-deleted' }, { label: 'JSON event stream', to: '/reference/json-events' }]} />
      </Part>

      <Part id="common-flags" title="The flags you will reach for">
        <p className={styles.sectionLead}>{say('Fourteen of the flags, with their defaults. The CLI reference has every one, with examples and exit codes.')}</p>
        <Table head={['Flag', 'What it does', 'Default']} rows={COMMON_FLAGS} />
        <More links={[{ label: 'CLI reference', to: '/reference/cli' }]} />
      </Part>

      <Part id="on-disk" title="Where macleanup keeps its files">
        <p className={styles.sectionLead}>{say('Everything macleanup writes lives in two places in your home folder. Neither holds a copy of what was deleted, except archives you asked for.')}</p>
        <Table head={['Path', 'What it holds', 'Move it with']} rows={ON_DISK} />
        <More links={[{ label: 'Reports and logs', to: '/reference/reports-and-logs' }, { label: 'Configuration', to: '/reference/configuration' }]} />
      </Part>

      <Part id="glossary" title="Glossary">
        <p className={styles.sectionLead}>{say('The terms these pages use, each in one sense.')}</p>
        <dl className={styles.faq}>
          {GLOSSARY.map((g) => (
            <div key={g.term}><dt>{say(g.term)}</dt><dd><p><Prose text={g.meaning} /></p></dd></div>
          ))}
        </dl>
      </Part>

      <Part id="troubleshooting-map" title="Troubleshooting map">
        <p className={styles.sectionLead}>{say('Find the symptom, then open the page that covers it.')}</p>
        <table tabIndex={0}>
          <thead><tr><th>{say('What you see')}</th><th>{say('Where to look')}</th></tr></thead>
          <tbody>{TROUBLE_MAP.map((row) => <tr key={row.symptom}><td><Prose text={row.symptom} /></td><td><Link to={row.where.to}>{say(row.where.label)}</Link></td></tr>)}</tbody>
        </table>
      </Part>

      <Part id="get-help" title="Getting help">
        <div className={styles.intro}>{HELP_LEAD.map((p) => <p key={p.slice(0, 24)}><Prose text={p} /></p>)}</div>
        <More links={[{ label: 'Troubleshooting', to: '/troubleshooting' }, { label: 'About and contact', to: '/about-the-author' }, { label: 'Report an issue on GitHub', to: 'https://github.com/aoneahsan/macleanup/issues' }]} />
      </Part>
    </>
  );
}

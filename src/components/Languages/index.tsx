import {useRef, type ReactNode, type RefObject} from 'react';
import {useAlternatePageUtils} from '@docusaurus/theme-common/internal';
import {useLocation} from '@docusaurus/router';
import common from '@words/common.json';
import {LANGUAGE, speaker} from '@site/src/words';
import {LANGUAGES} from '@site/src/words/languages';
import {keepLanguage} from './choice';
import styles from './styles.module.css';

const say = speaker(common);
const LIST = 'language-list';

function Globe(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </svg>
  );
}

/** The ten languages, each a link to this same page, so it works by keyboard, in a new tab and for search engines. */
function List({box}: {box: RefObject<HTMLDialogElement | null>}): ReactNode {
  const pages = useAlternatePageUtils();
  const {search, hash} = useLocation();
  return (
    <dialog ref={box} id={LIST} className={styles.list} aria-label={say('Language')} onClick={(event) => { if (event.target === box.current) box.current?.close(); }}>
      <header>
        <p className={styles.title}>{say('Language')}</p>
        <button type="button" className={styles.close} aria-label={say('Close')} onClick={() => box.current?.close()}>✕</button>
      </header>
      <ul>
        {LANGUAGES.map(({code, name, dir}) => (
          <li key={code}>
            <a
              href={`${pages.createUrl({locale: code, fullyQualified: false})}${search}${hash}`}
              lang={code}
              hrefLang={code}
              dir={dir}
              translate="no"
              aria-current={code === LANGUAGE.code ? 'true' : undefined}
              onClick={(event) => {
                void keepLanguage(code);
                if (code === LANGUAGE.code) { event.preventDefault(); box.current?.close(); }
              }}>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </dialog>
  );
}

/** The header's globe. */
export function LanguageGlobe(): ReactNode {
  const box = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={`clean-btn ${styles.globe}`} aria-haspopup="dialog" aria-label={say('Language')} title={say('Language')} onClick={() => box.current?.showModal()}><Globe /></button>
      <List box={box} />
    </>
  );
}

/** The named button under the footer. It opens the header's list, so a page holds the list once. */
export function LanguageButton(): ReactNode {
  const open = () => { (document.getElementById(LIST) as HTMLDialogElement | null)?.showModal(); };
  return (
    <div className={styles.foot}>
      <button type="button" className={styles.named} aria-haspopup="dialog" onClick={open}>
        <Globe />
        {say('Language:')} <bdi translate="no">{LANGUAGE.name}</bdi>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
    </div>
  );
}

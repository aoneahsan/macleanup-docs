import {Fragment, type ReactNode} from 'react';
import i18n from '@generated/i18n';
import {languageOf, sentenceIn, type Words} from './languages';

/** The language this build is in. */
export const LANGUAGE = languageOf(i18n.currentLocale);
const RTL = LANGUAGE.dir === 'rtl';

/** Arrows that point the way the text runs. */
export const AHEAD = RTL ? '←' : '→';
export const BACK = RTL ? '→' : '←';
export const OUT = RTL ? '↖' : '↗';

export type Values = Readonly<Record<string, string | number>>;

/**
 * The lookup for one part of the site (`@words/<part>.json`).
 *
 * @param words - that part's sentences
 * @returns `say`, which gives an English sentence in this build's language
 */
export const speaker = (words: Words) => (sentence: string, values?: Values): string => sentenceIn(words, LANGUAGE.code, sentence, values);

/**
 * A translated sentence with components inside it: `<1>…</1>` is rendered by the first entry of `parts`, and so on, so
 * a language can put its link where its grammar wants it.
 *
 * @param text - the sentence, already translated
 * @param parts - one renderer per numbered tag
 */
export function rich(text: string, parts: readonly ((inside: string) => ReactNode)[]): ReactNode {
  return text.split(/(<\d+>.*?<\/\d+>)/).map((piece, i) => {
    const tag = /^<(\d+)>(.*)<\/\1>$/.exec(piece);
    const part = tag && parts[Number(tag[1]) - 1];
    return <Fragment key={i}>{tag && part ? part(tag[2] ?? '') : piece}</Fragment>;
  });
}

/**
 * A `YYYY-MM-DD` day as this language writes it.
 *
 * @param iso - the day
 * @param month - the month's length
 */
export const day = (iso: string, month: 'short' | 'long' = 'long'): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(LANGUAGE.format, {day: 'numeric', month, year: 'numeric', timeZone: 'UTC'});

/**
 * A page of this site in this build's language, as a full address.
 *
 * @param path - the English path, with both slashes
 */
export const addressOf = (path: string): string => `https://macleanup-docs.aoneahsan.com${LANGUAGE.code === 'en' ? '' : `/${LANGUAGE.code}`}${path}`;

/**
 * A page of the macleanup website in this build's language.
 *
 * @param path - the English path; `/` is the home
 */
export const productPage = (path: string): string =>
  `https://macleanup.aoneahsan.com${LANGUAGE.code === 'en' ? path : `/${LANGUAGE.code}${path === '/' ? '' : path}`}`;

/**
 * The ten languages in their fixed order, each named in its own script: English at `/`, the others at `/<code>/…`.
 * `format` is what Intl uses (Latin digits everywhere, the Gregorian calendar in Arabic and Urdu). `search` is what the
 * search index reads words with; Urdu and the repaired Hindi come from `.yarn/patches/lunr-languages-*.patch`.
 */
export const LANGUAGES = [
  {code: 'en', name: 'English', dir: 'ltr', format: 'en-GB', search: ['en'], face: null},
  {code: 'zh-Hans', name: '简体中文', dir: 'ltr', format: 'zh-Hans-CN', search: ['en', 'zh'], face: 'noto-sans-sc'},
  {code: 'hi', name: 'हिन्दी', dir: 'ltr', format: 'hi-IN-u-nu-latn', search: ['en', 'hi'], face: 'noto-sans-devanagari'},
  {code: 'es', name: 'Español', dir: 'ltr', format: 'es-419', search: ['en', 'es'], face: null},
  {code: 'ar', name: 'العربية', dir: 'rtl', format: 'ar-u-ca-gregory-nu-latn', search: ['en', 'ar'], face: 'noto-sans-arabic'},
  {code: 'fr', name: 'Français', dir: 'ltr', format: 'fr-FR', search: ['en', 'fr'], face: null},
  {code: 'pt-BR', name: 'Português (Brasil)', dir: 'ltr', format: 'pt-BR', search: ['en', 'pt'], face: null},
  {code: 'ru', name: 'Русский', dir: 'ltr', format: 'ru-RU', search: ['en', 'ru'], face: null},
  {code: 'ja', name: '日本語', dir: 'ltr', format: 'ja-JP', search: ['en', 'ja'], face: 'noto-sans-jp'},
  {code: 'ur', name: 'اردو', dir: 'rtl', format: 'ur-PK-u-ca-gregory-nu-latn', search: ['en', 'ur'], face: 'noto-nastaliq-urdu'},
] as const;

export type Language = (typeof LANGUAGES)[number];

/**
 * The language with this code; a code outside the table stops the build.
 *
 * @param code - a locale code from the site configuration
 */
export function languageOf(code: string): Language {
  const found = LANGUAGES.find((language) => language.code === code);
  if (!found) throw new Error(`languages: ${code} is not one of the site's ten`);
  return found;
}

/** English sentence to translation, for one part of the site. The English build's lists are empty. */
export type Words = Readonly<Record<string, string>>;

/** What a sentence with no translation is wrapped in, so the language contract finds it on the built page. */
export const MISSING = ['⟦', '⟧'] as const;

/**
 * Looks a sentence up and fills in its `{name}` values.
 *
 * @param words - the part's sentences in this language
 * @param code - the language being built
 * @param sentence - the English sentence, which is also its key
 * @param values - what each `{name}` stands for
 */
export function sentenceIn(words: Words, code: string, sentence: string, values?: Readonly<Record<string, string | number>>): string {
  const found = code === 'en' ? sentence : words[sentence] ?? `${MISSING[0]}${sentence}${MISSING[1]}`;
  return values ? found.replace(/\{(\w+)\}/g, (slot, name: string) => String(values[name] ?? slot)) : found;
}

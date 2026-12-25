/**
 * Keeps the reader's language as `locale`, the key the website keeps it under. Storage code loads with the choice, never
 * with the page; a browser that blocks storage still follows the link.
 *
 * @param code - the chosen language
 */
export async function keepLanguage(code: string): Promise<void> {
  try {
    const {defineStorage} = await import('strata-storage');
    defineStorage({namespace: 'macleanup-docs', keyPrefix: false, adapters: {localStorage: {}}, defaultStorages: ['localStorage']})
      .setSync('locale', code, {storage: 'localStorage'});
  } catch {
    // Storage is blocked: the address itself carries the language.
  }
}

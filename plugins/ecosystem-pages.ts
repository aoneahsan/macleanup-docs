import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';
import { speakerFor } from './words';

const say = speakerFor('details');

type Roster = { vendored: string; products: { id: string; name: string; os: string }[] };
type Words = { title: string; description: string; intro: string; sections: { q: string; a: string }[] };

const read = <T>(file: string): T => JSON.parse(readFileSync(path.resolve(__dirname, '..', 'src/data', file), 'utf8')) as T;

/** A product's words in the language being built. */
const spoken = ({ title, description, intro, sections }: Words): Words => ({ title: say(title), description: say(description), intro: say(intro), sections: sections.map(({ q, a }) => ({ q: say(q), a: say(a) })) });

/** The roster beside each product's words; the build stops when a product has none, or words have no product. */
export function productPages(): { id: string; name: string; os: string; date: string; words: Words }[] {
  const roster = read<Roster>('ecosystem.json');
  const words = read<Record<string, Words>>('ecosystem-details.json');
  const faults = Object.keys(words).filter((id) => !roster.products.some((p) => p.id === id)).map((id) => `${id}: words, but no product`);
  for (const { id } of roster.products) {
    const w = words[id];
    if (!w) faults.push(`${id}: no words`);
    else if (w.sections.length < 2 || w.description.length > 160) faults.push(`${id}: needs two questions, and a description of 160 characters at most`);
  }
  if (faults.length) throw new Error(`[ecosystem-pages] ${faults.join('; ')}`);
  return roster.products.map(({ id, name, os }) => ({ id, name, os, date: roster.vendored, words: spoken(words[id] as Words) }));
}

/** One page per product at `/ecosystem/<id>/`, each carrying only its own words. */
export default function ecosystemPages(context: LoadContext): Plugin {
  return {
    name: 'ecosystem-pages',
    async contentLoaded({ actions }) {
      for (const { id, words } of productPages()) {
        const file = await actions.createData(`product-${id}.json`, JSON.stringify({ id, ...words }));
        // The alias, never the path createData returns: route modules are written into the client bundle.
        const data = `@generated/${path.relative(context.generatedFilesDir, file).split(path.sep).join('/')}`;
        actions.addRoute({ path: `${context.baseUrl}ecosystem/${id}/`, component: '@site/src/components/EcosystemDetail', exact: true, modules: { page: data } });
      }
    },
  };
}

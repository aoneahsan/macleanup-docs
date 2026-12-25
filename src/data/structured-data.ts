/**
 * The JSON-LD every docs page carries, as one @graph: the person who makes macleanup, Zaions, this
 * documentation site, the product with its real plans, and the public source code.
 *
 * Person and Organization: projects-finalization-record/ecosystem/owner-profile.json (2026-11-27), copied
 * 2026-12-18. Plans: macleanup-website/pricing.html on 2026-12-18 (Free $0; Pro $4 a month or $36 a year;
 * Team $3 a seat a month from 3 seats). Change them here in the same change as the pricing page.
 */

const PERSON_ID = 'https://aoneahsan.com/#person';
const ZAIONS_ID = 'https://zaions.com/#organization';
const PRODUCT = 'https://macleanup.aoneahsan.com';

/**
 * Builds the site-wide graph.
 *
 * @param siteUrl - this docs host, without a trailing slash
 * @param version - the documented CLI version
 * @param language - the language of this build's pages
 * @param description - this documentation's one-sentence description, in that language
 * @returns the JSON-LD object for a `<script type="application/ld+json">` head tag
 */
export function siteGraph(siteUrl: string, version: string, language: string, description: string): Record<string, unknown> {
  const monthly = (price: string, unitText: string) => ({
    '@type': 'UnitPriceSpecification', price, priceCurrency: 'USD', billingDuration: 'P1M', unitText,
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Ahsan Mahmood',
        alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
        url: 'https://aoneahsan.com/',
        jobTitle: 'Founder and developer, Zaions',
        worksFor: { '@id': ZAIONS_ID },
        sameAs: [
          'https://aoneahsan.com',
          'https://zaions.com',
          'https://github.com/aoneahsan',
          'https://www.linkedin.com/in/aoneahsan',
          'https://www.npmjs.com/~aoneahsan',
          'https://www.upwork.com/freelancers/aoneahsan',
          'https://orcid.org/0009-0006-2311-8687',
        ],
      },
      {
        '@type': 'Organization',
        '@id': ZAIONS_ID,
        name: 'Zaions',
        alternateName: ['Zaions products', 'Zaions projects'],
        url: 'https://zaions.com/',
        logo: 'https://zaions.com/assets/logos/zaions-mark.png',
        founder: { '@id': PERSON_ID },
        sameAs: ['https://zaions.com', 'https://github.com/aoneahsan'],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'macleanup documentation',
        url: `${siteUrl}/`,
        inLanguage: language,
        description,
        author: { '@id': PERSON_ID },
        publisher: { '@id': ZAIONS_ID },
        about: { '@id': `${PRODUCT}/#app` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${PRODUCT}/#app`,
        name: 'macleanup',
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'Disk cleanup',
        operatingSystem: 'macOS 11 or later',
        softwareVersion: version,
        url: `${PRODUCT}/`,
        downloadUrl: `${PRODUCT}/download`,
        installUrl: 'https://www.npmjs.com/package/macleanup',
        image: `${PRODUCT}/assets/social-card.png`,
        license: 'https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md',
        isAccessibleForFree: true,
        author: { '@id': PERSON_ID },
        publisher: { '@id': ZAIONS_ID },
        offers: [
          { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD', url: `${PRODUCT}/pricing` },
          { '@type': 'Offer', name: 'Pro', price: '4', priceCurrency: 'USD', url: `${PRODUCT}/pricing`, priceSpecification: monthly('4', 'month') },
          {
            '@type': 'Offer', name: 'Pro, yearly', price: '36', priceCurrency: 'USD', url: `${PRODUCT}/pricing`,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: '36', priceCurrency: 'USD', billingDuration: 'P1Y', unitText: 'year' },
          },
          {
            '@type': 'Offer', name: 'Team', price: '3', priceCurrency: 'USD', url: `${PRODUCT}/pricing`,
            eligibleQuantity: { '@type': 'QuantitativeValue', minValue: 3, unitText: 'seat' }, priceSpecification: monthly('3', 'seat a month'),
          },
        ],
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'macleanup',
        codeRepository: 'https://github.com/aoneahsan/macleanup',
        programmingLanguage: 'Shell',
        runtimePlatform: 'macOS 11+, bash 3.2+',
        license: 'https://opensource.org/licenses/MIT',
        author: { '@id': PERSON_ID },
        targetProduct: { '@id': `${PRODUCT}/#app` },
      },
    ],
  };
}

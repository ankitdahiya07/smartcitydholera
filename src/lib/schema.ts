import { site, phoneIsPlaceholder } from '@/config/site';

const abs = (p: string) => new URL(p, site.url).toString();
const isSet = (v?: string | null) => !!v && !v.includes('PLACEHOLDER');

const sameAs = () => Object.values(site.social).filter(Boolean);

/** Organisation / RealEstateAgent — only emits fields that are verified (no placeholders in schema). */
export function organizationSchema() {
  const a = site.address;
  const hasAddress = isSet(a.street) && isSet(a.postalCode);
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': `${site.url}/#organization`,
    name: site.name,
    ...(isSet(site.legalName) && { legalName: site.legalName }),
    url: site.url,
    logo: abs('/favicon.svg'),
    image: abs(site.ogImage),
    description: site.description,
    email: site.contact.email,
    ...(!phoneIsPlaceholder && { telephone: site.contact.phoneE164 }),
    ...(hasAddress && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.city,
        addressRegion: a.region,
        postalCode: a.postalCode,
        addressCountry: a.country,
      },
    }),
    areaServed: { '@type': 'Place', name: 'Dholera, Gujarat, India' },
    ...(sameAs().length && { sameAs: sameAs() }),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: site.language,
    publisher: { '@id': `${site.url}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.href),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(a: {
  title: string;
  description: string;
  href: string;
  published: Date;
  updated?: Date;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: abs(a.href),
    datePublished: a.published.toISOString(),
    dateModified: (a.updated ?? a.published).toISOString(),
    image: abs(site.ogImage),
    inLanguage: site.language,
    author: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
  };
}

/** Project page: describes the page and the place. Deliberately omits price/offers — none are verified. */
export function projectSchema(p: {
  name: string;
  description: string;
  href: string;
  area: string;
  lat: number | null;
  lng: number | null;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${abs(p.href)}#webpage`,
    url: abs(p.href),
    name: p.name,
    description: p.description,
    isPartOf: { '@id': `${site.url}/#website` },
    about: {
      '@type': 'Place',
      name: p.name,
      address: { '@type': 'PostalAddress', addressRegion: 'Gujarat', addressCountry: 'IN', addressLocality: p.area },
      ...(p.lat != null &&
        p.lng != null && { geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lng } }),
    },
  };
}

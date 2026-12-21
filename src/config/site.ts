/**
 * Central site & business configuration.
 * ---------------------------------------------------------------------------
 * Edit ONLY this file to change contact details, WhatsApp number, business
 * identity and default messages. Every page, component, schema and the footer
 * reads from here.
 *
 * Values marked `PLACEHOLDER` MUST be replaced with verified details before
 * going live. A build-time warning lists any that are still unset.
 */

export const PLACEHOLDER = 'PLACEHOLDER';

export const site = {
  name: 'Smart City Dholera',
  legalName: 'PLACEHOLDER — registered business / firm name',
  domain: 'smartcitydholera.in',
  url: 'https://smartcitydholera.in',
  tagline: 'Invest inside Dholera, India’s first greenfield smart city.',
  description:
    'Invest inside Dholera, Gujarat. Compare projects by GAP Group, Seksaria Group, Gohil Developers, SmartHomes and 7 Oak, request brochures, verify RERA details and book a guided site visit.',
  locale: 'en_IN',
  language: 'en-IN',
  themeColor: '#0b1f3a',
  /** Default social share image (1200x630). Regenerate with `npm run og`. */
  ogImage: '/og-default.png',

  contact: {
    /** Digits only, with country code, no "+" or spaces. e.g. 919876543210 */
    whatsappNumber: '919811462782',
    /** Human-readable phone, shown on the site. */
    phoneDisplay: '+91 98114 62782',
    /** Dialable phone in E.164 format, used for tel: links and schema. */
    phoneE164: '+919811462782',
    /** Primary email: shown first, used in schema. */
    email: 'pradeep84pandit@gmail.com',
    /** Secondary email: shown alongside the primary; mailto: links address both. */
    emailSecondary: 'pradeep84prajapati@gmail.com',
    hours: 'Mon–Sat, 10:00 AM – 7:00 PM IST', // PLACEHOLDER — confirm office hours
  },

  address: {
    street: 'PLACEHOLDER — office address',
    locality: 'PLACEHOLDER',
    city: 'Ahmedabad',
    region: 'Gujarat',
    postalCode: 'PLACEHOLDER',
    country: 'IN',
  },

  /** Verified registrations for the business itself (agent / developer). */
  registrations: {
    /** Gujarat RERA agent registration number, if the business holds one. */
    reraAgentNumber: null as string | null, // PLACEHOLDER — leave null until verified
    gstin: null as string | null, // optional
  },

  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    linkedin: '',
  },

  /** Approximate map centre for Dholera SIR. Replace with project-level coordinates when verified. */
  mapCentre: { lat: 22.2486, lng: 72.1906, query: 'Dholera SIR, Gujarat, India' },

  /** Official verification portals referenced across the site. */
  officialLinks: {
    gujrera: 'https://gujrera.gujarat.gov.in',
  },

  /** Date the factual "About Dholera" content was last reviewed. Update when you re-verify. */
  contentReviewed: '2026-12-18',
} as const;

export type Site = typeof site;

/** True while the phone / WhatsApp number is still the dummy value. */
export const phoneIsPlaceholder = [site.contact.whatsappNumber, site.contact.phoneE164].some((n) =>
  /^\+?91(0{10})$/.test(String(n)),
);

/** True while any business-detail placeholder (phone, legal name, address) is still in place. */
export const contactIsPlaceholder =
  phoneIsPlaceholder ||
  site.legalName.includes(PLACEHOLDER) ||
  site.address.street.includes(PLACEHOLDER);

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Dholera', href: '/about-dholera/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'FAQs', href: '/faqs/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const legalNav = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
] as const;

/** Default pre-filled WhatsApp messages. {project} is replaced where relevant. */
export const messages = {
  general:
    'Hello, I found Smart City Dholera online and would like more information about Dholera property options.',
  siteVisit:
    'Hello, I would like to schedule a site visit in Dholera. Please share available dates and the process.',
  brochure: 'Hello, please share the brochure and verified project details for {project}.',
  project:
    'Hello, I am interested in {project} in Dholera. Please share the brochure, RERA details and available options.',
  projectSiteVisit:
    'Hello, I would like to book a site visit for {project} in Dholera. Please share available dates and the process.',
} as const;

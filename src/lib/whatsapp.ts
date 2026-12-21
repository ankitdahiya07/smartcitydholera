import { site, messages } from '@/config/site';

/** Build a wa.me URL with a pre-filled message. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const fill = (template: string, projectName?: string) =>
  template.replace('{project}', projectName ?? 'your Dholera projects');

export const generalMessage = () => messages.general;
export const siteVisitMessage = (projectName?: string) =>
  projectName ? fill(messages.projectSiteVisit, projectName) : messages.siteVisit;
export const projectMessage = (projectName: string) => fill(messages.project, projectName);
export const brochureMessage = (projectName: string) => fill(messages.brochure, projectName);

export const telUrl = () => `tel:${site.contact.phoneE164}`;
/** mailto: addressed to both configured mailboxes. */
export const mailUrl = (subject = 'Dholera property enquiry', body = '') =>
  `mailto:${[site.contact.email, site.contact.emailSecondary].filter(Boolean).join(',')}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ''
  }`;

export const mapsSearchUrl = (query: string, lat?: number | null, lng?: number | null) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    lat != null && lng != null ? `${lat},${lng}` : query,
  )}`;

export const mapsEmbedUrl = (query: string, lat?: number | null, lng?: number | null) =>
  `https://www.google.com/maps?q=${encodeURIComponent(
    lat != null && lng != null ? `${lat},${lng}` : query,
  )}&z=11&output=embed`;

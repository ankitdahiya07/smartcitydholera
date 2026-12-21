import fs from 'node:fs';
import path from 'node:path';
import raw from '@/data/projects.json';
import { contactIsPlaceholder } from '@/config/site';

export interface Project {
  slug: string;
  name: string;
  developer?: string | null;
  category: string;
  status?: string | null;
  amenities?: string[];
  nearby?: { place: string; distance: string }[];
  /** Shown on the detail page — where the data came from and its verification status. */
  sourceNote?: string | null;
  placeholder: boolean;
  featured: boolean;
  tagline: string;
  summary: string;
  description: string[];
  highlights: string[];
  specs: { label: string; value: string | null }[];
  price: string | null;
  location: { area: string; lat: number | null; lng: number | null; mapQuery: string };
  rera: { registrationNumber: string | null; authority: string; status: string };
  /** Path under /public, e.g. "/brochures/project-a.pdf". null = request via WhatsApp. */
  brochure: string | null;
}

export interface Developer { name: string; summary: string; projects: string[] }

const projects = raw.projects as Project[];
const developers = raw.developers as Developer[];

// ---- Build-time validation: fail fast on bad data, warn on placeholders. ----
const seen = new Set<string>();
for (const p of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) {
    throw new Error(`[projects.json] Invalid slug "${p.slug}" (use lowercase-hyphenated).`);
  }
  if (seen.has(p.slug)) throw new Error(`[projects.json] Duplicate slug "${p.slug}".`);
  seen.add(p.slug);
  if (p.brochure) {
    const file = path.join(process.cwd(), 'public', p.brochure);
    if (!fs.existsSync(file)) {
      throw new Error(`[projects.json] Brochure for "${p.slug}" not found at public${p.brochure}`);
    }
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __placeholderWarned: boolean | undefined;
}
if (!globalThis.__placeholderWarned) {
  globalThis.__placeholderWarned = true;
  const n = projects.filter((p) => p.placeholder).length;
  if (n) console.warn(`\n⚠  ${n} project(s) in src/data/projects.json are still placeholders (noindex, excluded from sitemap).`);
  if (contactIsPlaceholder) console.warn('⚠  Business details (legal name / address) in src/config/site.ts are still placeholders.\n');
}

for (const d of developers) {
  for (const s of d.projects) {
    if (!seen.has(s)) throw new Error(`[projects.json] Developer "${d.name}" references unknown project "${s}".`);
  }
}

export const getProjects = (): Project[] => projects;
export const getDevelopers = (): Developer[] => developers;
export const getFeaturedProjects = (): Project[] => projects.filter((p) => p.featured);
export const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);
export const getCategories = (): string[] => [...new Set(projects.map((p) => p.category))];

export const priceLabel = (p: Project): string => p.price ?? 'Price on request';
export const reraLabel = (p: Project): string =>
  p.rera.registrationNumber ?? 'Registration number to be verified';

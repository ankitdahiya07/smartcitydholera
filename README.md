# Smart City Dholera — smartcitydholera.in

A fast, static promotional website for Dholera property investment. Its theme is **"Invest inside Dholera"**.
It promotes projects in Dholera by five developers: **GAP Group, Seksaria Group, Gohil Developers, SmartHomes Infrastructure and 7 Oak Developers**.
**Astro (static output) · Tailwind CSS v4 · TypeScript · Cloudflare Workers static assets · GitHub Actions.**
No database, no paid APIs, no UI framework. The only production dependencies are Astro, its sitemap integration, Tailwind and a self-hosted Playfair Display font. Wrangler and the Astro type-checker are dev-only.

> **Before launch:** the phone/WhatsApp number (+91 98114 62782) and both emails are set. Still to fill in: business
> legal name, office address, office hours, RERA numbers, prices and brochures. Project facts are summarised from each
> developer's public website and are marked "as stated by the developer". See [Launch checklist](#launch-checklist).

---

## Quick start

Requires **Node.js ≥ 22.23.4** (see `engines` in `package.json`).

```bash
npm install
npm run dev        # http://localhost:4321 with hot reload
npm run check      # TypeScript + Astro diagnostics
npm run build      # static site -> dist/
npm run preview    # serve the production build locally
npm run cf:dev     # build + run through Cloudflare's runtime locally (honours _headers, 404 handling)
npm run deploy     # build + deploy to Cloudflare (needs `wrangler login` or API token)
npm run og         # regenerate public/og-default.png and apple-touch-icon.png
```

Copy `.env.example` to `.env` to enable analytics locally (optional).

## Project structure

```
src/
  config/site.ts        # ★ ALL business details: phone, WhatsApp, email, address, nav, WhatsApp messages
  data/projects.json    # ★ ALL property data (single source of truth)
  data/faqs.ts          # FAQ content (feeds /faqs and FAQPage schema)
  content/blog/*.md     # blog posts (Astro content collection, schema in src/content.config.ts)
  components/           # reusable UI: Header, Footer, ProjectCard, ContactButton, EnquiryForm, MapEmbed, ...
  layouts/BaseLayout.astro
  lib/                  # projects loader + validation, WhatsApp/tel/mail/map URL builders, JSON-LD builders
  pages/                # index, about-dholera, projects/, faqs, blog/, contact, privacy-policy, disclaimer, 404, robots.txt
  scripts/analytics.ts  # GA4 + consent + declarative lead-event tracking
  styles/global.css     # Tailwind v4 theme tokens (navy / gold) + component classes
  assets/projects/      # drop optimised project photos here (see below)
public/
  _headers              # Cloudflare security + cache headers
  brochures/            # PDF brochures
  favicon.svg, og-default.png, apple-touch-icon.png
wrangler.jsonc          # Cloudflare Workers static-assets configuration
.github/workflows/deploy.yml
```

## Managing content

### Contact details, WhatsApp, business identity — `src/config/site.ts`

Change the number once and it updates the header, footer, floating button, every CTA, the contact page and structured data.

| Field | Notes |
| --- | --- |
| `contact.whatsappNumber` | Digits only with country code, e.g. `919876543210` |
| `contact.phoneDisplay` / `phoneE164` | Display text / `tel:` format |
| `contact.email`, `contact.emailSecondary` | Both are shown in the footer and Contact page; every `mailto:` link is addressed to both |
| `contact.hours` | Placeholder — confirm |
| `legalName`, `address.*` | Placeholder values are hidden from the UI and omitted from schema until replaced |
| `registrations.reraAgentNumber` | Leave `null` until verified on the Gujarat RERA portal |
| `messages.*` | Pre-filled WhatsApp texts; `{project}` is replaced with the project name |

The build prints a warning while placeholders remain.

### Projects — `src/data/projects.json`

Each entry produces a card, a detail page (`/projects/<slug>/`), a footer link, a form option and JSON-LD.
**The order of the `projects` array is the display order.** The first `featured` project is the homepage spotlight.

The current 12 projects, in display order:

| Developer | Projects |
| --- | --- |
| GAP Group | Aakar (studio apartments), Akhilam (integrated township, not yet open for sale) |
| Seksaria Group | Shantiban Skylar, Shantiban Dreams, Seksaria Corporate Hotel |
| Gohil Developers | Diamond City 7, Crown Residency |
| SmartHomes Infrastructure | Dholera Forest Estate, Dholera Expressway City V |
| 7 Oak Developers | 7 Oak Super City, 7 Oak Shangri-La, 7 Oak Gateway |

- `developers` (top of the file): name, one-line summary and the project slugs for the homepage "Inside Dholera developers" cards. The build fails if a slug doesn't exist.
- `status` is shown as a badge on cards and detail pages. `featured: true` puts the project on the homepage.
- `specs` with the label `Configuration` (or, failing that, `Plot sizes`) is shown on the card.
- `sourceNote` is shown on the detail page and says where the facts came from.

- `null` values render as **"On request" / "Price on request" / "To be verified"** — never as made-up data.
- `rera.registrationNumber` — add only after verifying it on <https://gujrera.gujarat.gov.in>.
- `brochure` — set to `/brochures/<file>.pdf` (file in `public/brochures/`) for a direct download. If `null`, the button becomes **Request brochure** (WhatsApp). The build **fails** if a listed brochure file is missing.
- `location.lat` / `lng` — add verified coordinates for an exact map point; otherwise the map shows the general Dholera area.
- `placeholder: true` — shows a "Sample listing" badge, sets `noindex` and keeps the page out of `sitemap.xml`. **Remove this flag (or set `false`) once a project's details are verified** so it can be indexed.
- To add a project, copy an entry, give it a unique lowercase-hyphenated `slug`, and rebuild.

### Project images (optimised automatically)

Put photos you have the rights to use in `src/assets/projects/<slug>.jpg` (also `.png`, `.webp`, `.avif`).
`ProjectCover` serves them through Astro's image pipeline (responsive `srcset`, modern formats, width/height, lazy loading; the detail-page cover is `eager`/high priority for LCP). Without a file, an original generated illustration is shown — no stock or third-party imagery is bundled.

### Blog — `src/content/blog/*.md`

Frontmatter: `title` (≤70 chars), `description` (50–165 chars), `published`, optional `updated`, `readingMinutes`, `draft`. The build validates this schema. Posts get `Article` and `BreadcrumbList` structured data automatically.

### Theme: "Invest inside Dholera"

The theme wording lives in a few places. Change it together if you rework it:

- `src/config/site.ts`: `tagline` and `description` (used in meta tags).
- `src/pages/index.astro`: the hero, the ticker, the "Inside Dholera message" and its `pillars`, and the section headings.
- `src/components/Logo.astro`: the subtitle. `src/components/Header.astro`: the top bar. `src/components/CtaBand.astro`: the default banner.
- `scripts/generate-og.mjs`: the share image. Run `npm run og` after editing it.

Keep the line saying growth is not guaranteed. Advertising promised returns can breach RERA and consumer-protection rules.

### Factual content

The About, FAQ and blog text is deliberately cautious (planned vs. completed, "verify with the authority"). It was written from general public knowledge and **must be re-verified** against official sources (DSIRDA, Gujarat RERA, Government of Gujarat) before launch; update `site.contentReviewed` afterwards.

## Lead generation & WhatsApp

- **Floating WhatsApp button** on every page; on project pages it opens a *project-specific* pre-filled message.
- **Book site visit** buttons use a site-visit message (project-specific on project pages).
- **Enquiry form** (Contact page and each project page) builds a WhatsApp message from the fields. No backend; nothing is stored.
- Direct `tel:` and `mailto:` links throughout; brochure download / request on every project.
- **Google Maps**: key-less embed that loads only when the visitor clicks *Load interactive map* (keeps Google code out of the initial load), plus an *Open in Google Maps* link.

## Analytics (Google Analytics 4)

1. Create a GA4 property and copy the Measurement ID (`G-XXXXXXXXXX`).
2. Set `PUBLIC_GA_MEASUREMENT_ID` (locally in `.env`; in GitHub as a repository **variable**, see below).
3. Leave it empty to disable analytics entirely.

`gtag.js` is only downloaded **after the visitor accepts** the consent banner (Consent Mode defaults to denied; IP anonymisation on, ad personalisation off).

Any element with `data-track` is tracked on click — no extra code:

| Event | Fired by |
| --- | --- |
| `whatsapp_click`, `phone_click`, `email_click` | Contact buttons/links (params: `location`, `project`, `intent`) |
| `enquiry_form_submit` | Enquiry form submit |
| `brochure_download` | Brochure PDF download |
| `map_load`, `map_click`, `rera_verify_click` | Map and RERA links |
| `generate_lead` | Sent in addition for every lead event above (`lead_source` = original event) |

Mark `generate_lead` as a **key event** in GA4 (Admin → Events). `intent = site_visit` identifies site-visit requests.

## SEO & performance

- Unique `<title>`/description, **canonical URLs**, Open Graph + Twitter cards, `robots` meta per page.
- `sitemap-index.xml` + `sitemap-0.xml` (auto-generated; excludes 404 and placeholder projects) and `robots.txt` pointing to it.
- JSON-LD: `RealEstateAgent` + `WebSite` (home), `BreadcrumbList` (all inner pages), `FAQPage`, `Article`, `ItemList`, `ContactPage`, project `WebPage`/`Place`. **No fake `Offer`, price, rating or review markup.** Placeholder values are never emitted.
- Core Web Vitals: zero-JS-framework static HTML, one self-hosted variable font for headings (Playfair Display; body uses the system font stack), inline SVG art, Astro `<Image>` for photos, `content-visibility` on below-the-fold sections, third-party code (GA, Maps) deferred behind user consent/clicks, hashed immutable asset caching.
- Accessibility: skip link, semantic landmarks, visible focus rings, ≥44px touch targets, `aria-current`/`aria-expanded`, labelled form fields with inline errors, native `<details>` FAQs, `prefers-reduced-motion`, AA colour contrast for text.
- Security headers + CSP in `public/_headers`. If you add other third-party scripts or embeds, extend the CSP there.

## Deployment

### One-time Cloudflare setup

1. Create a free Cloudflare account and add the `smartcitydholera.in` zone (or use the Workers dashboard).
2. Create an **API token**: *My Profile → API Tokens → Create Token → "Edit Cloudflare Workers" template*. Note your **Account ID** (Workers & Pages overview).
3. (First deploy only) run locally: `npx wrangler login` then `npm run deploy`. This creates the `smartcitydholera` Worker serving `dist/`.
4. Attach the domain: Worker → *Settings → Domains & Routes → Add → Custom domain* for `smartcitydholera.in` and `www.smartcitydholera.in`  
   (or uncomment `routes` in `wrangler.jsonc`). Add a redirect rule `www → apex` in Cloudflare *Rules → Redirect Rules* so only one hostname is indexable.

`wrangler.jsonc` uses Workers **static assets** (`directory: ./dist`, `not_found_handling: 404-page`, `html_handling: auto-trailing-slash`). No Worker code is required.

### GitHub → Cloudflare automatic deployment

Repository: <https://github.com/ankitdahiya07/smartcitydholera> (branch `main`).

**Pushing from a zip:** on a machine that can push to GitHub, clone the repository, copy the zip's contents over it and push:

```bash
git clone https://github.com/ankitdahiya07/smartcitydholera.git
cd smartcitydholera
# extract smartcitydholera.zip into this folder and allow it to overwrite README.md
git add -A
git commit -m "Smart City Dholera website"
git push origin main
```

Never commit `node_modules/`, `dist/`, `.astro/` or `.env`; `.gitignore` already excludes them.

In the GitHub repo → **Settings → Secrets and variables → Actions**:

| Type | Name | Value |
| --- | --- | --- |
| Secret | `CLOUDFLARE_API_TOKEN` | API token from above |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| Variable | `PUBLIC_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` (optional) |

`.github/workflows/deploy.yml` then, on every push to `main`: installs, type-checks, builds and deploys with Wrangler. Pull requests are built and checked but **not** deployed.

*Alternative:* skip the workflow and use Cloudflare **Workers Builds** (Worker → Settings → Builds → connect GitHub repo; build command `npm run build`, deploy command `npx wrangler deploy`). Use one approach, not both — delete the workflow if you choose Workers Builds.

## Launch checklist

- [x] WhatsApp/phone number and both email addresses set in `src/config/site.ts`.
- [ ] Fill in the remaining placeholders in `src/config/site.ts`: legal name, office address, office hours, and the RERA agent number if you hold one.
- [ ] For each project in `src/data/projects.json`, verify the RERA number on the Gujarat RERA portal before adding it. Add brochure PDFs, and add prices only from a current written price list.
- [ ] Add project photos to `src/assets/projects/<slug>.jpg`, using only official images the developers have allowed you to use.
- [ ] Re-verify About/FAQ/blog facts against official sources.
- [ ] Have a lawyer review **Privacy Policy** and **Disclaimer** (templates written to match how the site works; not legal advice). Update dates in those pages.
- [ ] Set the GA4 ID; test events in GA4 DebugView.
- [ ] Add the domain to Google Search Console and submit `https://smartcitydholera.in/sitemap-index.xml`.
- [ ] Optionally add real social profile URLs in `site.social` (emitted as `sameAs`).
- [ ] Run `npm run check && npm run build` and review the build warnings.

## Compliance notes

The site never states approvals, prices, testimonials, ratings or investment returns that aren't in the data file, and it carries a visible disclaimer that it is not an official government website. Keep it that way: advertising of real estate in India is subject to RERA and consumer-protection rules, and every claim you add should be backed by a document you hold.

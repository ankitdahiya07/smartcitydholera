/**
 * Lead-generation analytics.
 *
 * Declarative usage — add attributes to any link/button:
 *   data-track="whatsapp_click | phone_click | email_click | brochure_download | map_click | ..."
 *   data-track-location="header | hero | project_detail | ..."
 *   data-track-project="<project slug>"        (optional)
 *   data-track-intent="enquiry | site_visit | brochure"   (optional)
 *
 * Every tracked click sends the named event; contact events (WhatsApp / phone / email / form / brochure)
 * additionally send GA4's recommended `generate_lead` event so it can be marked as a key event.
 */

type Params = Record<string, string | number | undefined>;
type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: GtagFn;
    trackLead: (event: string, params?: Params) => void;
  }
}

const CONSENT_KEY = 'sc_analytics_consent';
const LEAD_EVENTS = new Set(['whatsapp_click', 'phone_click', 'email_click', 'enquiry_form_submit', 'brochure_download']);

const root = document.getElementById('analytics-root');
const gaId = root?.dataset.gaId ?? '';

window.dataLayer = window.dataLayer || [];
window.gtag =
  window.gtag ||
  function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };

const readConsent = (): 'granted' | 'denied' | null => {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
};

let loaded = false;
function loadGa() {
  if (loaded || !gaId) return;
  loaded = true;
  window.gtag('consent', 'update', { analytics_storage: 'granted' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(s);
  window.gtag('js', new Date());
  window.gtag('config', gaId, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
}

if (gaId) {
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  const banner = document.getElementById('consent-banner');
  const consent = readConsent();
  if (consent === 'granted') loadGa();
  else if (consent === null && banner) {
    banner.classList.remove('hidden');
    const done = (value: 'granted' | 'denied') => {
      try {
        localStorage.setItem(CONSENT_KEY, value);
      } catch {
        /* storage unavailable — choice applies to this page only */
      }
      banner.classList.add('hidden');
      if (value === 'granted') loadGa();
    };
    document.getElementById('consent-accept')?.addEventListener('click', () => done('granted'));
    document.getElementById('consent-decline')?.addEventListener('click', () => done('denied'));
  }
}

/** Send an event (no-op for GA until consent is granted; always mirrored to dataLayer for GTM-style debugging). */
window.trackLead = (event, params = {}) => {
  const payload: Params = { page_path: location.pathname, ...params };
  window.gtag('event', event, payload);
  if (LEAD_EVENTS.has(event)) {
    window.gtag('event', 'generate_lead', { lead_source: event, ...payload });
  }
};

document.addEventListener(
  'click',
  (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (!el) return;
    const d = el.dataset;
    window.trackLead(d.track as string, {
      location: d.trackLocation,
      project: d.trackProject || undefined,
      intent: d.trackIntent || undefined,
      link_url: (el as HTMLAnchorElement).href,
    });
  },
  { capture: true },
);

export {};

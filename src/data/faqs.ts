/**
 * FAQ content. Answers are deliberately factual and cautious: no price, return or approval claims.
 * Review with your legal adviser and re-verify public facts periodically.
 */
export interface Faq { q: string; a: string; featured?: boolean }

export const faqs: Faq[] = [
  {
    q: 'What is Dholera SIR?',
    a: 'Dholera Special Investment Region (SIR) is a government-notified planned region in Gujarat, developed under the Gujarat Special Investment Region Act, 2009 and linked to the Delhi–Mumbai Industrial Corridor (DMIC) programme. It is planned as a greenfield smart city and industrial region.',
    featured: true,
  },
  {
    q: 'Where is Dholera located?',
    a: 'Dholera is in Dholera taluka of Ahmedabad district, Gujarat, roughly 100 km from the city of Ahmedabad. Distances and travel times change as roads are completed, so confirm current routes before you travel.',
    featured: true,
  },
  {
    q: 'Is Smart City Dholera an official government website?',
    a: 'No. This is an independent promotional website that shares information and arranges site visits. It is not operated by the Government of Gujarat or the Dholera Special Investment Region Development Authority (DSIRDA). Always verify official information with the authority.',
    featured: true,
  },
  {
    q: 'How do I verify a project\'s RERA registration?',
    a: 'Ask for the project\'s Gujarat RERA registration number, then search for it on the official Gujarat RERA portal (gujrera.gujarat.gov.in). Check that the promoter name, project name, location and validity dates match the documents you are shown. We publish a RERA number on this site only after verifying it.',
    featured: true,
  },
  {
    q: 'Which documents should I review before buying a plot?',
    a: 'Typically: the RERA registration certificate (where applicable), title documents and the chain of ownership, land revenue records such as the 7/12 extract, the approved layout or town-planning scheme details, permissions and approvals from the competent authority, and an encumbrance check. Have a qualified property lawyer review them before you commit.',
    featured: true,
  },
  {
    q: 'Do you guarantee returns or appreciation?',
    a: 'No. We do not promise or guarantee any return, price appreciation or rental income. Property values can rise or fall, and timelines for planned infrastructure can change. Please make decisions based on your own research and professional advice.',
    featured: true,
  },
  {
    q: 'Are prices listed on the website?',
    a: 'Prices are shown only when they are verified and current. Otherwise a project shows "Price on request". Prices and availability change, so we confirm them in writing when you enquire.',
  },
  {
    q: 'How do I book a site visit?',
    a: 'Use any "Book a site visit" button to open WhatsApp with a ready message, or fill in the enquiry form on the Contact page. You can also call or email us. We will confirm the date, meeting point and the documents available to review.',
  },
  {
    q: 'What information will I receive when I enquire?',
    a: 'For each project we can share the brochure, the RERA registration number and status, a list of available documents and the available site-visit dates. If something is not yet verified, we will tell you so.',
  },
  {
    q: 'Can NRIs or foreign nationals buy property in Dholera?',
    a: 'Rules on property purchase by non-resident Indians and foreign nationals depend on the type of property and current regulations, and they can change. Please consult a qualified legal or financial adviser for your situation.',
  },
  {
    q: 'Do you store the details I enter on the enquiry form?',
    a: 'No. The form does not send data to a database. It opens WhatsApp with your message pre-filled, so your details go directly to us only if you press send in WhatsApp. See the Privacy Policy for details.',
  },
];

export const featuredFaqs = faqs.filter((f) => f.featured);

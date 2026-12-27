export const SITE_URL = 'https://timecalculatorabid.vercel.app';
export const SITE_NAME = 'Time Calculator';
export const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';
export const HISTORY_STORAGE_KEY = 'tc_history_v1';
export const CONSENT_STORAGE_KEY = 'tc_cookie_consent_v1';

export interface RouteMeta {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}

export const HOME_FAQS = [
  {
    q: 'How do I calculate the duration between 09:00 and 17:30?',
    a: 'Subtract the start time from the end time: 17:30 minus 09:00 equals 8 hours and 30 minutes. To convert that duration to decimal hours for payroll or invoicing, divide 30 minutes by 60 (0.5) and add 8 to get 8.5 decimal hours.',
  },
  {
    q: 'Does this time calculator handle overnight shifts past midnight?',
    a: 'Yes. In the Duration mode, when end time is earlier than start time (for example, 22:00 to 06:00), the calculator automatically assumes the shift crosses midnight and computes 8 hours. For multi-day spans, turn on the optional dates toggle.',
  },
  {
    q: 'How do I add 1:45 and 2:30 together correctly?',
    a: 'Add hours and minutes separately: 1 + 2 = 3 hours and 45 + 30 = 75 minutes. Since 60 minutes make 1 hour, carry 60 minutes over to get 4 hours and 15 minutes (4:15). The Multiple Entries mode handles carrying automatically.',
  },
  {
    q: 'How are decimal hours calculated for timesheets?',
    a: 'Divide your remaining minutes by 60 and seconds by 3600, then add them to whole hours. For instance, 15 minutes equals 0.25 hours, 30 minutes equals 0.50 hours, and 45 minutes equals 0.75 hours.',
  },
  {
    q: 'Can I deduct unpaid lunch breaks and calculate pay?',
    a: 'Yes. Switch to the Timesheet mode, enter your work segments, set your unpaid break minutes, and enter an hourly rate. The calculator subtracts the break before computing total billable decimal hours and estimated pay, with an optional 1.5x overtime threshold.',
  },
  {
    q: 'Is any time data I enter sent to a server?',
    a: 'No. Every calculation runs completely in your browser with JavaScript. Optional calculation history and your cookie banner preference are saved locally in your browser via localStorage and never leave your device.',
  },
  {
    q: 'Why does the calculator use exact integer seconds internally?',
    a: 'Floating-point math can introduce tiny rounding errors such as 0.29999999999999999 when adding times repeatedly. Converting inputs to whole seconds guarantees exact carryover for minutes, hours, and days.',
  },
  {
    q: 'How many seconds are in a day and a week?',
    a: 'One standard solar day contains 86,400 seconds (24 × 60 × 60). One week contains 604,800 seconds (7 × 86,400). Use the Unit Converter mode to convert between seconds, minutes, hours, days, weeks, and decimal hours.',
  },
];

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Time Calculator',
        url: `${SITE_URL}/`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        description:
          'Free online time calculator to compute durations between times, add or subtract hours and minutes, total timesheets with break deductions and pay estimates, and convert time units.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'Duration between two times with overnight handling and optional dates',
          'Add or subtract days, hours, minutes, and seconds from any start time',
          'Multi-entry timesheet total with break deduction, hourly rate, and overtime estimate',
          'Bidirectional time unit converter and decimal hours to H:M:S converter',
          'Local calculation history stored in localStorage',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function applyRouteMeta(meta: RouteMeta): void {
  const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  document.title = meta.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:type"]', 'property', 'og:type', meta.type || 'website');
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
  setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  if (meta.jsonLd) {
    let script = document.getElementById('route-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'route-jsonld';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(meta.jsonLd);
  }
}

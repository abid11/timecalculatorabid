import { useEffect } from 'react';
import { Mail } from 'lucide-react';
import { applyRouteMeta, CONTACT_EMAIL, SITE_URL } from '../lib/seo';
import { Link } from '../components/Link';
import { CopyButton } from '../components/CopyButton';

export function ContactPage() {
  useEffect(() => {
    applyRouteMeta({
      title: 'Contact Time Calculator — Questions & Bug Reports',
      description:
        'Contact Time Calculator by email to report a bug, suggest a conversion preset, or ask a question about our free time math tools and guides.',
      path: '/contact',
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ContactPage',
            name: 'Contact Time Calculator',
            url: `${SITE_URL}/contact`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
            ],
          },
        ],
      },
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6">
        <Link to="/" className="hover:text-blue-700 hover:underline">Home</Link>
        <span className="mx-1.5" aria-hidden="true">/</span>
        <span className="text-slate-700 font-medium">Contact</span>
      </nav>

      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6 text-slate-700 leading-relaxed">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Contact
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Have a feature idea, spotted an edge case in a calculation, or found a typo in one of our guides? Send us an email directly.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Email</p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Time%20Calculator%20Feedback`}
              className="text-base sm:text-lg font-mono font-semibold text-blue-700 hover:text-blue-800 hover:underline break-all"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <CopyButton text={CONTACT_EMAIL} label="Copy email" />
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Time%20Calculator%20Feedback`}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap min-h-[36px]"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>
        </div>

        <div className="pt-2 space-y-3 text-sm text-slate-600">
          <h2 className="text-base font-semibold text-slate-900">Helpful details when reporting an issue</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Which calculator mode you used (Duration, Add / Subtract, Timesheet, or Unit Converter).</li>
            <li>The exact inputs you entered and the output you expected vs. received.</li>
            <li>Your browser and device (desktop or mobile) if the issue relates to layout or copying.</li>
          </ul>
          <p className="pt-2">
            Because Time Calculator runs entirely client-side with no user accounts or stored databases, there is no contact form collecting data on a server. Direct email keeps communication simple and private.
          </p>
        </div>
      </article>
    </div>
  );
}

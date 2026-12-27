import { useEffect } from 'react';
import { applyRouteMeta, CONTACT_EMAIL, SITE_URL } from '../lib/seo';
import { Link } from '../components/Link';

export function PrivacyPage() {
  useEffect(() => {
    applyRouteMeta({
      title: 'Privacy Policy — Cookies, localStorage & Ad Placeholders',
      description:
        'Read how Time Calculator handles privacy, client-side processing, localStorage history, cookie consent preferences, and AdSense placeholder notices.',
      path: '/privacy',
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Privacy Policy',
            url: `${SITE_URL}/privacy`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy` },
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
        <span className="text-slate-700 font-medium">Privacy Policy</span>
      </nav>

      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6 text-slate-700 leading-relaxed">
        <header className="border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-2">
            Effective Date: December 27, 2026 · Canonical site: https://timecalculatorabid.vercel.app
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">1. Client-Side Processing Only</h2>
          <p>
            Time Calculator operates entirely inside your web browser. There is no user registration, no backend database, and no server API receiving the times, dates, timesheet entries, or hourly rates you enter into the tool.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">2. Browser localStorage</h2>
          <p>
            To make repeat work convenient, this site stores two small items strictly in your browser’s <code className="text-sm font-mono bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code>:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Saved Calculation History</strong> (<code className="text-xs font-mono bg-slate-100 px-1 py-0.5 rounded">tc_history_v1</code>): saved only when you click “Save” inside a calculator mode, limited to the 20 most recent entries. You can delete individual items or clear everything anytime.
            </li>
            <li>
              <strong>Cookie Preference</strong> (<code className="text-xs font-mono bg-slate-100 px-1 py-0.5 rounded">tc_cookie_consent_v1</code>): records whether you clicked “Accept” or “Reject” on the consent notice so the banner does not keep reappearing.
            </li>
          </ul>
          <p className="text-sm text-slate-600">
            Clearing your browser’s site data removes both keys immediately.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">3. Cookies &amp; Consent Notice</h2>
          <p>
            This site currently sets no first-party or third-party tracking cookies and runs no behavioral analytics scripts. The bottom consent notice lets you record an Accept or Reject preference in advance in case optional advertising services are enabled later. You can change your choice at any time via the “Cookie Settings” link in the footer.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">4. Advertising Placeholders (AdSense)</h2>
          <p>
            Pages on this site display dashed containers labeled “Advertisement.” At this time, those boxes are static layout placeholders only—no Google AdSense code, publisher ID, or ad network script is loaded or active. If third-party advertising such as Google AdSense is added in the future, this Privacy Policy will be updated accordingly and advertising cookies will respect applicable consent settings and Google’s advertising policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">5. Recommended / Sponsored Link Disclosure</h2>
          <p>
            The “Recommended Resources” block on the homepage currently contains placeholder links marked with <code className="text-xs font-mono bg-slate-100 px-1 py-0.5 rounded">rel="nofollow sponsored"</code>. No commission is currently earned and no external tracking redirects occur when those placeholders are shown.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">6. Hosting &amp; Standard Logs</h2>
          <p>
            When you visit any static website hosted on cloud infrastructure (such as Vercel), your browser sends standard HTTP request information (for example, IP address, browser type, and requested URL) to deliver the page securely. Refer to the hosting provider’s privacy documentation for details on infrastructure-level request logs.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">7. Contact</h2>
          <p>
            If you have questions about this Privacy Policy, email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 font-medium hover:underline">
              {CONTACT_EMAIL}
            </a>.
          </p>
        </section>
      </article>
    </div>
  );
}

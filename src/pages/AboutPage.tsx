import { useEffect } from 'react';
import { applyRouteMeta, SITE_URL } from '../lib/seo';
import { Link } from '../components/Link';

export function AboutPage() {
  useEffect(() => {
    applyRouteMeta({
      title: 'About Time Calculator — Simple, Private Time Math',
      description:
        'Learn how Time Calculator works, why all calculations run privately in your browser using exact integer seconds, and what tools are included.',
      path: '/about',
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'About Time Calculator',
            url: `${SITE_URL}/about`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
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
        <span className="text-slate-700 font-medium">About</span>
      </nav>

      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6 text-slate-700 leading-relaxed">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          About Time Calculator
        </h1>

        <p>
          Time Calculator (<span className="font-mono text-sm">timecalculatorabid.vercel.app</span>) is a free, browser-based utility built to solve everyday time arithmetic quickly and accurately—without sign-ups, subscriptions, or server uploads.
        </p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">What You Can Do Here</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>Calculate elapsed duration between two times, with automatic overnight handling and optional multi-day dates.</li>
            <li>Add or subtract days, hours, minutes, and seconds from any starting clock time and date.</li>
            <li>Sum multiple work entries in a timesheet, deduct unpaid lunch breaks, convert net totals to decimal hours, and estimate pay with optional 1.5× overtime.</li>
            <li>Convert bidirectionally between seconds, minutes, hours, days, weeks, and decimal hours vs. H:M:S notation.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">Accuracy &amp; Local Privacy</h2>
          <p>
            Every calculation converts inputs into whole integer seconds before performing addition, subtraction, or carry-over. That prevents the floating-point rounding quirks common in quick spreadsheet formulas. All math executes exclusively in your own browser; optional calculation history and cookie preferences are stored locally via <code className="text-sm font-mono bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> and never sent to any backend server.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">Guides &amp; Feedback</h2>
          <p>
            Alongside the interactive calculator, we maintain ten practical reference articles in the{' '}
            <Link to="/blog" className="text-blue-700 font-medium hover:underline">Guides</Link>{' '}
            section covering common questions like decimal hours, night shifts, time-and-a-half overtime, and daily time blocking. If you spot a rounding edge case or have a suggestion, reach out on our{' '}
            <Link to="/contact" className="text-blue-700 font-medium hover:underline">Contact page</Link>.
          </p>
        </section>
      </article>
    </div>
  );
}

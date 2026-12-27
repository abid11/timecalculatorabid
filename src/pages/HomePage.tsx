import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CalculatorMode } from '../lib/timeMath';
import { applyRouteMeta, buildHomeJsonLd, HOME_FAQS } from '../lib/seo';
import { ALL_ARTICLES } from '../data/articles';
import { TimeCalculatorTool } from '../components/TimeCalculatorTool';
import { AdSlot } from '../components/AdSlot';
import { RecommendedSection } from '../components/RecommendedSection';
import { Link } from '../components/Link';

const CONVERSION_ROWS = [
  { minutes: 5, fraction: '1/12', decimal: '0.0833', hms: '0:05:00' },
  { minutes: 6, fraction: '1/10', decimal: '0.10', hms: '0:06:00' },
  { minutes: 10, fraction: '1/6', decimal: '0.1667', hms: '0:10:00' },
  { minutes: 15, fraction: '1/4', decimal: '0.25', hms: '0:15:00' },
  { minutes: 20, fraction: '1/3', decimal: '0.3333', hms: '0:20:00' },
  { minutes: 25, fraction: '5/12', decimal: '0.4167', hms: '0:25:00' },
  { minutes: 30, fraction: '1/2', decimal: '0.50', hms: '0:30:00' },
  { minutes: 35, fraction: '7/12', decimal: '0.5833', hms: '0:35:00' },
  { minutes: 40, fraction: '2/3', decimal: '0.6667', hms: '0:40:00' },
  { minutes: 45, fraction: '3/4', decimal: '0.75', hms: '0:45:00' },
  { minutes: 50, fraction: '5/6', decimal: '0.8333', hms: '0:50:00' },
  { minutes: 55, fraction: '11/12', decimal: '0.9167', hms: '0:55:00' },
  { minutes: 60, fraction: '1/1', decimal: '1.00', hms: '1:00:00' },
];

function parseModeFromSearch(search: string): CalculatorMode | null {
  const params = new URLSearchParams(search);
  const m = params.get('mode');
  if (m === 'duration' || m === 'add-subtract' || m === 'timesheet' || m === 'converter') {
    return m;
  }
  return null;
}

interface HomePageProps {
  search: string;
}

export function HomePage({ search }: HomePageProps) {
  const [activeMode, setActiveMode] = useState<CalculatorMode>(
    () => parseModeFromSearch(search) || 'duration'
  );
  const [externalDecimal, setExternalDecimal] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const modeFromUrl = parseModeFromSearch(search);
    if (modeFromUrl) {
      setActiveMode(modeFromUrl);
    }
  }, [search]);

  useEffect(() => {
    applyRouteMeta({
      title: 'Time Calculator — Add, Subtract & Convert Time Online Free',
      description:
        'Calculate duration between two times, add or subtract hours and minutes, total timesheets with pay estimates, and convert decimal hours instantly. Free and private.',
      path: '/',
      type: 'website',
      jsonLd: buildHomeJsonLd(),
    });
  }, []);

  const handleLoadConversionRow = (decimal: string) => {
    setActiveMode('converter');
    setExternalDecimal(decimal);
    const el = document.getElementById('calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const clearExternalDecimal = useCallback(() => {
    setExternalDecimal(null);
  }, []);

  const featuredGuides = ALL_ARTICLES.slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-8">
      {/* Compact Hero above fold with Calculator immediately visible */}
      <section aria-labelledby="hero-title" className="mb-6 sm:mb-7">
        <h1
          id="hero-title"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight"
        >
          Time Calculator — Add, Subtract &amp; Convert Time
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
          Exact duration between two times, add or subtract durations, multi-entry timesheets with break deductions and pay estimates, plus decimal hours conversion. Everything runs privately in your browser.
        </p>
      </section>

      {/* Core Working Tool */}
      <TimeCalculatorTool
        activeMode={activeMode}
        onModeChange={setActiveMode}
        externalDecimalHours={externalDecimal}
        onExternalDecimalConsumed={clearExternalDecimal}
      />

      {/* AdSense Placeholder #1 */}
      <AdSlot variant="leaderboard" className="mt-10" />

      {/* How It Works */}
      <section aria-labelledby="how-it-works" className="mt-14 pt-12 border-t border-slate-200">
        <h2 id="how-it-works" className="text-2xl font-semibold text-slate-900">
          How It Works
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Every calculator mode converts inputs into whole integer seconds internally before formatting the result back into clock time and decimal hours.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-7">
          <div>
            <p className="text-xs font-medium text-blue-700 mb-1.5">01. Choose a Mode</p>
            <h3 className="text-base font-semibold text-slate-900">
              Start with durations, shifts, or units
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Use Duration for start-to-end spans (including overnight shifts past midnight), Add / Subtract to offset a clock time, Timesheet to sum multiple rows with unpaid breaks, or Unit Converter for decimal hours.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-blue-700 mb-1.5">02. Exact Base-60 Math</p>
            <h3 className="text-base font-semibold text-slate-900">
              No carry-over or rounding drift
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Adding 1:45 + 2:30 converts to 6,300 + 9,000 = 15,300 seconds, which resolves cleanly to 4:15 (4.25 decimal hours). Subtracting 09:00 from 17:30 gives exactly 8 hours 30 minutes (8.5 decimal hours).
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-blue-700 mb-1.5">03. Copy or Save Locally</p>
            <h3 className="text-base font-semibold text-slate-900">
              Keep your results private
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Copy formatted results in one click for invoices, emails, or spreadsheets. Saved history stays strictly inside your own browser’s localStorage—no account, no backend, and no uploads.
            </p>
          </div>
        </div>
      </section>

      {/* Conversion Table */}
      <section aria-labelledby="conversion-table" className="mt-14 pt-12 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h2 id="conversion-table" className="text-2xl font-semibold text-slate-900">
              Minutes to Decimal Hours Conversion Table
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any row to load that decimal value directly into the Unit Converter above.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th scope="col" className="py-3 px-4">Minutes</th>
                  <th scope="col" className="py-3 px-4">Fraction</th>
                  <th scope="col" className="py-3 px-4 text-right">Decimal Hours</th>
                  <th scope="col" className="py-3 px-4 text-right">H:M:S</th>
                  <th scope="col" className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CONVERSION_ROWS.map((row) => (
                  <tr key={row.minutes} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-4 font-mono tabular-nums font-medium text-slate-900">
                      {row.minutes} min
                    </td>
                    <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600">
                      {row.fraction}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-blue-700">
                      {row.decimal}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      {row.hms}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleLoadConversionRow(row.decimal)}
                        className="text-xs font-medium text-blue-700 hover:text-blue-900 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Load
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Recommended disclosure placeholder */}
      <RecommendedSection />

      {/* FAQ Section matching FAQPage JSON-LD */}
      <section aria-labelledby="faq-heading" className="mt-14 pt-12 border-t border-slate-200">
        <h2 id="faq-heading" className="text-2xl font-semibold text-slate-900 mb-6">
          Frequently Asked Questions
        </h2>
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {HOME_FAQS.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-slate-900">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed max-w-3xl">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Tools & Guides */}
      <section aria-labelledby="related-heading" className="mt-14 pt-12 border-t border-slate-200">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="related-heading" className="text-2xl font-semibold text-slate-900">
              Time Math Guides &amp; Related Modes
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Practical tutorials with worked examples covering duration, decimal hours, overtime, and scheduling.
            </p>
          </div>
          <Link
            to="/blog"
            className="text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap shrink-0 inline-flex items-center gap-1"
          >
            <span>All 10 guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {featuredGuides.map((article) => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              className="group bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-slate-500 mb-1.5">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <span className="text-xs font-medium text-blue-700 mt-4 inline-flex items-center gap-1">
                Read guide <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* AdSense Placeholder #2 */}
      <AdSlot variant="inline" className="mt-12" />
    </div>
  );
}

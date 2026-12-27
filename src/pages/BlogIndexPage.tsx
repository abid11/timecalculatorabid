import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_ARTICLES } from '../data/articles';
import { applyRouteMeta, SITE_URL } from '../lib/seo';
import { Link } from '../components/Link';
import { AdSlot } from '../components/AdSlot';

const CATEGORIES = ['All', 'Fundamentals', 'Payroll & Work', 'Conversions', 'Productivity'];

export function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    applyRouteMeta({
      title: 'Time Guides & Tutorials — Duration, Payroll & Decimal Hours',
      description:
        'Explore 10 in-depth guides on calculating time duration, adding hours and minutes, decimal hours, overtime pay, freelancing logs, and time blocking.',
      path: '/blog',
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Blog',
            name: 'Time Calculator Guides',
            url: `${SITE_URL}/blog`,
            description:
              'Practical guides covering duration calculations, decimal hours, work hours, overtime pay, and time unit conversions.',
            blogPost: ALL_ARTICLES.map((a) => ({
              '@type': 'BlogPosting',
              headline: a.title,
              url: `${SITE_URL}/blog/${a.slug}`,
              datePublished: a.publishedDate,
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/blog` },
            ],
          },
        ],
      },
    });
  }, []);

  const filtered =
    selectedCategory === 'All'
      ? ALL_ARTICLES
      : ALL_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-5">
        <Link to="/" className="hover:text-blue-700 hover:underline">Home</Link>
        <span className="mx-1.5" aria-hidden="true">/</span>
        <span className="text-slate-700 font-medium">Guides</span>
      </nav>

      <header className="max-w-2xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Time Calculation Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
          Ten practical, worked-example tutorials covering clock math, payroll decimal hours, overtime pay, and daily scheduling.
        </p>
      </header>

      {/* Interactive Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px] ${
              selectedCategory === cat
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Article grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            to={`/blog/${article.slug}`}
            className="group bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-6 transition-colors flex flex-col justify-between"
          >
            <div>
              <p className="text-xs text-slate-500 mb-2">
                {article.category} · {article.readTime} · {article.publishedDate}
              </p>
              <h2 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                {article.title}
              </h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                {article.excerpt}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-blue-700">
              <span>Read full guide</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>

      <AdSlot variant="leaderboard" className="mt-12" />
    </div>
  );
}

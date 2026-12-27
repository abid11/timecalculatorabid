import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calculator } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles } from '../data/articles';
import { applyRouteMeta, SITE_NAME, SITE_URL } from '../lib/seo';
import { Link } from '../components/Link';
import { AdSlot } from '../components/AdSlot';
import { NotFoundPage } from './NotFoundPage';

interface BlogPostPageProps {
  slug: string;
}

export function BlogPostPage({ slug }: BlogPostPageProps) {
  const article = getArticleBySlug(slug);

  useEffect(() => {
    if (!article) return;
    applyRouteMeta({
      title: article.metaTitle,
      description: article.metaDescription,
      path: `/blog/${article.slug}`,
      type: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: article.title,
            description: article.metaDescription,
            datePublished: article.publishedDate,
            dateModified: article.publishedDate,
            mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
            author: {
              '@type': 'Organization',
              name: SITE_NAME,
              url: `${SITE_URL}/`,
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_NAME,
              url: `${SITE_URL}/`,
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/blog` },
              {
                '@type': 'ListItem',
                position: 3,
                name: article.title,
                item: `${SITE_URL}/blog/${article.slug}`,
              },
            ],
          },
        ],
      },
    });
  }, [article]);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = getRelatedArticles(article);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6 flex flex-wrap items-center gap-1.5">
        <Link to="/" className="hover:text-blue-700 hover:underline">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/blog" className="hover:text-blue-700 hover:underline">Guides</Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-700 font-medium truncate max-w-[260px] sm:max-w-none">{article.title}</span>
      </nav>

      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
        <header className="border-b border-slate-200 pb-6 mb-8">
          <p className="text-xs text-slate-500 mb-3">
            {article.category} · {article.readTime} · Published {article.publishedDate}
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            {article.title}
          </h1>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-5">
            <Link
              to={`/?mode=${article.recommendedMode}#calculator`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
            >
              <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{article.ctaLabel}</span>
            </Link>
          </div>
        </header>

        <div className="space-y-8 text-[15px] sm:text-base text-slate-700 leading-relaxed">
          {article.sections.map((section, idx) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
                {section.heading}
              </h2>

              {section.paragraphs?.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}

              {section.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-slate-700">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}

              {section.example && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 my-4">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">
                    {section.example.title}
                  </h3>
                  <ul className="space-y-1.5 text-sm font-mono tabular-nums text-slate-700">
                    {section.example.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-3 pt-3 border-t border-slate-200 text-sm font-semibold font-mono tabular-nums text-blue-700">
                    {section.example.result}
                  </p>
                </div>
              )}

              {section.table && (
                <div className="border border-slate-200 rounded-lg overflow-hidden my-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                          {section.table.headers.map((h) => (
                            <th key={h} scope="col" className="py-2.5 px-3.5 whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="py-2.5 px-3.5 font-mono tabular-nums text-slate-800 whitespace-nowrap"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {idx === 2 && <AdSlot variant="inline" className="my-6" />}
            </section>
          ))}
        </div>

        {/* Bottom tool CTA */}
        <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Try these numbers directly</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Run your own times in the browser-based calculator with instant decimal conversion.
            </p>
          </div>
          <Link
            to={`/?mode=${article.recommendedMode}#calculator`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>{article.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </article>

      {/* Related Articles */}
      <section aria-labelledby="related-articles-heading" className="mt-12">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 id="related-articles-heading" className="text-xl font-semibold text-slate-900">
            Related Guides
          </h2>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to all guides</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {related.map((rel) => (
            <Link
              key={rel.slug}
              to={`/blog/${rel.slug}`}
              className="bg-white border border-slate-200 hover:border-slate-300 rounded-lg p-5 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-slate-500 mb-1.5">
                  {rel.category} · {rel.readTime}
                </p>
                <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                  {rel.title}
                </h3>
              </div>
              <span className="text-xs font-medium text-blue-700 mt-3 inline-flex items-center gap-1">
                Read <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import { useEffect } from 'react';
import { applyRouteMeta } from '../lib/seo';
import { Link } from '../components/Link';

export function NotFoundPage() {
  useEffect(() => {
    applyRouteMeta({
      title: 'Page Not Found — Time Calculator',
      description: 'The requested page could not be found. Return to the free online Time Calculator or browse our time math guides.',
      path: '/404',
      type: 'website',
    });
  }, []);

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-20 text-center">
      <p className="text-sm font-mono font-semibold text-blue-700 mb-2">404</p>
      <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Page not found</h1>
      <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
        The link you followed may be moved or mistyped. Jump back to the calculator or explore all ten guides.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
        >
          Open Calculator
        </Link>
        <Link
          to="/blog"
          className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
        >
          Browse Guides
        </Link>
      </div>
    </div>
  );
}

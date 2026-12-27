import { ExternalLink } from 'lucide-react';

interface ResourceItem {
  title: string;
  description: string;
  category: string;
}

const RECOMMENDED_RESOURCES: ResourceItem[] = [
  {
    title: 'Desk Time-Blocking Notebook',
    description: 'Structured daily paper planner laid out in 30-minute focus intervals for offline scheduling.',
    category: 'Planning',
  },
  {
    title: 'Simple Invoice & Timesheet Template Pack',
    description: 'Editable spreadsheet layouts built to multiply decimal hours by hourly client rates.',
    category: 'Freelancing',
  },
  {
    title: 'Visual Desktop Interval Timer',
    description: 'Quiet physical countdown clock with clear dial contrast for timed focus sessions.',
    category: 'Productivity',
  },
];

export function RecommendedSection() {
  return (
    <section
      aria-labelledby="recommended-heading"
      className="border-t border-slate-200 pt-12 mt-12"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <h2 id="recommended-heading" className="text-2xl font-semibold text-slate-900">
            Recommended Resources
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Disclosure: Links below are placeholder sponsored/affiliate references marked nofollow sponsored. We do not currently earn commissions from these placeholders.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {RECOMMENDED_RESOURCES.map((item) => (
          <div
            key={item.title}
            className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">
                {item.category} · Recommended
              </p>
              <h3 className="text-base font-semibold text-slate-900 leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100">
              <a
                href="#"
                rel="nofollow sponsored"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 rounded"
              >
                <span>View resource</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

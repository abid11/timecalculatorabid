import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from './Link';
import { CookieBanner } from './CookieBanner';
import { navigateTo } from '../lib/router';

interface LayoutProps {
  currentPath: string;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { to: '/', label: 'Calculator' },
  { to: '/blog', label: 'Guides' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({ currentPath, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  const isActive = (to: string) => {
    if (to === '/') return currentPath === '/';
    return currentPath === to || currentPath.startsWith(`${to}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-700 focus:text-white focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Time Calculator
          </Link>

          {/* Zone 2: 4 clean single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 ${
                  isActive(link.to) ? 'text-blue-700' : 'text-slate-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('/?mode=timesheet#calculator')}
              className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
            >
              Timesheet Mode
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-md cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 text-sm font-medium rounded-md ${
                  isActive(link.to)
                    ? 'text-blue-700 bg-blue-50'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigateTo('/?mode=timesheet#calculator');
              }}
              className="w-full mt-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
            >
              Timesheet Mode
            </button>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      {/* Footer on every page */}
      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <Link
                to="/"
                className="text-base font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Time Calculator
              </Link>
              <p className="text-sm text-slate-600 mt-2 max-w-xs leading-relaxed">
                Free client-side calculator for time duration, adding and subtracting hours, timesheet totals, and decimal hour conversion.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-900 mb-3">Calculator Modes</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <Link to="/?mode=duration#calculator" className="hover:text-blue-700 hover:underline underline-offset-2">
                    Duration Between Times
                  </Link>
                </li>
                <li>
                  <Link to="/?mode=add-subtract#calculator" className="hover:text-blue-700 hover:underline underline-offset-2">
                    Add or Subtract Time
                  </Link>
                </li>
                <li>
                  <Link to="/?mode=timesheet#calculator" className="hover:text-blue-700 hover:underline underline-offset-2">
                    Timesheet &amp; Pay Estimate
                  </Link>
                </li>
                <li>
                  <Link to="/?mode=converter#calculator" className="hover:text-blue-700 hover:underline underline-offset-2">
                    Time Unit Converter
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-900 mb-3">Guides &amp; Site</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <Link to="/blog" className="hover:text-blue-700 hover:underline underline-offset-2">
                    All Time Guides (10)
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-blue-700 hover:underline underline-offset-2">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-blue-700 hover:underline underline-offset-2">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-blue-700 hover:underline underline-offset-2">
                    Contact
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCookieSettingsOpen(true)}
                    className="hover:text-blue-700 hover:underline underline-offset-2 cursor-pointer text-left"
                  >
                    Cookie Settings
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Time Calculator. All calculations run locally in your browser.</p>
            <p>timecalculatorabid.vercel.app</p>
          </div>
        </div>
      </footer>

      <CookieBanner
        forceOpen={cookieSettingsOpen}
        onClose={() => setCookieSettingsOpen(false)}
      />
    </div>
  );
}

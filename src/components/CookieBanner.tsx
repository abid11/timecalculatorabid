import { useEffect, useState } from 'react';
import { CONSENT_STORAGE_KEY } from '../lib/seo';
import { Link } from './Link';

export type ConsentValue = 'accepted' | 'rejected' | null;

interface CookieBannerProps {
  forceOpen?: boolean;
  onClose?: () => void;
}

export function CookieBanner({ forceOpen = false, onClose }: CookieBannerProps) {
  const [consent, setConsent] = useState<ConsentValue>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = (typeof window !== 'undefined' ? window.localStorage.getItem(CONSENT_STORAGE_KEY) : null);
      if (saved === 'accepted' || saved === 'rejected') {
        setConsent(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
    setReady(true);
  }, []);

  const handleChoice = (value: 'accepted' | 'rejected') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // Ignore storage restrictions
    }
    setConsent(value);
    if (onClose) onClose();
  };

  if (!ready) return null;
  if (consent !== null && !forceOpen) return null;

  return (
    <div
      role="region"
      aria-label="Cookie and local storage preferences"
      className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-4xl bg-white border border-slate-300 rounded-lg shadow-lg px-4 py-3 sm:px-5 sm:py-3.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-slate-700 leading-snug">
          We use localStorage for optional calculation history and saving your preference. No tracking cookies are active now.{' '}
          <Link to="/privacy" className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800 whitespace-nowrap">
            Privacy Policy
          </Link>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="px-3.5 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

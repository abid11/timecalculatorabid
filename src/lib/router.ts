import { useEffect, useState } from 'react';

export function getPathname(): string {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.pathname;
  if (raw.length > 1 && raw.endsWith('/')) {
    return raw.slice(0, -1);
  }
  return raw || '/';
}

export function navigateTo(to: string, options?: { replace?: boolean; scrollTop?: boolean }) {
  if (typeof window === 'undefined') return;
  const url = new URL(to, window.location.origin);
  const fullTarget = url.pathname + url.search + url.hash;

  if (options?.replace) {
    window.history.replaceState({}, '', fullTarget);
  } else {
    window.history.pushState({}, '', fullTarget);
  }

  window.dispatchEvent(new PopStateEvent('popstate'));

  if (url.hash) {
    setTimeout(() => {
      const targetEl = document.getElementById(url.hash.slice(1));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 30);
  } else if (options?.scrollTop !== false) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function useLocationRoute() {
  const [route, setRoute] = useState(() => ({
    pathname: getPathname(),
    search: typeof window !== 'undefined' ? window.location.search : '',
    hash: typeof window !== 'undefined' ? window.location.hash : '',
  }));

  useEffect(() => {
    const handleChange = () => {
      setRoute({
        pathname: getPathname(),
        search: window.location.search,
        hash: window.location.hash,
      });
    };
    window.addEventListener('popstate', handleChange);
    return () => window.removeEventListener('popstate', handleChange);
  }, []);

  return route;
}

export function handleInternalLinkClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  to: string,
  scrollTop = true
) {
  if (
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  ) {
    return;
  }
  e.preventDefault();
  navigateTo(to, { scrollTop });
}

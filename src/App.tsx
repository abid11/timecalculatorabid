import { useLocationRoute } from './lib/router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const { pathname, search } = useLocationRoute();

  let content;
  if (pathname === '/') {
    content = <HomePage search={search} />;
  } else if (pathname === '/blog') {
    content = <BlogIndexPage />;
  } else if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    content = <BlogPostPage slug={slug} />;
  } else if (pathname === '/about') {
    content = <AboutPage />;
  } else if (pathname === '/privacy') {
    content = <PrivacyPage />;
  } else if (pathname === '/contact') {
    content = <ContactPage />;
  } else {
    content = <NotFoundPage />;
  }

  return <Layout currentPath={pathname}>{content}</Layout>;
}

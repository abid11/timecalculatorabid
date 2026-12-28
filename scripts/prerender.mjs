// Build-time prerender: writes dist/<route>/index.html with full static
// content inside #root so crawlers/no-JS visitors see the real page.
// React replaces #root content on mount (createRoot), so no duplication.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { render } from '../dist-server/entry-server.js';

const dist = 'dist';
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
const origin = urls[0].origin;

// Article meta from data file (slug/title/metaDescription triples, in order)
const dataSrc = readFileSync('src/data/articleTypes.ts', 'utf8') + readFileSync('src/data/articles.ts', 'utf8') + readFileSync('src/data/articlesPart1.ts', 'utf8') + readFileSync('src/data/articlesPart2.ts', 'utf8');
const articles = {};
for (const m of dataSrc.matchAll(/slug:\s*'([^']+)',\s*\n\s*title:\s*'((?:[^'\\]|\\.)*)',[\s\S]{0,300}?(?:metaDescription|description):\s*\n?\s*'((?:[^'\\]|\\.)*)'/g)) {
  articles[m[1]] = { title: m[2].replace(/\\'/g, "'"), description: m[3].replace(/\\'/g, "'") };
}
const siteName = (template.match(/<title>([^<]*)<\/title>/)?.[1] || '').split('—')[0].trim();
const staticMeta = {
  "/blog": [
    "Blog \u2014 Time Calculator",
    "Guides and articles from Time Calculator."
  ],
  "/about": [
    "About \u2014 Time Calculator",
    "About Time Calculator, a free online tool."
  ],
  "/privacy": [
    "Privacy Policy \u2014 Time Calculator",
    "Privacy policy for Time Calculator."
  ],
  "/contact": [
    "Contact \u2014 Time Calculator",
    "Contact Time Calculator."
  ]
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let count = 0;
for (const u of urls) {
  const path = u.pathname === '/' ? '/' : u.pathname.replace(/\/$/, '');
  let html = template;
  const slug = path.startsWith('/blog/') ? path.slice(6) : null;
  const meta = slug && articles[slug]
    ? [`${articles[slug].title} — ${siteName}`, articles[slug].description]
    : staticMeta[path];
  if (meta) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta[0])}</title>`);
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta[1])}$2`);
    html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(meta[0])}$2`);
    html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta[1])}$2`);
  }
  const canonical = origin + (path === '/' ? '/' : path);
  if (/<link rel="canonical"/.test(html)) html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
  else html = html.replace('</head>', `<link rel="canonical" href="${canonical}" /></head>`);
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${canonical}$2`);
  const appHtml = render(path);
  if (!/<div id="root"><\/div>/.test(html)) throw new Error('root div not found in template');
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const outFile = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html);
  count++;
  console.log('prerendered', path, appHtml.length, 'chars');
}
console.log(`prerender done: ${count} routes`);

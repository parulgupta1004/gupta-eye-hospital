import { defineConfig } from 'vite';

export default defineConfig(({ command }) => {
  const publishedUrl = process.env.SITE_URL?.trim();
  if (command !== 'build' || !publishedUrl) return {};

  const site = URL.canParse(publishedUrl) ? new URL(publishedUrl) : null;
  if (!site || !['https:', 'http:'].includes(site.protocol) || site.search || site.hash || site.username || site.password) {
    throw new Error('SITE_URL must be an absolute HTTP or HTTPS homepage URL without credentials, a query, or a fragment.');
  }
  if (!site.pathname.endsWith('/')) site.pathname += '/';

  const homepage = site.href;
  const photo = new URL('images/gupta-eye-hospital-exterior.jpg', site).href;
  const sitemap = new URL('sitemap.xml', site).href;

  return {
    plugins: [{
      name: 'published-site-metadata',
      transformIndexHtml() {
        return [
          { tag: 'link', attrs: { rel: 'canonical', href: homepage } },
          { tag: 'meta', attrs: { property: 'og:url', content: homepage } },
          { tag: 'meta', attrs: { property: 'og:image', content: photo } },
          { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Street-facing entrance of Gupta Eye Hospital in Panchkula' } },
          { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } }
        ];
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${homepage.replaceAll('&', '&amp;')}</loc></url>\n</urlset>\n`
        });
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`
        });
      }
    }]
  };
});

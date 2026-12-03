// Dynamic sitemap at /sitemap.xml listing the public pages.
export default defineEventHandler((event) => {
  const siteUrl = (useRuntimeConfig(event).public.siteUrl as string).replace(/\/+$/, '')
  const pages: Array<{ path: string; priority: string; changefreq: string }> = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
    { path: '/cookies', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms', priority: '0.4', changefreq: 'yearly' },
    { path: '/imprint', priority: '0.4', changefreq: 'yearly' },
  ]
  const lastmod = new Date().toISOString().slice(0, 10)
  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${siteUrl}${p.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`,
    )
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})

import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const [{ Site }, { brand, seoPages, blogItems, siteMetadata }] = await Promise.all([
    server.ssrLoadModule('/src/main.tsx'),
    server.ssrLoadModule('/src/data/site.ts'),
  ]);
  const domain = process.env.PRODUCTION_DOMAIN || brand.domain;
  const routes = [
    '/', '/about-us/', '/gold-price-today/', '/our-services/', '/our-locations/', '/blog/', '/contact/', '/faqs/',
    ...seoPages.map(page => page.path),
    ...blogItems.map(article => `/blog/${article.slug}/`),
  ];
  const template = await readFile('dist/index.html', 'utf8');
  const escapeAttribute = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  for (const route of routes) {
    const metadata = siteMetadata[route];
    if (!metadata) throw new Error(`No page metadata found for ${route}`);
    const app = renderToString(React.createElement(StaticRouter, { location: route }, React.createElement(Site)));
    const canonical = `${domain}${route}`;
    const title = escapeAttribute(metadata.title);
    const description = escapeAttribute(metadata.description);
    const html = template.replace('<!--app-html-->', app)
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/<meta name="description" content=".*?"\s*\/>/, `<meta name="description" content="${description}"/>`)
      .replace('</head>', `<link rel="canonical" href="${canonical}"/><meta property="og:title" content="${title}"/><meta property="og:description" content="${description}"/><meta property="og:url" content="${canonical}"/><meta property="og:type" content="${route.startsWith('/blog/') && route !== '/blog/' ? 'article' : 'website'}"/><meta property="og:image" content="${domain}/assets/images/gold-jewellery-hero.webp"/><meta property="og:image:alt" content="Gold jewellery arranged on ivory fabric"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${title}"/><meta name="twitter:description" content="${description}"/></head>`);
    const target = route === '/' ? 'dist/index.html' : path.join('dist', route.slice(1), 'index.html');
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html);
  }

  const missing = renderToString(React.createElement(StaticRouter, { location: '/_404_unknown_route_/' }, React.createElement(Site)));
  const notFound = template.replace('<!--app-html-->', missing)
    .replace(/<title>.*?<\/title>/, '<title>Page not found | Sell Gold Near Me</title>')
    .replace('</head>', '<meta name="description" content="The requested page could not be found."/><meta name="robots" content="noindex"/></head>');
  await writeFile('dist/404.html', notFound);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>${domain}${route}</loc></url>`).join('')}</urlset>`);
  console.log(`Prerendered ${routes.length} public routes, sitemap.xml and robots.txt.`);
} finally {
  await server.close();
}

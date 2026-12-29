import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const domain = process.env.PRODUCTION_DOMAIN || 'https://sellgoldnearme.lk';
const routes = ['/', '/about-us/', '/gold-price-today/', '/our-services/', '/our-locations/', '/blog/', '/contact/', '/faqs/',
  '/gold-buyer-near-me/', '/gold-buyer-colombo/', '/gold-buyer-sri-lanka/', '/sell-gold-in-colombo/', '/cash-for-gold/', '/old-gold-buyer/', '/jewellery-buyer/',
  '/blog/gold-weight-and-value-why-accurate-weighing-matters-when-selling-gold-in-sri-lanka/', '/blog/gold-purity-testing-in-sri-lanka-why-it-matters-before-selling-your-gold/', '/blog/cash-for-gold-in-sri-lanka-how-to-turn-your-gold-into-instant-money-safely/', '/blog/how-to-compare-gold-buyers-in-sri-lanka-before-you-sell/', '/blog/why-checking-todays-gold-rate-before-selling-is-so-important-in-sri-lanka-2/', '/blog/why-transparency-matters-when-selling-gold-in-sri-lanka/', '/blog/sell-gold-coins-and-bars-in-sri-lanka-a-complete-guide-to-getting-the-best-value/', '/blog/what-happens-during-a-gold-valuation-a-complete-guide-for-sellers-in-sri-lanka/',
  '/locations/head-office/', '/locations/kollupitiya/', '/locations/kohuwala/', '/locations/nawala/', '/locations/rajagiriya/', '/locations/pepiliyana/', '/locations/galle-road/', '/locations/alwis-place/', '/locations/initium-road/', '/locations/bandaragama/', '/locations/majestic-city/', '/locations/mount-lavinia/', '/locations/colombo-06/', '/locations/dehiwala/', '/locations/dehiwala-hospital-road/', '/locations/lattice/', '/locations/kalubowila/'];
const titles = {
  '/':'Sell Gold Near Me | Transparent Gold Valuation in Sri Lanka', '/about-us/':'About Us | Sell Gold Near Me', '/gold-price-today/':'Gold Price Today Sri Lanka | Sell Gold Near Me', '/our-services/':'Gold Buying Services | Sell Gold Near Me', '/our-locations/':'Our Locations | Sell Gold Near Me', '/blog/':'Gold Selling Guides | Sell Gold Near Me', '/contact/':'Contact | Sell Gold Near Me', '/faqs/':'Frequently Asked Questions | Sell Gold Near Me'
};
const descriptions = {
  '/':'Learn how gold valuation works, view available services and contact the Colombo head office for support.', '/about-us/':'Learn about the gold and jewellery services, values and valuation process described by Ran Lanka Gem & Jewellery.', '/gold-price-today/':'Check the latest available gold buying and selling rates in Sri Lanka for 24KT, 22KT, 21KT and 18KT. Explore gold valuation guidance and find a nearby gold buyer.', '/our-services/':'Explore gold testing, valuation, old gold buying, jewellery and eligible gold coin services.', '/our-locations/':'View the verified Colombo head office details and branch names published by Ran Lanka.', '/blog/':'Read gold valuation, purity, weighing and gold buyer comparison guides.', '/contact/':'Call or message the Colombo team and find the verified head office address.', '/faqs/':'Answers about gold testing, valuation, payment and visiting the head office.'
};
const routeTitle = route => titles[route] || `${route.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'Gold valuation'} | Sell Gold Near Me`;
const routeDescription = route => descriptions[route] || `${route.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'Gold valuation'}: learn what to ask about purity, weight and the applicable rate before deciding whether to sell.`;
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const { Site } = await server.ssrLoadModule('/src/main.tsx');
  const template = await readFile('dist/index.html', 'utf8');
  for (const route of routes) {
    const app = renderToString(React.createElement(StaticRouter, { location: route }, React.createElement(Site)));
    const canonical = `${domain}${route}`;
    const html = template.replace('<!--app-html-->', app)
      .replace(/<title>.*?<\/title>/, `<title>${routeTitle(route)}</title>`)
      .replace(/<meta name="description" content=".*?"\s*\/>/, `<meta name="description" content="${routeDescription(route)}"/>`)
      .replace('</head>', `<link rel="canonical" href="${canonical}"/><meta property="og:title" content="${routeTitle(route)}"/><meta property="og:description" content="${routeDescription(route)}"/><meta property="og:url" content="${canonical}"/><meta property="og:type" content="website"/><meta property="og:site_name" content="Sell Gold Near Me"/><meta property="og:image" content="${domain}/assets/images/gold-jewellery-hero.webp"/><meta property="og:image:alt" content="Premium gold jewellery on ivory fabric"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${routeTitle(route)}"/></head>`);
    const target = route === '/' ? 'dist/index.html' : path.join('dist', route.slice(1), 'index.html');
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html);
  }
  const missing = renderToString(React.createElement(StaticRouter, { location: '/_404_unknown_route_/' }, React.createElement(Site)));
  const notFound = template.replace('<!--app-html-->', missing).replace(/<title>.*?<\/title>/, '<title>Page not found | Sell Gold Near Me</title>');
  await writeFile('dist/404.html', notFound);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route=>`<url><loc>${domain}${route}</loc></url>`).join('')}</urlset>`);
  console.log(`Prerendered ${routes.length} public routes, sitemap.xml and 404.html.`);
} finally { await server.close(); }

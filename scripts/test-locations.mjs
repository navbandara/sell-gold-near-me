import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const data = await server.ssrLoadModule('/src/data/goldLocations.ts');
  const { Site } = await server.ssrLoadModule('/src/main.tsx');
  const { goldLocationListings, searchGoldLocations, toSriLankanInternationalPhone } = data;
  assert.equal(goldLocationListings.length, 17, 'all supplied directory entries are present');
  assert.equal(searchGoldLocations('').length, 17);
  assert.equal(searchGoldLocations('kollupitiya')[0].name, 'Kollupitiya');
  assert.equal(searchGoldLocations('Sri Jayawardenepura Kotte')[0].name, 'Nawala');
  assert.equal(searchGoldLocations('Nawala Road')[0].name, 'Nawala');
  assert.equal(searchGoldLocations('Majestic City')[0].address, '3rd Floor, Majestic City, 21 Station Rd, Colombo 00400');
  assert.equal(searchGoldLocations('Lattice Business Space')[0].address, '142 Bauddhaloka Mawatha, Colombo 00400');
  assert.equal(searchGoldLocations('no matching listing').length, 0);
  assert.equal(toSriLankanInternationalPhone('011 454 4644'), '+94114544644');
  assert.equal(toSriLankanInternationalPhone('071 171 4714'), '+94711714714');
  const duplicateAddress = 'No. 04, Dehiwala Road, Pepiliyana Road, 10350, Sri Lanka';
  assert.equal(goldLocationListings.filter(item => item.address === duplicateAddress && item.phone === '077 449 5814').length, 2);

  const html = renderToStaticMarkup(React.createElement(StaticRouter, { location: '/our-locations/' }, React.createElement(Site)));
  const cards = html.match(/<article class="location-card">[\s\S]*?<\/article>/g) || [];
  assert.equal(cards.length, 17, 'the Locations route renders all 17 cards');
  assert.equal(cards.every(card => !card.includes('<img')), true, 'location cards contain no images');
  assert.equal((html.match(/href="tel:\+94/g) || []).length, 34, 'each card has a phone link and a Call button');
  assert.equal((html.match(/https:\/\/www\.google\.com\/maps\/search/g) || []).length, 17, 'each card has a Google Maps search');
  const majesticCard = cards.find(card => card.includes('<h3>Majestic City</h3>'));
  assert.ok(majesticCard, 'Majestic City card is rendered');
  assert.ok(majesticCard.includes('3rd Floor, Majestic City, 21 Station Rd, Colombo 00400'));
  assert.ok(majesticCard.includes('077 007 7262'));
  assert.ok(majesticCard.includes('tel:+94770077262'));
  assert.ok(majesticCard.includes(encodeURIComponent('3rd Floor, Majestic City, 21 Station Rd, Colombo 00400')));
  const latticeCard = cards.find(card => card.includes('<h3>Lattice Business Space</h3>'));
  assert.ok(latticeCard, 'Lattice Business Space card is rendered');
  assert.ok(latticeCard.includes('142 Bauddhaloka Mawatha, Colombo 00400'));
  assert.ok(latticeCard.includes(encodeURIComponent('142 Bauddhaloka Mawatha, Colombo 00400')));
  assert.equal(html.includes('WhatsApp'), false, 'unverified WhatsApp links are omitted');
  assert.equal(html.includes('ownership or affiliation with Sell Gold Near Me has not been verified'), true);
  assert.equal(html.includes('Ran Lanka'), false, 'source branding is absent from public rendered content');
  assert.equal(html.includes('page-heading-image'), false, 'Locations heading has no image');
  assert.equal(html.includes('gold-rates'), false, 'rate widget is absent from Locations');
  console.log('Location data, search, phone formatting, map links, cards, disclaimer and page scope passed.');
} finally {
  await server.close();
}

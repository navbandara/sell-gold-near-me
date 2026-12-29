# Content migration report

## Inventory

All CEO messages, personal profiles, registration and license details, certificate sections, and document popups have been removed from the website, including its footer. The updated homepage leads with “Sell Gold Near You in Sri Lanka” and includes call, branch-finder, WhatsApp, pricing and calculator actions.

- Eight core page destinations were identified: home, about, gold prices, services, locations, blog, contact and FAQs.
- Eight blog entries were identified in the source listing and have destination article routes.
- Seven distinct local and service SEO landing intents were retained. Duplicate near-me and plural keyword paths permanently redirect to the corresponding canonical page; sell-gold aliases point to the main services page or homepage. Source slugs for these keyword pages were not independently verified.
- Seventeen branch entries were exposed by the source locations listing and search-indexed branch pages. Each now has a searchable directory card and a prerendered branch detail page; phone and map links appear only when a value is available. Opening hours are included only for branches with source-page hours data.
- The build generates 40 static destination routes: 17 branch detail pages, the core pages, eight blog pages and seven distinct SEO landing pages. Six synonymous destination paths redirect to canonical routes.

## Source to destination mapping

| Source page | Destination |
| --- | --- |
| `https://ranlanka.lk/` | `/` |
| `https://ranlanka.lk/about-us/` | `/about-us/` |
| `https://ranlanka.lk/gold-price-today/` | `/gold-price-today/` |
| `https://ranlanka.lk/our-services/` | `/our-services/` |
| `https://ranlanka.lk/our-locations/` | `/our-locations/` |
| `https://ranlanka.lk/blogs/` | `/blog/` |
| `https://ranlanka.lk/contact-ran-lanka/` | `/contact/` |
| `https://ranlanka.lk/faqs/` | `/faqs/` |
| `https://ranlanka.lk/gold-weight-and-value-why-accurate-weighing-matters-when-selling-gold-in-sri-lanka/` | `/blog/gold-weight-and-value-why-accurate-weighing-matters-when-selling-gold-in-sri-lanka/` |
| `https://ranlanka.lk/gold-purity-testing-in-sri-lanka-why-it-matters-before-selling-your-gold/` | `/blog/gold-purity-testing-in-sri-lanka-why-it-matters-before-selling-your-gold/` |
| `https://ranlanka.lk/cash-for-gold-in-sri-lanka-how-to-turn-your-gold-into-instant-money-safely/` | `/blog/cash-for-gold-in-sri-lanka-how-to-turn-your-gold-into-instant-money-safely/` |
| `https://ranlanka.lk/how-to-compare-gold-buyers-in-sri-lanka-before-you-sell/` | `/blog/how-to-compare-gold-buyers-in-sri-lanka-before-you-sell/` |
| `https://ranlanka.lk/why-checking-todays-gold-rate-before-selling-is-so-important-in-sri-lanka-2/` | `/blog/why-checking-todays-gold-rate-before-selling-is-so-important-in-sri-lanka-2/` |
| `https://ranlanka.lk/why-transparency-matters-when-selling-gold-in-sri-lanka/` | `/blog/why-transparency-matters-when-selling-gold-in-sri-lanka/` |
| `https://ranlanka.lk/sell-gold-coins-and-bars-in-sri-lanka-a-complete-guide-to-getting-the-best-value/` | `/blog/sell-gold-coins-and-bars-in-sri-lanka-a-complete-guide-to-getting-the-best-value/` |
| `https://ranlanka.lk/what-happens-during-a-gold-valuation-a-complete-guide-for-sellers-in-sri-lanka/` | `/blog/what-happens-during-a-gold-valuation-a-complete-guide-for-sellers-in-sri-lanka/` |

The seven canonical SEO destinations are listed in `src/data/site.ts`; legacy and synonymous destination paths are listed in `public/_redirects`. Keyword links were visible on source pages, but the source sitemap and REST API were inaccessible, so exact source slugs for those landing topics could not be confirmed. Each of the 17 local branch routes is mapped from a branch card in `https://ranlanka.lk/our-locations/`; exact source branch paths are recorded where verified.

## Missing and unverified information

- The source sitemap and public WordPress REST API endpoints were inaccessible to the research tool.
- Gold prices were shown on the source homepage as live, but a reliable provider, current timestamp and verifiable rate feed were not available. The destination therefore displays no numeric rates and does not produce an estimate until a rate is configured.
- The source locations page itself returned an access verification screen, but its public search listing exposed verified address and phone details for all 17 branches. Hours were unavailable for some branches and are omitted there. No branch photos were reused because source image reuse permission could not be established.
- Three article pages yielded full text and are stored as structured local sections. Five article pages could not be fully inspected; their destination pages retain the available listing metadata and state that full article text was unavailable.
- Source email text was redacted in public results. No email address was guessed or published.
- Twenty original photorealistic topic images were generated, integrated and optimized as local WebP files. Twenty responsive 640px variants are also included. The generic showroom image on branch pages is explicitly labeled illustrative and is not presented as a real branch photo.
- Leadership messages, personal profiles, registration references, license numbers, and certificate sections are excluded from the site.

## Build checks

- `npm install`: completed.
- `npm run lint`: passed.
- `npm run build`: passed and generated 40 prerendered route HTML files, `404.html`, `sitemap.xml` and `robots.txt` in `dist/`.
- Static image checks found 40 unique local image URLs, no missing assets, 20 generated originals and 20 responsive variants. All eight service cards have distinct mapped images; every public route has one H1 and unique title metadata.
- Direct requests to all 40 canonical route URLs in the sitemap returned the expected prerendered HTML in the local preview. Vite preview serves its SPA fallback for an unknown route; Cloudflare Pages uses the generated root `404.html` for unknown paths.
- Desktop and mobile layouts use responsive CSS breakpoints, but a visual browser sweep at every requested viewport width was not available in this environment.
- `npm install` reported two dependency advisories (one moderate and one high); no automatic audit fix was applied.

## Deployment

Connect the repository to Cloudflare Pages, use `npm run build` as the build command and `dist` as the output directory. Set both `PRODUCTION_DOMAIN` and `VITE_SITE_URL` to the purchased domain. See `README.md` for the deployment steps. No GitHub connection or deployment has been performed.

# Sell Gold Near Me

React, Vite and TypeScript website with gold valuation guidance and a Gold Price Today page.

## Local development

```sh
npm ci
npm run dev
```

Available checks and commands:

- `npm run lint` runs TypeScript checks.
- `npm run test:gold-rates` runs mocked API, validation, status, and calculation checks.
- `npm run build` creates the client build, prerenders public routes, and writes the sitemap, robots file, and `404.html` to `dist/`.
- `npm run preview` serves the production build locally.

## Gold rates

The gold-rate widget and calculator are mounted only on `/gold-price-today/`. The page fetches immediately, then checks every 30 seconds, pauses polling while hidden, and refreshes when visible. Requests use a 15-second timeout and honor a longer `Retry-After` response. Configure the interval in `src/context/GoldRatesProvider.tsx`.

Set `VITE_GOLD_RATES_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local`. Copy `.env.example` as a starting point. The public anon key is visible in the browser bundle; never put service-role, secret, or database credentials in a `VITE_` variable. `.env.local` and other environment files are ignored by Git.

The supplied gold-rate source specification identifies `kt24_bid_base` and `kt24_ask_base` as LKR per pawn (8g). The calculator uses the selected karat's buying price and converts the pawn rate to a gram rate before multiplying by the entered grams.

The public rate card currently omits an external source label and link. The data provider’s attribution requirements have not been verified; review them before deployment.

## Site content

- Page copy, navigation, FAQs, and article data live in `src/data/site.ts`.
- Images and their alt text are mapped in `src/data/pageImages.ts`.
- Brand logo files live in `public/assets/logo/` and are rendered through `src/components/BrandLogo.tsx`.
- Main contact details are centralized in `src/data/contact.ts`. Third-party directory entries are not represented as verified Sell Gold Near Me branches.

## Cloudflare Pages

Use build command `npm run build` and output directory `dist`. Configure `VITE_GOLD_RATES_URL`, `VITE_SUPABASE_ANON_KEY`, `PRODUCTION_DOMAIN=https://sellgoldnearme.lk` and `VITE_SITE_URL=https://sellgoldnearme.lk` in **Workers & Pages → project → Settings → Environment variables** for Production (and Preview if needed). The Supabase anon key is public; never put service-role or other private credentials in a `VITE_` variable. Values are read at build time, so redeploy after changing them.

The configured GitHub remote is `https://github.com/navbandara/sell-gold-near-me.git`. The Pages URL and custom domain served the current page content during the last HTTP check, but this workspace cannot inspect Cloudflare's integration state or report the deployed commit from the dashboard. The served rate bundle did not contain the configured Supabase endpoint, so set `VITE_GOLD_RATES_URL` and `VITE_SUPABASE_ANON_KEY` in the production environment and redeploy before relying on live rate updates.

## Search Console

After the production domain is serving the current build:

1. Add `sellgoldnearme.lk` as a **Domain** property in Google Search Console.
2. Copy the TXT verification record from Search Console into the domain's DNS provider. Keep the record in DNS until Search Console confirms ownership.
3. Submit `https://sellgoldnearme.lk/sitemap.xml` in the Search Console Sitemaps report.
4. Use URL Inspection for the homepage and important pages such as `/gold-price-today/`, `/gold-buyer-colombo/`, `/gold-buyer-near-me/`, `/our-services/`, `/our-locations/`, and `/contact/`.
5. Review indexing and page experience reports, and use the Performance report to compare queries, clicks, impressions and click-through rate over time.

Search Console ownership and indexing have not been verified by this project build.

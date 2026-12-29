# Sell Gold Near Me

React, Vite and TypeScript website for gold valuation information in Sri Lanka. Public content is stored locally in `src/data/site.ts`; runtime scraping is not used.

## Local development

```sh
npm install
npm run dev
```

Available commands:

- `npm run dev` starts Vite.
- `npm run lint` runs the TypeScript compiler checks.
- `npm run test:gold-rates` runs mocked parsing, request/error and calculation checks for the rate service.
- `npm run build` creates the client bundle, prerenders the public routes, and writes a sitemap, robots file and `404.html` in `dist/`.
- `npm run preview` serves the build locally.
- `npm run images:optimize` regenerates 640px WebP variants from the full-size local images.

## Editing site content

- Navigation, service text, branch names, blog listing metadata and FAQ content live in `src/data/site.ts`.
- Gold rates come from the Supabase REST endpoint configured with `VITE_GOLD_RATES_URL` and `VITE_SUPABASE_ANON_KEY`. Copy `.env.example` to `.env.local` for local development and set the public anon key. `.env*` files are ignored by Git; keep service-role keys, secret keys and database passwords out of all `VITE_` variables.
- The Gold Price Today page mounts the gold-rate provider. It fetches on page entry and every 30 seconds, pauses polling while the tab is hidden, and refreshes when it becomes visible. Requests time out after 15 seconds and honor a longer `Retry-After` response. The rate table and calculator on that page use one in-memory response. Configure the polling interval in `src/context/GoldRatesProvider.tsx` (`POLL_INTERVAL_MS`). No rate provider or rate UI is mounted on the homepage or other pages.
- Gold calculations are centralized in `src/utils/goldCalculations.ts`. Lower-karat figures are estimates derived from the 24KT base. The source rate unit could not be verified from this environment, so `GOLD_RATE_UNIT_CONFIRMED` in `src/services/goldRates.ts` remains `false`; per-pawn labels and calculator estimates stay disabled until the source unit is confirmed.
- To test the rate card, run `npm run dev`, open `/gold-price-today/`, and inspect the status label, source timestamp and values. If no valid response is available, the UI stays unavailable rather than displaying sample rates. Check the browser network panel for HTTP status, CORS and response validation issues; no raw response error is shown to visitors.
- Business contact details and the canonical domain are set in `src/data/site.ts` and `scripts/prerender.mjs`. Set `PRODUCTION_DOMAIN` for a build to use the purchased production domain in canonical URLs, Open Graph URLs and the sitemap.
- Add a verified public route in `scripts/prerender.mjs` and the React Router route list in `src/main.tsx` when adding pages.
- All 20 topic-specific jewellery images are generated for this project, optimized as local WebP files in `public/assets/images/`, and mapped through `src/data/pageImages.ts`. Branch imagery is explicitly illustrative and is not presented as a real branch photo. The source site’s images were not copied because reuse rights could not be confirmed.
- Brand assets are in `public/assets/logo/`. Use `src/components/BrandLogo.tsx` for horizontal, stacked, icon and light logo variants. `favicon.svg` and 16px, 32px and 180px PNG sizes are linked from `index.html`; prerendered social metadata and organization structured data include the brand logo.

## Content and migration notes

The source-to-destination mapping is represented by the route paths in `scripts/prerender.mjs` and `src/data/site.ts`. Source routes inspected include `/`, `/about-us/`, `/gold-price-today/`, `/our-services/`, `/our-locations/`, `/blogs/`, `/contact-ran-lanka/`, `/faqs/`, and available public blog entries. The source sitemap and WordPress REST endpoints were inaccessible to the research tool; gold price, location and some article pages showed an access verification page.

Public source text verified during research included the About, Services, Blog listing and FAQ pages and homepage. The visible blog list exposed eight article titles, dates, categories and excerpts. Three article pages yielded full text during research and are stored as structured local sections: the gold-rate guide, buyer-comparison guide, and transparency guide. Five remaining article routes retain their available title, date, category and excerpt; their source pages were inaccessible or incomplete, so the page states that the full article was unavailable. Replace these summaries with owner-authorized article copy when it is available.

Seventeen branch cards and dedicated pages use the public source location listing and search-indexed branch pages for verified addresses and phones. Opening hours are shown only where the source supplied hours; WhatsApp links are only shown for branches where the branch listing confirmed a WhatsApp number. Source branch photos were not reused because reuse permission could not be established. Current gold-rate API access and its per-pawn unit remain unverified; the table displays unavailable values until a valid source response arrives, and calculator estimates stay disabled until the rate unit is confirmed.

## Cloudflare Pages and GitHub

1. Create a GitHub repository and push the project source. Keep `node_modules`, `dist` and secrets out of version control.
2. In Cloudflare Pages, connect the GitHub repository.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Set `PRODUCTION_DOMAIN` and `VITE_SITE_URL` to the actual purchased domain (for example `https://your-purchased-domain.example`) so prerendered and hydrated canonical metadata agree.
5. In **Workers & Pages → project → Settings → Environment variables**, add `VITE_GOLD_RATES_URL` and `VITE_SUPABASE_ANON_KEY` for Production (and Preview if preview deployments should read rates). Use only the supplied public anon key here. Vite embeds `VITE_` values into the browser build, so never add a private key. Redeploy after changing either value because Vite reads them at build time.
6. Add the purchased domain to the Pages project and follow Cloudflare’s DNS instructions.
7. After deployment, check direct route loads, refresh behavior, sitemap, `404.html`, mobile navigation, and contact links on the deployed domain.

The GitHub remote is `https://github.com/navbandara/sell-gold-near-me.git`. Cloudflare Pages has not been configured or deployed from this workspace. The current source endpoint and its per-pawn unit still need successful connection and source-side verification before rates can be described as confirmed.

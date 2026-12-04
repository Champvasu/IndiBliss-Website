# Indie Bliss website

Frontend-only company profile and product showcase for Indie Bliss, manufactured and marketed by ANA GLOBAL HYDRATION.

## Commands

- `npm run dev` — start the local development server
- `npm run build` — create the production-ready static build in `dist/`
- `npm run preview` — preview the production build locally

## Architecture

```
src/
  assets/
    branding/        # approved logo, bottle sticker, brand artwork
    products/        # 250 ml, 500 ml, 1 L and 2 L bottle photography
    founders/
    manufacturing/
    gallery/
    images/          # shared editorial imagery
  components/
    common/ layout/ sections/ cards/ ui/
  config/            # public site and contact configuration only
  data/              # static company, product, founder and location data
  pages/             # routed page views
  styles/            # global Tailwind entry point and foundations
```

## Assets

The supplied product mockups are included in `src/assets/products/`; optimized JPEGs are used on the site and the original PNGs are retained. The supplied founder photos are mapped in `src/config/companyConfig.js` according to the owner's confirmation. The header uses a provisional text mark until an approved standalone logo or sticker is supplied.

The app has no server, API integration, database, authentication, or form submission backend by design.

## Content and regulatory review

Product images are configured in `src/data/products.js`, founder images and company details in `src/config/companyConfig.js`, and optional facility image slots in `src/data/locations.js`. Founder biographies, education, experience and personal visions have not been supplied.

Registration data is in `src/config/registrations.js`. The supplied FSSAI product annexure says **Mineral Water**, while the bottle sticker says **Packaged Drinking Water**. The configurable classification is flagged as unverified; resolve the discrepancy against current documentation before publishing regulatory classification claims. Confirm all recorded registration details and validity before launch. No BIS/ISI licence has been supplied.

The enquiry form validates locally and prepares a WhatsApp message or email for the visitor to review and send. It does not store or directly deliver submissions. Its submit handler in `src/components/sections/EnquiryForm.jsx` is the integration point for a future approved API.

## Deployment readiness

This is a static React application with eight client-side routes: `/`, `/products`, `/about`, `/founders`, `/manufacturing`, `/quality`, `/gallery`, and `/contact`. Use Node.js 20.19+ or 22.12+ for Vite. Run `npm ci`, then `npm run build`; publish `dist`. `npm run preview` serves the production build locally, including its development-time SPA fallback.

- **Vercel:** Import the project as a Vite app; use `npm run build` and output directory `dist`. The included `vercel.json` rewrites the seven non-root routes to `index.html` for direct visits and refreshes.
- **Render Static Site:** Select the existing frontend service if one already exists. Set the build command to `npm install && npm run build` and the publish directory to `dist`. In the service's Redirects/Rewrites settings add a **Rewrite** from `/*` to `/index.html`. Existing static assets are served before the rewrite. Save the rule for direct visits and refreshes. No Render service or rule is created by this repository automatically.

No environment variables are required for the current website. `VITE_API_BASE_URL` is optional and reserved for a future backend, for example `https://api.example.com`. Configure it in the existing Render Static Site's **Environment** settings when the backend is ready, then rebuild the frontend: Vite embeds this public value at build time. The centralized export in `src/config/api.js` makes no requests and defines no endpoints; no current component consumes it. Never put credentials or secrets in `VITE_` variables. Before connecting a future endpoint, implement an approved integration and update the enquiry status messages. Verify the live host's routes, assets, form behavior, content and licence details before launch. The owner performs deployment manually.

# Folio Atlas

A static Vue 3 directory for Chennai. A heart on each profile saves it within the current browser tab. The short homepage links to a paginated gallery, 40 individual profiles from two collections, area and category pages, a city guide with separate articles, FAQ and a general WhatsApp enquiry page. The listings reproduce published display details. Identity, age and availability are unverified. The form prepares an editable draft for general and social companionship enquiries and does not automatically send messages, reserve a person or collect payments.

## Run locally

Use Node 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The build type-checks the project and writes the deployable files to `dist/`. For local visual checks, install Chromium with `npx playwright install chromium` and run `node scripts/screenshots.mjs http://localhost:4173` against preview. Use the URL Vite actually printed.

## Project map

- [Homepage](src/views/HomeView.vue) shows the cover and four selected profiles.
- [Routes](src/router/index.ts) include /profiles, /saved, /profiles/:slug, /areas, /categories, /guide, /guide/:id, /faq and /booking.
- [Content](src/data) contains the editable directory and site copy.
- [Styles](src/styles/home.css) defines the palette, typography and responsive layouts.
- [Photographs](public/images) includes local AVIF and WebP assets. See the [import report](docs/PHOTOS.md).
- [Review screenshots](docs/review) cover desktop and mobile.
- [Content guide](docs/CONTENT-GUIDE.md) · [Deployment](docs/DEPLOYMENT.md) · [Design review](docs/DESIGN-ANALYSIS.md)

Before release, verify the business number, replace the example domain and email, check the image and listing permissions for this use and review the policies.

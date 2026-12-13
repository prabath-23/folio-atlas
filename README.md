# Maison Vérité — Talent Portfolio Website

An editorial, photography-led portfolio website for a talent and modelling agency.
Static, fast and independently hostable: no backend, database, accounts or tracking.

**Stack:** Vue 3 (Composition API) · TypeScript · Vite · Tailwind CSS v4 · Vue Router · Lucide icons · self-hosted fonts (Fontsource).

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

Requires Node.js 20 or newer.

## Project structure

```
public/
  images/            ← all photography (site/, gallery/, profiles/<slug>/)
  favicon.svg, robots.txt, _redirects, .htaccess
src/
  data/              ← ALL editable content (JSON)
    site.json          branding, SEO, hero, about, gallery, contact, footer
    profiles.json      portfolio profiles
    faq.json           FAQ entries
    navigation.json    header and footer links
    legal.json         privacy, terms, content removal pages
  styles/main.css    ← design tokens (colours, fonts, easing) + base styles
  components/        ← reusable UI (header, footer, cards, gallery, lightbox, accordion…)
  views/             ← pages (home, portfolio index, portfolio detail, about, legal, 404)
  composables/       ← useMeta (title/OG tags), v-reveal (scroll reveal)
  content.ts         ← typed loader for the JSON + asset path helper
scripts/generate-placeholders.mjs  ← regenerates the abstract placeholder art
```

## Features

- Editorial home page: hero, featured portfolios, agency/consent section, masonry gallery, FAQ
- Reusable portfolio detail page (cover, biography, gallery, experience, languages, previous/next)
- Accessible lightbox: keyboard (← → Esc, F for fullscreen), swipe, focus trap and focus return
- Accessible FAQ accordion (`aria-expanded`, arrow/Home/End keys)
- Mobile navigation drawer with focus trap and Escape to close
- Lazy-loaded images with reserved aspect ratios (no layout shift) and optional `srcset`
- Page-specific `<title>`, description, canonical, Open Graph and Twitter metadata
- Scroll-reveal and route transitions, fully disabled under `prefers-reduced-motion`
- No external runtime requests: fonts and icons are bundled

## Documentation

- [Content editing guide](docs/CONTENT-GUIDE.md): change text, branding, profiles and photos
- [Deployment guide](docs/DEPLOYMENT.md): Netlify, Vercel, Apache, Nginx, GitHub Pages, sub-folders

## Placeholder content

All profiles are **fictional** and all images are generated abstract SVG figure studies
(`npm run images`). Replace them with your own consented photography before launch.
Do not publish anyone's photographs without their written consent.

## Testing checklist

Verified at 360, 390, 768, 1024, 1440 and 1920px widths with no horizontal overflow.
`npm run build` runs `vue-tsc` first, so a successful build means zero TypeScript errors.

# Content editing guide

Everything a client normally changes lives in **`src/data/*.json`** and **`public/images/`**.
No component code needs to be touched. After editing, run `npm run build` and upload `dist/`.

> JSON tips: keep the double quotes, separate items with commas, and no comma after the last item.
> If the build fails after an edit, the error message names the file and line.

## Branding and site text — `src/data/site.json`

| Key | What it controls |
| --- | --- |
| `brand.name`, `tagline`, `location`, `established` | Logo text, drawer and footer details |
| `seo.siteUrl` | **Set this to your real domain** (used for canonical and Open Graph URLs) |
| `seo.defaultTitle`, `titleTemplate`, `description`, `ogImage` | Search and social sharing defaults (`%s` = page name) |
| `hero` | Home headline, intro, button and hero image |
| `featured` | Heading text above the featured portfolios |
| `about` | Agency text, values, privacy & consent commitments, image |
| `gallery.images` | Home-page masonry gallery |
| `contact.email` | Agency enquiry email shown in the footer and About page |
| `footer` | Footer statement and copyright line |

Also update the fallback `<title>` and meta tags in `index.html` if you rename the brand.

## Colours and fonts — `src/styles/main.css`

The `@theme { … }` block at the top holds every design token
(`--color-ink`, `--color-gold`, `--font-display`, etc.). Change a value there and it updates site-wide.
To change typefaces, install another Fontsource package and update the imports in `src/main.ts`.

## Navigation — `src/data/navigation.json`

`primary` = header and footer menu, `legal` = policy links. Each item is `{ "label": "...", "to": "/path" }`.

## Profiles — `src/data/profiles.json`

Each profile:

```json
{
  "slug": "jane-doe",                       // URL: /portfolio/jane-doe (lowercase, hyphens)
  "displayName": "Jane Doe",                // professional name only
  "discipline": "Editorial & Beauty",
  "summary": "One or two sentences for cards.",
  "biography": ["Paragraph one.", "Paragraph two."],
  "cover": { "src": "/images/profiles/jane-doe/cover.jpg", "alt": "Describe the photo" },
  "gallery": [
    { "src": "/images/profiles/jane-doe/1.jpg", "alt": "Describe the photo", "width": 1600, "height": 2000 }
  ],
  "experience": [{ "title": "Campaign for …", "year": "2024" }],
  "languages": ["English", "French"],
  "featured": true                           // show on the home page (first six)
}
```

- **Add** a profile: copy an existing block, change every field, add its images folder.
- **Remove** a profile: delete its block (and its image folder). Order in the file = order on the site.
- Never publish legal names, addresses, phone numbers or personal social accounts.

## FAQ — `src/data/faq.json`

A list of `{ "question": "...", "answer": "..." }`.

## Policy pages — `src/data/legal.json`

Three pages keyed `privacy`, `terms`, `content-removal`, each with `title`, `updated` (YYYY-MM-DD)
and `sections`. **Have these reviewed by a qualified professional** for your jurisdiction.

## Photographs — `public/images/`

1. Export portrait photos as **JPG or WebP**, around **1600–2000px on the long edge**, under ~400 KB.
   Recommended ratio for covers and the hero: **4:5** (e.g. 1600×2000).
2. Put them in `public/images/…` and reference them in the JSON as `/images/…`.
3. Always write a meaningful `alt` description (what the picture shows, not "photo").
4. Add `width` and `height` for gallery images so the masonry layout reserves space.
5. Optional responsive sizes: add a `srcset`, e.g.
   `"srcset": "/images/a-800.webp 800w, /images/a-1600.webp 1600w"`.
6. Social preview: replace `ogImage` with a **1200×630 JPG** (social networks do not render SVG).

Only upload photography you own or are licensed to use, of adults who have given written consent.

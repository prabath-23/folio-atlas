# Content editing guide

All editable content is in **`src/data/*.json`** and **`public/images/`**. No component code needs changing.
After editing run `npm run build` and upload `dist/`. If the build fails, the error names the file and line
(usually a missing comma or quote).

## `site.json` — site-wide text
| Key | Controls |
| --- | --- |
| `brand` | Site name and tagline (also update `<title>` in `index.html`) |
| `seo` | **`siteUrl` (set to your domain)**, default title, `%s` title template, description, social image |
| `hero` | Headline, intro, search placeholder, background image |
| `categoriesSection`, `featuredSection`, `gallery`, `faqSection` | Home section titles and intros |
| `infoBlocks.items` | “How it works” cards. `icon`: `user-check`, `image`, `shield` or `trash` |
| `aboutSplit`, `standardsSplit` | Image-and-text sections (eyebrow, title, paragraphs, tick points, image, button) |
| `directoryPage`, `categoriesPage`, `aboutPage` | Interior page titles, intros and meta descriptions |
| `contact`, `footer` | Email address, footer statement and copyright |

## `categories.json`
`{ "slug", "name", "description", "image": { "src", "alt" } }`. The slug becomes `/categories/<slug>` and is
what profiles reference in their `category` field. Profile counts are calculated automatically.

## `profiles.json`
```json
{
  "slug": "jane-doe",
  "displayName": "Jane Doe",
  "category": "actors",
  "location": "Dublin",
  "summary": "One sentence shown on the profile header.",
  "biography": ["Paragraph one.", "Paragraph two."],
  "yearsExperience": 6,
  "skills": ["Screen", "Stage"],
  "languages": ["English", "Irish"],
  "cover": { "src": "/images/profiles/jane-doe/cover.jpg", "alt": "Describe the photo", "width": 1600, "height": 2000 },
  "gallery": [{ "src": "/images/profiles/jane-doe/1.jpg", "alt": "Describe the photo", "width": 1600, "height": 2000 }],
  "experience": [{ "title": "Lead role, short film", "year": "2025" }],
  "featured": true
}
```
- File order = display order. The first 8 with `"featured": true` appear on the home page.
- The city filter is built automatically from `location` values.
- Publish professional display names only: never legal names, addresses or personal contact details.

## `faq.json`, `navigation.json`, `legal.json`
- FAQ: list of `{ "question", "answer" }`.
- Navigation: `primary` (header + footer) and `legal` (policy links), each `{ "label", "to" }`.
- Legal: `privacy`, `terms`, `content-removal`, each with `title`, `updated` (YYYY-MM-DD) and `sections`.
  Have these reviewed for your jurisdiction.

## Colours and fonts
Edit the `@theme { … }` block at the top of `src/styles/main.css` (`--color-primary`, `--color-accent`,
`--color-surface`, `--radius-card`, `--header-h`, …). Fonts are imported in `src/main.ts`.

## Photographs
1. JPG or WebP, ~1600px on the long edge, under ~400 KB. Profiles 4:5, categories 4:3, hero ~1920×900.
2. Save into `public/images/...` and reference as `/images/...` in the JSON.
3. Write a real `alt` description, and add `width`/`height`.
4. Optional responsive sizes: `"srcset": "/images/a-800.webp 800w, /images/a-1600.webp 1600w"`.
5. Social image (`seo.ogImage`): use a 1200×630 JPG; social networks don’t render SVG.
6. `npm run images` regenerates the placeholder illustrations (it overwrites `public/images`).

Only use images you own or are licensed to use, of adults who have given written consent.

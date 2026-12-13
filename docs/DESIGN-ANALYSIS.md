# Reference design analysis

Reference: the URL supplied by the client, inspected on 14 Dec 2026 with browser automation at 1024px
(computed styles and layout measured with scripts). **Only general visual patterns were studied.**
None of its copy, services, booking or contact flows, pricing or imagery were reused.

| Aspect | Observed pattern | Decision for this project |
| --- | --- | --- |
| Colour | White page base, long dark slate bands (`#111827`), near-black footer (`#09090b`), amber accent (`#f59e0b` / `#fbbf24`), grey body text on dark (`#d1d5db`) | Light-first: white and `slate-50` alternating, **one** dark band for contrast, dark footer. Teal primary for links/buttons with amber kept only as a small highlight. |
| Typography | Inter throughout. Body 16/24. H2 48px weight 900, centred. H3 30px/700. Nav 16px. Buttons 14px/700. | Inter only (self-hosted). H1 clamp 34→56px/800, H2 clamp 28→40px/800, H3 18–20px/700, body 16/26. Section headings centred with a short intro line. |
| Header | ~81px tall, logo left, 5 text links, phone and pill CTA on the right, transparent over hero | 64px sticky white header with border, logo, 5 links, a search shortcut. No phone/booking CTA. |
| Hero | Full-bleed photo (~100vh) with dark overlay, eyebrow, very heavy headline, subcopy, CTA, stat row beneath | Full-bleed photo with gradient overlay at ~560px (not full screen) for density; headline, subcopy, search box and category quick links. No numeric claims. |
| Density | Very long page (~35,000px), sections `max-w-7xl` (1280px) with 64–96px vertical spacing | Container 1280px, section padding 56–80px; ~8 sections; noticeably shorter page. |
| Image proportions | Profile grid ~5:6 portrait (187×224), feature images 3:4 and 2:3, card thumbnails ~3:2 landscape | Profile cards 4:5, category cards 4:3, image-and-text 4:3, gallery mixed. |
| Cards | 16px radius, 1px translucent border, no shadow, image on top, text beneath, 4-up grid | 12px radius, 1px `slate-200` border, subtle hover shadow, 2/3/4-up responsive grids. |
| Backgrounds | Flat colour bands, no textures; photos carry visual weight | Flat alternating bands; photos carry the weight. |
| Mobile | Single column, hamburger menu, stacked hero, floating chat/scroll buttons | Single column → 2-up cards at 390px, slide-down menu, no floating buttons. |

## Excluded on purpose
Booking/WhatsApp CTAs, phone numbers, availability, payment and pricing language, “verified” or
numeric trust claims, location-based service pages, and any suggestive copy or imagery.

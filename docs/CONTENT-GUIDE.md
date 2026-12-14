# Editing Folio Atlas

JSON paths are relative to src/data. Run npm run build and preview before deploying. Rebuild after every data change.

| File | Controls |
| --- | --- |
| site.json | Brand, hero slides, SEO, contact, page titles and footer |
| navigation.json | Header and policy links |
| home.json | Page labels, location options, filter and sorting text |
| profiles.json | Gallery order, listing details, cover images and galleries |
| categories.json | Category cards, detail pages and photography |
| booking.json | Source rate examples, topics, field labels, durations and editable WhatsApp message |
| guides.json | Individual articles, numbered by file order |
| faq.json and legal.json | FAQ and policy text |

## Profiles

Duplicate a record and set a unique slug, displayName, age, collection, location, cover and gallery. Set collection to `listings` or `gallery`. Nationality is optional. Remove sourcePath on new records unless there is a matching legacy profile URL. Use only authorised information for adults. Source listing labels are not independently verified. Each gallery must contain at least one image. The first four records appear on the homepage. Gallery pages show eight records each. The result counts and location filter options are calculated from the data. Changing a slug changes its URL.

## Photographs

Save a local AVIF or WebP under public/images. Reference it as an object such as `{"src":"/images/photos/new.webp","alt":"Portrait in daylight","position":"50% 25%"}`. Keep the subject near the centre for 3:4 cards. The large profile viewer begins with gallery[0]. The cover field can point to a different crop. Use separate filenames to replace individual occurrences. Hero slides have position and mobile fields to control the crop independently.

## Enquiries

Set contact.whatsapp in site.json to the international business number in digits only. The current setup assumes India (+91). Keep the four tokens in booking.json when editing the draft. Areas with matching profiles open a filtered gallery. Other areas prefill the form. Published rate ranges are attributed examples. Update the source wording and FAQ together if you supply your own terms. WhatsApp receives the draft when the visitor opens the link and the visitor chooses whether to send it.

## Visual design

The theme variables at the top of src/styles/home.css control rose, ivory, backgrounds, text and radii. The lotus mark is public/favicon.svg. BrandLogo.vue reads the brand name from site.json. The cover swipe sequence follows hero.slides in file order. The first slide has a tighter desktop crop. The guide list reads preview images from guides.json. The booking photograph is in booking.json. Change the FAQ photo using faqImage in home.json.

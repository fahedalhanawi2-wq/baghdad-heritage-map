# Correcting or adding a site

Corrections are welcome, especially from people who know these places.

## Report a mistake

Open an issue and say which site, what is wrong, and where the correct information comes from. A link or a book reference is enough.

## Add or change a site

Each site is one object in `data/sites.json`. A new site needs:

- `id`: lower-case letters, digits and hyphens.
- `era`: one of the values in `eras`.
- `year_start` and `year_end`.
- `lat`, `lon` and `coordinate_source`, saying where the coordinates came from.
- `name`, `date`, `district`, `summary` and `status`, each in `en` and `ar`.
- `sources`: at least one, with a title and an `https` link.

Then run `npm test` and `npm run geojson`.

## Rules for the text

- Write only what a listed source supports. If sources disagree, say so.
- Keep summaries to three or four sentences.
- Arabic: Modern Standard Arabic, Western digits (1258, not ١٢٥٨), Gregorian dates.
- Do not copy sentences from the sources. Summarise them.

// Writes data/sites.geojson from data/sites.json, for use in GIS tools.
import { readFileSync, writeFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('../data/sites.json', import.meta.url), 'utf8'));
const collection = {
  type: 'FeatureCollection',
  features: data.sites.map((site) => ({
    type: 'Feature',
    id: site.id,
    geometry: { type: 'Point', coordinates: [site.lon, site.lat] },
    properties: {
      name_en: site.name.en,
      name_ar: site.name.ar,
      era: site.era,
      date_en: site.date.en,
      year_start: site.year_start,
      year_end: site.year_end,
      sources: site.sources.map((source) => source.url),
    },
  })),
};
writeFileSync(new URL('../data/sites.geojson', import.meta.url), `${JSON.stringify(collection, null, 2)}\n`);
console.log(`${collection.features.length} sites written to data/sites.geojson`);

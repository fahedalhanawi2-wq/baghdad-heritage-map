import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { haversine, routeLegs, inBox, roundMetres } from '../src/geo.js';

const data = JSON.parse(readFileSync(new URL('../data/sites.json', import.meta.url), 'utf8'));
const { sites, eras, walk, meta } = data;
const byId = new Map(sites.map((site) => [site.id, site]));

test('ids are unique and URL-safe', () => {
  assert.equal(byId.size, sites.length);
  for (const site of sites) assert.match(site.id, /^[a-z0-9-]+$/);
});

test('every site has both languages for every text field', () => {
  for (const site of sites) {
    for (const field of ['name', 'date', 'district', 'summary', 'status']) {
      for (const lang of ['en', 'ar']) {
        const text = site[field] && site[field][lang];
        assert.equal(typeof text, 'string', `${site.id}.${field}.${lang}`);
        assert.ok(text.trim().length > 2, `${site.id}.${field}.${lang} is empty`);
      }
      assert.match(site[field].ar, /[؀-ۿ]/, `${site.id}.${field}.ar is not Arabic`);
    }
    assert.ok(!/[٠-٩]/.test(JSON.stringify(site)), `${site.id} uses Arabic-Indic digits`);
  }
});

test('every site has a valid era, sensible years and at least one https source', () => {
  for (const site of sites) {
    assert.ok(eras.includes(site.era), `${site.id}: era ${site.era}`);
    assert.ok(Number.isInteger(site.year_start) && Number.isInteger(site.year_end));
    assert.ok(site.year_start <= site.year_end && site.year_start > 700 && site.year_end <= 2026, site.id);
    assert.ok(site.sources.length >= 1, `${site.id} has no source`);
    for (const source of site.sources) {
      assert.match(source.url, /^https:\/\/\S+$/);
      assert.ok(source.title.length > 3);
    }
    assert.ok(site.coordinate_source.length > 3, `${site.id} does not say where its coordinates come from`);
  }
});

test('every coordinate is inside Baghdad', () => {
  for (const site of sites) assert.ok(inBox(site, meta.bbox), `${site.id} is outside the box`);
});

test('Kadhimiya lies west of Adhamiyah, across the river from it', () => {
  assert.ok(byId.get('kadhimiya').lon < byId.get('abu-hanifa').lon);
});

test('the walk uses real sites, each once, and stays walkable', () => {
  assert.equal(new Set(walk).size, walk.length);
  const stops = walk.map((id) => {
    assert.ok(byId.has(id), `walk stop ${id} is not a site`);
    return byId.get(id);
  });
  const { legs, total } = routeLegs(stops);
  assert.equal(legs.length, walk.length - 1);
  for (const leg of legs) assert.ok(leg > 50 && leg < 1200, `leg of ${Math.round(leg)} m`);
  assert.ok(total < 3000, `walk of ${Math.round(total)} m`);
});

test('haversine matches a known distance', () => {
  // One degree of latitude is about 111.2 km.
  assert.ok(Math.abs(haversine({ lat: 33, lon: 44 }, { lat: 34, lon: 44 }) - 111195) < 100);
  assert.equal(haversine({ lat: 33.3, lon: 44.4 }, { lat: 33.3, lon: 44.4 }), 0);
  // At latitude 33.34 a hundredth of a degree of longitude is about 929 m.
  assert.ok(Math.abs(haversine({ lat: 33.34, lon: 44.38 }, { lat: 33.34, lon: 44.39 }) - 929) < 5);
  assert.equal(roundMetres(284.9), 280);
});

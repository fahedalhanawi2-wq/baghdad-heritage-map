/* Baghdad heritage map: the list, the map and the walk, kept in step. */
import { routeLegs, roundMetres } from '../src/geo.js';

const messages = {
  en: {
    meta: {
      title: 'Baghdad heritage map',
      description: 'Twelve historic sites in Baghdad on one map, in English and Arabic, with dates, sources and a walk through old Rusafa.',
    },
    skip: 'Skip to the list of sites',
    title: 'Baghdad heritage map',
    lede: 'Twelve places that tell the city’s story, from the Abbasid caliphs to the twentieth century. Each one has its dates, what you see today and where the information comes from.',
    lang: 'Language',
    list: { title: 'Sites', empty: 'No site matches. Clear the search or choose another period.' },
    search: { label: 'Search by name', placeholder: 'Search by name' },
    filter: { label: 'Filter by period', all: 'All periods' },
    count: { one: '{count} site', other: '{count} sites' },
    era: {
      abbasid: 'Abbasid',
      ilkhanid: 'Ilkhanid and Jalayirid',
      ottoman: 'Ottoman',
      modern: 'Twentieth century',
      shrine: 'Shrines in use',
    },
    site: { sources: 'Sources', osm: 'Open this place in OpenStreetMap', show: '{name}: show details', stop: 'Stop {n} on the walk' },
    walk: {
      title: 'A walk through old Rusafa',
      intro: 'Six of the sites stand close together on the east bank. In this order they make one walk.',
      show: 'Show the walk on the map',
      leg: '{metres} m',
      total: 'About {metres} m in straight lines between the stops. The streets make it longer.',
    },
    about: {
      independent: 'An independent student project. Not an official ArTourBagh or University of Bologna publication.',
      check: 'Places close, reopen and change. Check locally before you visit, and tell me if something here is wrong.',
      by: 'Built by',
      name: 'Fahed Alhanawi',
      source: 'Source, data and how to correct it',
    },
    map: { title: 'Map', aria: 'Map of the sites. Every site is also in the list.' },
    legend: { label: 'Map key', walk: 'Stop on the walk' },
  },
  ar: {
    meta: {
      title: 'خريطة تراث بغداد',
      description: 'اثنا عشر موقعاً تاريخياً في بغداد على خريطة واحدة، بالعربية والإنجليزية، مع التواريخ والمصادر وجولة مشياً في الرصافة القديمة.',
    },
    skip: 'انتقل إلى قائمة المواقع',
    title: 'خريطة تراث بغداد',
    lede: 'اثنا عشر مكاناً تروي قصة المدينة من عهد الخلفاء العباسيين إلى القرن العشرين. لكل مكان تواريخه، وما يراه الزائر اليوم، ومصدر المعلومة.',
    lang: 'اللغة',
    list: { title: 'المواقع', empty: 'لا يوجد موقع مطابق. امسح البحث أو اختر عهداً آخر.' },
    search: { label: 'ابحث بالاسم', placeholder: 'ابحث بالاسم' },
    filter: { label: 'التصفية حسب العهد', all: 'كل العهود' },
    count: {
      zero: 'لا مواقع',
      one: 'موقع واحد',
      two: 'موقعان',
      few: '{count} مواقع',
      many: '{count} موقعاً',
      other: '{count} موقع',
    },
    era: {
      abbasid: 'العهد العباسي',
      ilkhanid: 'العهدان الإيلخاني والجلائري',
      ottoman: 'العهد العثماني',
      modern: 'القرن العشرون',
      shrine: 'مراقد ومزارات عامرة',
    },
    site: { sources: 'المصادر', osm: 'افتح المكان في OpenStreetMap', show: '{name}: اعرض التفاصيل', stop: 'المحطة {n} في الجولة' },
    walk: {
      title: 'جولة مشياً في الرصافة القديمة',
      intro: 'ستة من المواقع متقاربة على الضفة الشرقية، وبهذا الترتيب تصير جولة واحدة.',
      show: 'اعرض الجولة على الخريطة',
      leg: '{metres} م',
      total: 'نحو {metres} م بخطوط مستقيمة بين المحطات، والطريق في الشوارع أطول.',
    },
    about: {
      independent: 'مشروع طلابي مستقل، وليس منشوراً رسمياً لمشروع ArTourBagh ولا لجامعة بولونيا.',
      check: 'تُغلق الأماكن وتُفتح وتتبدل أحوالها. تحقّق محلياً قبل الزيارة، ونبّهني إن وجدت هنا خطأ.',
      by: 'من إعداد',
      name: 'فهد الحناوي',
      source: 'الشيفرة والبيانات وطريقة التصحيح',
    },
    map: { title: 'الخريطة', aria: 'خريطة المواقع. كل موقع موجود في القائمة أيضاً.' },
    legend: { label: 'مفتاح الخريطة', walk: 'محطة في الجولة' },
  },
};

// One symbol and one colour per period, so the key never depends on colour alone.
// Each symbol is drawn on a 24 by 24 grid and takes its colour from `currentColor`.
const ERAS = {
  // A pointed arch: the iwan of the Abbasid madrasa and palace.
  abbasid: {
    fill: '#0b5f63',
    glyph: '<path d="M4.5 21V11.2C4.5 6.9 7.6 4 12 1.8c4.4 2.2 7.5 5.1 7.5 9.4V21h-3.4v-9.4c0-2.3-1.6-4.2-4.1-5.7-2.5 1.5-4.1 3.4-4.1 5.7V21z"/><path d="M3 21h18v1.8H3z"/>',
  },
  // A brick minaret with its balcony.
  ilkhanid: {
    fill: '#9a5a2e',
    glyph: '<path d="M9.6 6.4c0-1.9 1.1-3.3 2.4-5 1.3 1.7 2.4 3.1 2.4 5z"/><path d="M10.2 6.4h3.6V9h-3.6zM7.4 9h9.2v2.3H7.4zM9.2 11.3h5.6V20.6H9.2zM6.6 20.6h10.800v2.2H6.6z"/>',
  },
  // A clock face, for the Qishla tower.
  ottoman: {
    fill: '#7a3b6b',
    glyph: '<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 6.8v5.4l3.5 2.1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  // A public building: roof, columns and steps.
  modern: {
    fill: '#2f4b9b',
    glyph: '<path d="M12 2.2 2.8 7.6v2.1h18.4V7.6zM5 11.3h2.8v6.6H5zM10.6 11.3h2.8v6.6h-2.8zM16.2 11.3H19v6.6h-2.8zM3.2 19.5h17.6V22H3.2z"/>',
  },
  // A dome with its finial.
  shrine: {
    fill: '#a8770f',
    glyph: '<path d="M11.2.8h1.6v3.8h-1.6z"/><path d="M12 3.8c-1.2 2.5-7.6 4.6-7.6 10.1 0 1.6.6 3 1.6 4.1h12c1-1.1 1.6-2.5 1.6-4.1 0-5.5-6.4-7.6-7.6-10.1z"/><path d="M4.8 19.6h14.4v2.6H4.8z"/>',
  },
};

/** A round badge with the period's symbol: used in the list, the filters and the key. */
const badgeSvg = (era) => (
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">`
  + `<circle cx="12" cy="12" r="12" fill="${ERAS[era].fill}"/>`
  + `<g transform="translate(5.04 5.04) scale(0.58)" fill="#fff" color="#fff">${ERAS[era].glyph}</g></svg>`
);

/** A map pin with the same symbol. Its tip, at the bottom centre, marks the place. */
const pinSvg = (era) => (
  `<svg viewBox="0 0 32 42" aria-hidden="true" focusable="false">`
  + `<path d="M16 1.2C7.8 1.2 1.2 7.7 1.2 15.8c0 9.7 10.6 21 13.9 24.3a1.25 1.25 0 0 0 1.8 0c3.3-3.3 13.9-14.6 13.9-24.3C30.8 7.7 24.2 1.2 16 1.2z" fill="${ERAS[era].fill}" stroke="#fff" stroke-width="1.8"/>`
  + `<g transform="translate(6.4 5.8) scale(0.8)" fill="#fff" color="#fff">${ERAS[era].glyph}</g></svg>`
);

const $ = (id) => document.getElementById(id);
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const daad = window.Daad.createDaad({ messages, default: 'en', locales: { en: 'en-GB', ar: 'ar-IQ' } });
const data = await (await fetch('data/sites.json')).json();
const sites = data.sites;
const byId = new Map(sites.map((site) => [site.id, site]));
const walkStops = data.walk.map((id) => byId.get(id));
const walkNumber = new Map(data.walk.map((id, index) => [id, index + 1]));
const walk = routeLegs(walkStops);

const state = { era: null, query: '', selected: null };

// ---------- map ----------

const map = window.L.map('map', { zoomControl: true, attributionControl: true });
map.fitBounds(sites.map((site) => [site.lat, site.lon]), { padding: [36, 36] });
window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);
map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');

const route = window.L.polyline(walkStops.map((site) => [site.lat, site.lon]), {
  color: '#9a5a2e', weight: 3, dashArray: '2 8', lineCap: 'round', interactive: false,
}).addTo(map);

const markFar = () => map.getContainer().classList.toggle('is-far', map.getZoom() < 15);
map.on('zoomend', markFar);
markFar();

const markers = new Map();
for (const site of sites) {
  const number = walkNumber.get(site.id);
  const icon = window.L.divIcon({
    className: 'pin',
    html: pinSvg(site.era) + (number ? `<span class="pin-number">${number}</span>` : ''),
    iconSize: [32, 42],
    iconAnchor: [16, 41],
  });
  const marker = window.L.marker([site.lat, site.lon], { icon, keyboard: true, title: site.name[daad.lang] });
  marker.on('click', () => select(site.id, { fromMap: true }));
  marker.addTo(map);
  markers.set(site.id, marker);
}

// ---------- list ----------

function visibleSites() {
  const query = state.query.trim().toLowerCase();
  return sites.filter((site) => (
    (!state.era || site.era === state.era)
    && (!query || site.name.en.toLowerCase().includes(query) || site.name.ar.includes(query))
  ));
}

function renderFilters() {
  const box = $('filters');
  box.textContent = '';
  const all = el('button', 'chip', daad.t('filter.all'));
  all.type = 'button';
  all.setAttribute('aria-pressed', String(state.era === null));
  all.addEventListener('click', () => { state.era = null; render(); });
  box.append(all);
  for (const era of data.eras) {
    const chip = el('button', 'chip');
    chip.type = 'button';
    chip.innerHTML = badgeSvg(era);
    chip.append(el('span', '', daad.t(`era.${era}`)));
    chip.setAttribute('aria-pressed', String(state.era === era));
    chip.addEventListener('click', () => { state.era = state.era === era ? null : era; render(); });
    box.append(chip);
  }
}

function siteBody(site) {
  const lang = daad.lang;
  const body = el('div', 'site-body');
  body.id = `body-${site.id}`;
  body.append(el('p', 'where', `${daad.t(`era.${site.era}`)}. ${site.district[lang]}.`));
  body.append(el('p', '', site.summary[lang]));
  body.append(el('p', 'status', site.status[lang]));

  const sources = el('p', 'sources', `${daad.t('site.sources')}: `);
  const list = el('ul');
  for (const source of site.sources) {
    const item = el('li');
    const link = el('a', '', source.title);
    link.href = source.url;
    link.rel = 'noopener';
    link.lang = 'en';
    link.dir = 'ltr';
    item.append(link);
    list.append(item);
  }
  sources.append(list);
  body.append(sources);

  const osm = el('a', 'osm', daad.t('site.osm'));
  osm.href = `https://www.openstreetmap.org/?mlat=${site.lat}&mlon=${site.lon}#map=18/${site.lat}/${site.lon}`;
  osm.rel = 'noopener';
  body.append(osm);
  return body;
}

function renderList() {
  const lang = daad.lang;
  const shown = visibleSites();
  const list = $('list');
  list.textContent = '';

  for (const site of shown) {
    const open = state.selected === site.id;
    const item = el('li', `site${open ? ' is-open' : ''}`);
    item.id = `site-${site.id}`;

    const head = el('button', 'site-head');
    head.type = 'button';
    head.setAttribute('aria-expanded', String(open));
    head.setAttribute('aria-controls', `body-${site.id}`);
    const mark = el('span', 'site-mark');
    mark.innerHTML = badgeSvg(site.era);
    const text = el('span');
    text.append(el('span', 'site-name', site.name[lang]), el('span', 'site-date', site.date[lang]));
    head.append(mark, text);
    head.addEventListener('click', () => select(open ? null : site.id));
    item.append(head);
    if (open) item.append(siteBody(site));
    list.append(item);
  }

  $('empty').hidden = shown.length > 0;
  $('count').textContent = daad.t('count', { count: shown.length });

  const visible = new Set(shown.map((site) => site.id));
  for (const [id, marker] of markers) {
    if (visible.has(id)) marker.addTo(map);
    else marker.remove();
    const node = marker.getElement();
    if (node) {
      node.classList.toggle('is-selected', id === state.selected);
      marker.setZIndexOffset(id === state.selected ? 1000 : 0);
      node.setAttribute('aria-label', byId.get(id).name[lang]);
      node.setAttribute('title', byId.get(id).name[lang]);
    }
    marker.unbindTooltip();
    marker.bindTooltip(byId.get(id).name[lang], { direction: 'top', offset: [0, -40] });
  }
}

function renderWalk() {
  const lang = daad.lang;
  const stops = $('walk-stops');
  stops.textContent = '';
  walkStops.forEach((site, index) => {
    const item = el('li');
    const button = el('button', '', site.name[lang]);
    button.type = 'button';
    button.addEventListener('click', () => select(site.id));
    item.append(button);
    if (index > 0) {
      const leg = el('span', 'leg', daad.t('walk.leg', { metres: roundMetres(walk.legs[index - 1]) }));
      leg.dir = 'ltr';
      item.append(leg);
    } else {
      item.append(el('span', 'leg', ''));
    }
    stops.append(item);
  });
  $('walk-total').textContent = daad.t('walk.total', { metres: roundMetres(walk.total) });
}

function renderLegend() {
  const legend = $('legend');
  legend.textContent = '';
  for (const era of data.eras) {
    const item = el('li');
    item.innerHTML = badgeSvg(era);
    item.append(el('span', '', daad.t(`era.${era}`)));
    legend.append(item);
  }
}

const tools = document.querySelector('.tools');
// Tell the stylesheet how tall the pinned search bar is, so an opened site is not scrolled behind it.
const setToolsHeight = () => document.documentElement.style.setProperty('--tools-h', `${tools.offsetHeight}px`);
new ResizeObserver(setToolsHeight).observe(tools);

function render() {
  renderFilters();
  renderList();
  renderWalk();
  renderLegend();
  setToolsHeight();
}

// ---------- selection ----------

function select(id, { fromMap = false, quiet = false } = {}) {
  state.selected = id;
  if (id && !visibleSites().some((site) => site.id === id)) {
    state.era = null;
    state.query = '';
    $('search').value = '';
  }
  render();
  if (!id) {
    if (!quiet) history.replaceState(null, '', location.pathname + location.search);
    return;
  }
  const site = byId.get(id);
  map.setView([site.lat, site.lon], Math.max(map.getZoom(), 16), { animate: !matchMedia('(prefers-reduced-motion: reduce)').matches });
  if (!quiet) history.replaceState(null, '', `#${id}`);
  const item = $(`site-${id}`);
  if (item) {
    if (fromMap || quiet) item.scrollIntoView({ block: 'start' });
    if (!quiet) item.querySelector('.site-head').focus({ preventScroll: !fromMap });
  }
}

$('search').addEventListener('input', (event) => {
  state.query = event.target.value;
  if (state.selected && !visibleSites().some((site) => site.id === state.selected)) state.selected = null;
  render();
});

$('walk-show').addEventListener('click', () => {
  state.selected = null;
  render();
  map.fitBounds(route.getBounds(), { padding: [40, 40] });
  $('map').scrollIntoView({ block: 'nearest' });
});

function fromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (byId.has(id)) select(id, { quiet: true });
}

daad.on(render);
window.addEventListener('hashchange', fromHash);
render();
fromHash();
// The web fonts change the height of the rows when they arrive. Once they have,
// measure the map again and put a site opened from a link back in view.
const settle = () => {
  map.invalidateSize();
  setToolsHeight();
  const open = state.selected && $(`site-${state.selected}`);
  if (open) open.scrollIntoView({ block: 'start' });
};
document.fonts.ready.then(settle);
window.addEventListener('load', () => document.fonts.ready.then(settle), { once: true });

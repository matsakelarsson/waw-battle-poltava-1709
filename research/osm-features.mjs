// Today's ground round Poltava, gathered for the map of 8 July 1709 (27 June
// Julian). Reads the OpenStreetMap extracts in downloads/ (sh
// research/fetch.d/topography.sh; the queries are in queries/):
//   osm-named.json      places, monuments, churches, the battlefield reserve
//   osm-field.json      historic objects, embankments and ditches on the field and in the old town
//   osm-water.json      rivers, streams, ponds, reservoirs, dams, wetlands
//   osm-landcover.json  woods, scrub, grass, farmland, orchards
//   osm-roads.json      named streets (candidates for the roads of 1709)
//   osm-modern.json     railways, main roads, the air base, quarries, built-up land
// Prints GeoJSON (lon/lat, 5 decimals, lines simplified to about 5 m) of the
// features inside the frame (dem.mjs FRAME); every feature carries `layer`,
// `name`, `source` (the OSM id, ODbL) and, where it applies, `kind` and `note`.
//   node research/osm-features.mjs > research/notes/osm-features.geojson
// notes/topography.md says which of these stand for the ground of 1709.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { kx, ky, FRAME } from './dem.mjs';

const dl = (f) => fileURLToPath(new URL(`downloads/${f}`, import.meta.url));
const inBox = ([lon, lat]) => lon >= FRAME.w && lon <= FRAME.e && lat >= FRAME.s && lat <= FRAME.n;
const osm = (f) => (existsSync(dl(f)) ? JSON.parse(readFileSync(dl(f), 'utf8')).elements : (console.error(`missing downloads/${f}`), []));
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
function simplify(p, tol = 5) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)]; let best = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const ax = (b[0] - a[0]) * kx, ay = (b[1] - a[1]) * ky, qx = (p[i][0] - a[0]) * kx, qy = (p[i][1] - a[1]) * ky;
    const L = ax * ax + ay * ay, t = L ? Math.max(0, Math.min(1, (qx * ax + qy * ay) / L)) : 0, d = Math.hypot(qx - t * ax, qy - t * ay);
    if (d > best) { best = d; k = i; }
  }
  return best > tol ? [...simplify(p.slice(0, k + 1), tol).slice(0, -1), ...simplify(p.slice(k), tol)] : [a, b];
}
const pts = (g) => g.map((q) => [q.lon, q.lat]);
const line = (g) => simplify(pts(g)).map(r5);
const closed = (g) => g.length > 3 && g[0].lon === g.at(-1).lon && g[0].lat === g.at(-1).lat;
const centre = (e) => (e.type === 'node' ? [e.lon, e.lat] : e.center ? [e.center.lon, e.center.lat]
  : e.geometry ? [e.geometry.reduce((s, g) => s + g.lon, 0) / e.geometry.length, e.geometry.reduce((s, g) => s + g.lat, 0) / e.geometry.length]
  : e.bounds ? [(e.bounds.minlon + e.bounds.maxlon) / 2, (e.bounds.minlat + e.bounds.maxlat) / 2] : null);
const out = [];
const add = (layer, name, geometry, source, extra = {}) => out.push({ type: 'Feature', properties: { layer, name, source, ...extra }, geometry });
const src = (e) => `OSM ${e.type} ${e.id} (ODbL)`;
// A way as a polygon if it is closed, else a line; a relation (out geom) as one polygon per outer ring.
function shapes(e) {
  if (e.type === 'way' && e.geometry) return [closed(e.geometry) ? { type: 'Polygon', coordinates: [line(e.geometry)] } : { type: 'LineString', coordinates: line(e.geometry) }];
  if (e.type === 'relation' && e.members) {
    // join the outer ways end to end into rings
    let segs = e.members.filter((m) => m.type === 'way' && m.role !== 'inner' && m.geometry).map((m) => pts(m.geometry));
    const rings = [];
    while (segs.length) {
      let ring = segs.shift();
      for (let grew = true; grew && !(ring.length > 3 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]);) {
        grew = false;
        for (let i = 0; i < segs.length; i++) {
          const s = segs[i], end = ring.at(-1);
          if (s[0][0] === end[0] && s[0][1] === end[1]) ring = ring.concat(s.slice(1));
          else if (s.at(-1)[0] === end[0] && s.at(-1)[1] === end[1]) ring = ring.concat(s.slice(0, -1).reverse());
          else continue;
          segs.splice(i, 1); grew = true; break;
        }
      }
      rings.push(ring);
    }
    return rings.map((r) => (r.length > 3 && r[0][0] === r.at(-1)[0] && r[0][1] === r.at(-1)[1]
      ? { type: 'Polygon', coordinates: [simplify(r).map(r5)] } : { type: 'LineString', coordinates: simplify(r).map(r5) }));
  }
  return [];
}
const touches = (e) => (e.geometry ? e.geometry.some((g) => inBox([g.lon, g.lat])) : e.members ? e.members.some((m) => m.geometry?.some((g) => inBox([g.lon, g.lat]))) : inBox(centre(e) ?? [0, 0]));

// The battle's monuments and sites, as points (OSM has none of the 1709 works as shapes).
const SITES = new Map(Object.entries({
  1382011353: 'transverse line, redoubt 1 (right wing, west end)', 1375286393: 'transverse line, redoubt 2', 512609082: 'transverse line, redoubt 3',
  3491639237: 'transverse line, redoubt 4', 3491639236: 'transverse line, redoubt 5', 2346514268: 'transverse line, redoubt 6 (left wing, east end)',
  1375286396: 'longitudinal line, redoubt 1 (next to the transverse line)', 1375286397: 'longitudinal line, redoubt 2 (named "third" in OSM)',
  1375286394: 'longitudinal line, redoubt 3 (named "second" in OSM; unfinished on the night)', 1375286395: 'longitudinal line, redoubt 4 (farthest south; unfinished on the night)',
  512609576: 'mass grave of the Russian dead (the "Shvedska Mohyla" mound), monument', 1375286398: 'rotunda for the fallen (2009)',
  512609578: 'monument to the Swedes from the Russians (1909)', 1382011346: 'monument to the Swedes from their compatriots (1909), near Pobyvanka',
  2376236059: "Russian command post monument (1973)", 1382011327: 'crossing of the Vorskla by the Russian army, 20 June 1709 Julian (monument 1909, 1959)',
  1444642292: "obelisk at Peter I's resting place after the battle (1849)", 165189776: 'White Arbour (1909) on the site of the Podil bastion of the fortress',
  1172832088: 'monument to the defenders of Poltava and commandant Kelin (1909)', 643877564: 'Monument of Glory (1811), centenary of the battle',
  124087844: 'museum of the battle (1908-09)', 124087851: "Sampsonievska church (1856), by the mass grave", 338170933: 'Krestovozdvyzhenskyi monastery, cathedral (1689-1709)',
  122743523: 'Krestovozdvyzhenskyi monastery, walls', 2355095174: 'memorial cross to the Cossacks', 226754104: 'chapel of St George (1909)',
  4537673697: 'memorial cross to the Ukrainian Cossacks', 233093022: 'Spaska church (wooden church of 1705-06 under an 1845 cover)',
  123270875: 'area mapped as the battlefield (OSM "historic=battlefield")', 13239303: 'State historical and cultural reserve "Field of the Battle of Poltava" (1981), boundary',
  3068664: '"Shvedskyi lis" (Swedish wood), a wood on the redoubt field today', 41684616: 'mapped as ruins: the third redoubt of the transverse line as rebuilt in 2008-09? (Trehubov et al. 2020)',
}));
const seen = new Set();
for (const f of ['osm-field.json', 'osm-named.json']) for (const e of osm(f)) {
  const key = `${e.type}${e.id}`;
  if (!SITES.has(String(e.id)) || seen.has(key)) continue;
  seen.add(key);
  const t = e.tags ?? {}, geoms = e.type === 'node' ? [] : shapes(e);
  const props = { kind: t.historic ?? t.memorial ?? t.amenity ?? t.boundary ?? t.natural ?? t.tourism, osm_name: t.name, note: SITES.get(String(e.id)), ...(t.start_date ? { start_date: t.start_date } : {}) };
  if (geoms.length) for (const g of geoms) add('site', SITES.get(String(e.id)), g, src(e), props);
  else { const c = centre(e); if (c) add('site', SITES.get(String(e.id)), { type: 'Point', coordinates: r5(c) }, src(e), props); }
}

// Villages and quarters (today's names), and churches: points.
for (const e of osm('osm-named.json')) {
  const t = e.tags ?? {}, c = centre(e);
  if (!c || !inBox(c) || e.type === 'way' && t.place) continue;   // the place nodes stand for the places
  if (['city', 'town', 'village', 'hamlet', 'suburb', 'neighbourhood', 'quarter'].includes(t.place) && t.name)
    add('place', t.name, { type: 'Point', coordinates: r5(c) }, src(e), { place: t.place, ...(t['name:en'] ? { name_en: t['name:en'] } : {}), ...(t.old_name ? { old_name: t.old_name } : {}) });
  else if (t.amenity === 'place_of_worship' && t.religion === 'christian' && t.name) add('church', t.name, { type: 'Point', coordinates: r5(c) }, src(e), t.start_date ? { start_date: t.start_date } : {});
}

// Water: the Vorskla, its old arms and the streams; ponds, reservoirs, dams and wetlands.
for (const e of osm('osm-water.json')) {
  const t = e.tags ?? {};
  if (!touches(e)) continue;
  let layer, kind;
  if (t.waterway === 'river' || t.waterway === 'stream' || t.waterway === 'canal' || t.waterway === 'drain' || t.waterway === 'ditch') { layer = 'stream'; kind = t.waterway; }
  else if (t.waterway === 'dam' || t.man_made === 'dam') { layer = 'modern'; kind = 'dam'; }
  else if (t.natural === 'wetland') { layer = 'wetland'; kind = t.wetland ?? 'wetland'; }
  else if (t.natural === 'water' || t.landuse === 'reservoir' || t.landuse === 'basin') {
    kind = t.water ?? t.landuse ?? 'water';
    layer = ['reservoir', 'pond', 'basin', 'wastewater', 'canal', 'fish_pass'].includes(kind) ? 'modern' : 'water';
  } else continue;
  for (const g of shapes(e)) add(layer, t.name ?? kind, g, src(e), { kind, ...(t.tunnel ? { culvert: true } : {}), ...(t.intermittent === 'yes' ? { intermittent: true } : {}) });
}

// Woods and scrub today (for comparison with the woods of 1709).
for (const e of osm('osm-landcover.json')) {
  const t = e.tags ?? {}, kind = t.natural === 'wood' || t.landuse === 'forest' ? 'wood' : t.natural === 'scrub' ? 'scrub' : t.landuse === 'orchard' ? 'orchard' : null;
  if (!kind || !touches(e)) continue;
  for (const g of shapes(e)) if (g.type === 'Polygon') add('landcover', t.name ?? kind, g, src(e), { kind });
}

// Streets whose names or lines go back to the roads out of Poltava: candidates for the roads of 1709.
const ROADS = new Map(Object.entries({
  'Зіньківська вулиця': 'the road north to Opishnia and Zinkiv over the field and through the Pobyvanka valley (Artamonov 2020, 395)',
  'Решетилівська вулиця': 'the road west to Reshetylivka, the Swedes\' road of retreat ("n" on the 1819 plan)',
  'Кременчуцька вулиця': 'the road south-west to Kremenchuk ("Дорога в Кременчуг" on the 1819 plan)',
  'вулиця Київське Шосе': 'the Kyiv highway (built in the 19th century; the old Kyiv road ran nearby)',
  'Монастирська вулиця': 'the road out to the Krestovozdvyzhenskyi monastery', 'вулиця Монастирська': 'the road out to the Krestovozdvyzhenskyi monastery',
  'Подільський узвіз': 'the Podil descent from the fortress to the floodplain and the bridge', 'провулок Подільський Узвіз': 'the Podil descent',
  'вулиця Шведська Могила': 'across the battlefield past the mass grave', 'Яківчанська вулиця': 'to Yakivtsi', 'вулиця Яківчанська': 'to Yakivtsi',
  'Пушкарівська вулиця': 'to Pushkarivka', 'Жуківська вулиця': 'to Zhuky', 'Тахтаулівська вулиця': 'to Takhtaulove', 'вулиця Петрівська': 'to Petrivka',
  'вулиця Охтирський Шлях': 'the Okhtyrka road by name', 'вулиця Чумацький Шлях': 'a Chumak (carters\') road by name',
}));
for (const e of osm('osm-roads.json')) {
  const t = e.tags ?? {};
  if (e.type !== 'way' || !e.geometry || !ROADS.has(t.name) || !touches(e)) continue;
  add('old-road', t.name, { type: 'LineString', coordinates: line(e.geometry) }, src(e), { note: ROADS.get(t.name), highway: t.highway });
}

// Modern works the relief should not show, or should be smoothed over.
for (const e of osm('osm-modern.json')) {
  const t = e.tags ?? {};
  const kind = t.landuse === 'quarry' || t.landuse === 'landfill' ? t.landuse : t.man_made === 'embankment' || t.man_made === 'dyke' || t.man_made === 'spoil_heap' ? t.man_made
    : ['rail', 'abandoned', 'disused'].includes(t.railway) ? `railway-${t.railway}` : ['motorway', 'trunk', 'primary', 'secondary'].includes(t.highway) ? t.highway
    : t.aeroway ? `aeroway-${t.aeroway}` : t.landuse === 'military' ? 'military' : ['residential', 'industrial', 'garages', 'construction', 'railway', 'cemetery', 'brownfield'].includes(t.landuse) ? `built-${t.landuse}`
    : ['stadium', 'pitch', 'sports_centre'].includes(t.leisure) ? `levelled-${t.leisure}` : null;
  if (!kind || !touches(e)) continue;
  if (kind === 'levelled-pitch' && e.geometry && e.geometry.length < 6) continue;   // small pitches: noise at 30 m
  for (const g of shapes(e)) add('modern', t.name ?? kind, g, src(e), { kind, ...(t.cutting ? { cutting: t.cutting } : {}), ...(t.embankment ? { embankment: t.embankment } : {}) });
}

console.log(JSON.stringify({ type: 'FeatureCollection', features: out }));

// The ground and the period features of battle.yaml, from notes/topography.md:
// the Vorskla's floodplain below the bluff (GEDTM30 bare earth), the Yakovtsi
// and Budyshchi woods and the wooded ravines and slopes, the wet stream
// hollows, the villages and their cherry orchards, the ripening grain, the
// Russian camp and the ten redoubts, Poltava and the Swedish siege works, the
// roads of 1709, and the modern works left out of the relief. Writes
// downloads/geometry.json: { areas, features, excludes }, each a list of YAML
// flow lines for assemble.mjs, and downloads/wet.json/.bin (the river).
// Needs downloads/ (fetch.sh).
//   node research/geometry.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeGrid } from './grid.mjs';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const json = (f) => JSON.parse(readFileSync(here(f), 'utf8'));
const DTM = json('downloads/topo-dtm.json');
const FRAME = { w: DTM.w, s: DTM.s, e: DTM.e, n: DTM.n };
const G = makeGrid(FRAME, 20);
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
const flat = (pts) => `[${pts.map((p) => `[${r5(p).join(', ')}]`).join(', ')}]`;
const poly = (rings) => `[${rings.map(flat).join(', ')}]`;
const q = JSON.stringify;
const areas = [], features = [], excludes = [];
const inBox = ([lon, lat], [w, s, e, n]) => lon >= w && lon <= e && lat >= s && lat <= n;
const inFrame = (p) => inBox(p, [FRAME.w + 0.001, FRAME.s + 0.001, FRAME.e - 0.001, FRAME.n - 0.001]);

// ---- Height (GEDTM30 v1.2, 1 arc-second bare earth), sampled at each 20 m cell.
const dtm = (() => {
  const b = readFileSync(here('downloads/topo-dtm.bin')), d = new Float32Array(b.buffer, b.byteOffset, b.length / 4);
  return (lon, lat) => { const i = Math.floor(((lon - DTM.w) / (DTM.e - DTM.w)) * DTM.nx), j = Math.floor(((DTM.n - lat) / (DTM.n - DTM.s)) * DTM.ny); return i < 0 || j < 0 || i >= DTM.nx || j >= DTM.ny ? NaN : d[j * DTM.nx + i]; };
})();
const H = new Float32Array(G.NX * G.NY);
for (let c = 0; c < H.length; c++) { const [lon, lat] = G.lonlat(c); H[c] = dtm(lon, lat); }
// Slope in % over two cells, for the wooded bluff.
const slope = new Float32Array(H.length);
for (let c = 0; c < H.length; c++) { const i = c % G.NX, j = (c - i) / G.NX; if (i < 1 || j < 1 || i >= G.NX - 1 || j >= G.NY - 1) continue;
  slope[c] = (Math.hypot(H[c + 1] - H[c - 1], H[c + G.NX] - H[c - G.NX]) / (4 * G.CELL)) * 100; }

// ---- OpenStreetMap features as extracted by osm-features.mjs (notes/osm-features.geojson).
const geo = json('notes/osm-features.geojson').features;
const lines = (f) => (f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.type === 'MultiLineString' ? f.geometry.coordinates : []);
const polys = (f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : []);
const layer = (l, kind) => geo.filter((f) => f.properties.layer === l && (kind == null || f.properties.kind === kind));
const osmIds = (fs) => fs.map((f) => f.properties.source.replace(/^OSM (\w+) (\d+).*$/, '$1 $2'));
/** Lines clipped to the frame (a part leaving it is cut there). */
const clip = (l) => { const out = []; let cur = []; for (const p of l) { if (inFrame(p)) cur.push(p); else { if (cur.length > 1) out.push(cur); cur = []; } } if (cur.length > 1) out.push(cur); return out; };

// The woods of the 1819 plan, fitted (topography.md 2.5, 3), lie about 500 m east and 250 m south of
// where the 1909 redoubt markers put the redoubts between them. The redoubts are drawn at the markers,
// so the corridor's woods are moved by the same amount to keep the clearing between them.
const SHIFT = [-0.0069, 0.00225];
const shifted = (pts) => pts.map(([x, y]) => [x + SHIFT[0], y + SHIFT[1]]);

// ---- The floodplain of the Vorskla: all land below 88 m east of the bluff (topography.md 2.2).
const river = layer('stream', 'river').filter((f) => f.properties.name === 'Ворскла');
const riverG = G.grid();
for (const f of river) for (const l of lines(f)) G.stroke(riverG, l, 1);
const floodG = G.grid();
for (let c = 0; c < floodG.length; c++) if (H[c] < 88 && G.lonlat(c)[0] > 34.566 && !riverG[c]) floodG[c] = 1;

// ---- The camp (topography.md 2.3): the 1819 trace, its back on the bluff.
const CAMP = [[34.5745, 49.6362], [34.5640, 49.6340], [34.5625, 49.6385], [34.5640, 49.6430], [34.5748, 49.6455]];
const campG = G.grid(); G.fill(campG, [[...CAMP, CAMP[0]]], 1);

// ---- Villages (topography.md 2.7): a patch of houses, and round it the cherry orchards behind wattle fences.
const VILLAGES = [
  // 1709 name, aliases, [lon, lat], radius of the houses m, source note
  ['Yakovtsy', ['Yakovtsi', 'Jakovtsi'], [34.5740, 49.6255], 170, 'Dalni Yakivtsi, OSM way 1426440837; its wooden church of 1702 (uk Wikipedia)'],
  ['Pavlenki', ['Pavlenky'], [34.5436, 49.6030], 200, 'Pavlenky, OSM node 13116747133; the Swedish infantry quartered round it'],
  ['Malye Budyshchi', ['Mali Budyshcha', 'Budyshchi'], [34.5238, 49.6425], 180, 'Mali Budyshcha, OSM node 13116766818'],
  ['Ivanchintsy', ['Ivonchentsi'], [34.5162, 49.6407], 150, 'Ivonchentsi, OSM node 13116766817'],
  ['Tachtaulovo', ['Takhtaulove', 'Osmachki', 'Tachtaulova'], [34.5275, 49.6625], 200, 'Takhtaulove (formerly Osmachki), OSM node 337550506'],
  ['Zhuki', ['Zhuky'], [34.5027, 49.6702], 180, 'Zhuky, OSM node 337550213'],
  ['Pushkarivka', ['Pushkaryovka', 'Pusjkarjovka'], [34.4954, 49.5801], 230, 'Pushkarivka, OSM node 7482769919'],
  ['Rybtsy', ['Rybtsi'], [34.4800, 49.6157], 180, 'Rybtsi, OSM node 7482833901'],
  ['Pobyvanka', [], [34.5623, 49.6576], 140, 'Pobyvanka, OSM node 1927310054'],
  ['Semenovka', ['Semianivka'], [34.5929, 49.6666], 170, 'Semianivka, OSM node 337549629; the Russian camp of 30 June to 6 July'],
];
const blob = ([lon, lat], r, n = 14) => {
  let h = Math.abs(Math.round(lon * 1e5) * 31 + Math.round(lat * 1e5)) % 2147483647 || 1;
  const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647);
  const ks = Array.from({ length: n }, () => 0.7 + rnd() * 0.5);
  const ring = ks.map((k, i) => { const a = (i / n) * Math.PI * 2; return [lon + (r * k * Math.cos(a)) / G.kx, lat + (r * k * Math.sin(a)) / G.ky]; });
  return [...ring, ring[0]];
};
const villageG = G.grid(), orchardG = G.grid();
for (const [, , at, r] of VILLAGES) { G.fill(villageG, [blob(at, r)], 1); G.fill(orchardG, [blob(at, r * 1.9, 16)], 1); }
// Poltava (topography.md 2.1): the fortress on the Horodyshche cape, today's ring of prospekt Hrytsaienka and vul. Panianka.
const FORTRESS = [[34.5585, 49.5845], [34.5640, 49.5875], [34.5705, 49.5840], [34.5712, 49.5800], [34.5650, 49.5772], [34.5590, 49.5790], [34.5585, 49.5845]];
// The outer town (the posad) round it: houses and gardens on the plateau to the north and west, burnt in part in the siege.
const POSAD = [[34.5500, 49.5830], [34.5560, 49.5900], [34.5650, 49.5915], [34.5720, 49.5880], [34.5740, 49.5830], [34.5715, 49.5770], [34.5640, 49.5740], [34.5560, 49.5760], [34.5500, 49.5830]];
const townG = G.grid(); G.fill(townG, [POSAD], 1);

// ---- Woods (topography.md 2.5).
const woodG = G.grid();
/** A hand-drawn outline made less regular: densified every 120 m and each new point moved up to 50 m across the edge, the same every run. */
const rough = (ring) => { let h = 7; const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647) - 0.5; const out = [];
  for (let i = 1; i < ring.length; i++) { const [a, b] = [ring[i - 1], ring[i]], dx = (b[0] - a[0]) * G.kx, dy = (b[1] - a[1]) * G.ky, L = Math.hypot(dx, dy), n = Math.max(1, Math.round(L / 120));
    for (let k = 0; k < n; k++) { const f = k / n, j = k ? rnd() * 100 : 0; out.push([a[0] + (b[0] - a[0]) * f + (-dy / L) * j / G.kx, a[1] + (b[1] - a[1]) * f + (dx / L) * j / G.ky]); } }
  return [...out, out[0]]; };
// The Yakovtsi wood, from the town's ravines to Yakovtsy and from Pavlenki to the bluff; its front on the corridor moved with the redoubts.
const YAKOVTSI_WOOD = [[34.5410, 49.6090], [34.5430, 49.6170], [34.5490, 49.6205], [34.5525, 49.6235], [34.5560, 49.6260], [34.5605, 49.6275], [34.5630, 49.6290],
  [34.5715, 49.6285], [34.5850, 49.6285], [34.5850, 49.6060], [34.5700, 49.6050], [34.5560, 49.6070], [34.5480, 49.6070], [34.5410, 49.6090]];
G.fill(woodG, [rough(YAKOVTSI_WOOD)], 1);
// The Budyshchi wood, west of the corridor, with abatis on its edges; gone today.
const BUDYSHCHI_WOOD = shifted([[34.5302, 49.6266], [34.5298, 49.6405], [34.5349, 49.6595], [34.5487, 49.6622], [34.5466, 49.6335], [34.5442, 49.6295], [34.5302, 49.6266]]);
G.fill(woodG, [rough(BUDYSHCHI_WOOD)], 1);
// The ravines north of the town, wooded in 1709 (OSM street names; the 1819 plan): about 80 m either side of the bottom.
const RAVINES = [
  ['Chamaryn yar', [[34.5540, 49.6005], [34.5585, 49.6000], [34.5630, 49.5990]]],
  ['Boikiv yar', [[34.5670, 49.5980], [34.5672, 49.5960], [34.5675, 49.5940]]],
  ['Babychiv yar', [[34.5410, 49.5985], [34.5440, 49.5975]]],
];
for (const [, l] of RAVINES) G.stroke(woodG, l, 4);
// The steep wooded slopes down to the floodplain, east of the town and along the bluff (Englund via sv Wikipedia: "branta skogbeväxta backar").
for (let c = 0; c < woodG.length; c++) if (H[c] >= 88 && H[c] < 150 && slope[c] > 7 && inBox(G.lonlat(c), [34.566, 49.575, 34.60, 49.6285])) woodG[c] = 1;
for (let c = 0; c < woodG.length; c++) if (floodG[c] || riverG[c] || campG[c] || villageG[c] || townG[c]) woodG[c] = 0;
for (let c = 0; c < orchardG.length; c++) if (floodG[c] || riverG[c] || campG[c] || villageG[c] || woodG[c]) orchardG[c] = 0;

// ---- Wet ground in the stream hollows: the Pobyvanka "slightly marshy hollow with a brook" and the "bog with a brook at Malye Budyshchi" (topography.md 2.6).
const named = (n) => layer('stream').filter((f) => f.properties.name === n);
const streamsWest = layer('stream').filter((f) => ['stream', 'river'].includes(f.properties.kind) && f.properties.name !== 'Ворскла');
const wetG = G.grid();
for (const f of named('Побиванка')) for (const l of lines(f)) G.stroke(wetG, l, 2);
for (const f of streamsWest) for (const l of lines(f)) if (l.some((p) => inBox(p, [34.49, 49.630, 34.535, 49.655]))) G.stroke(wetG, l, 2);
for (let c = 0; c < wetG.length; c++) if (floodG[c] || villageG[c] || townG[c] || campG[c]) wetG[c] = 0; else if (wetG[c]) orchardG[c] = 0;

// ---- Ripening grain away from the camps (topography.md 5, a guess): rye and spring grain round the villages beyond the Pobyvanka and west of the Budyshchi wood.
const grainG = G.grid();
for (const at of [[34.5275, 49.6700], [34.5027, 49.6760], [34.5100, 49.6500], [34.5600, 49.6680], [34.5450, 49.6760]]) G.fill(grainG, [blob(at, 900, 18)], 1);
for (let c = 0; c < grainG.length; c++) if (floodG[c] || woodG[c] || wetG[c] || villageG[c] || orchardG[c] || campG[c]) grainG[c] = 0;

// ---- Ground areas, in drawing order.
const ha = (g) => Math.round(g.reduce((a, b) => a + b, 0) * G.CELL * G.CELL / 1e4);
for (const p of G.polygons(grainG, 5, 20)) areas.push(`      - { kind: winter-grain, polygons: ${poly(p)}, text: "Rye and spring grain ripening, not yet cut: the harvest began after St Peter's day, 10 July.", source: "topography.md 5 (the date; no source names the crop)", estimate: true, why: "No source tells what stood on the fields on the day; ripening grain is drawn only away from the camps, where ten weeks of siege and foraging had not trodden it down" }`);
for (const p of G.polygons(orchardG, 0.5, 15)) areas.push(`      - { kind: gardens, polygons: ${poly(p)}, text: "Cherry orchards and gardens behind wattle fences round the clay houses: broken ground and cover.", source: "Englund 1988 via sv Wikipedia ('omgivna av gärdesgårdar och körsbärsträd'); Lewenhaupt's 'cherry orchard' by the camp (topography.md 2.5)", estimate: true, why: "A ring round each village's houses; the villages are placed at today's centres" }`);
areas.push(`      - { kind: camp, name: "Russian camp", polygons: [${flat([...CAMP, CAMP[0]])}], text: "The Russian army's fortified camp, thrown up on the night of 6 July: tents, horse lines, the artillery park and the train, behind a rampart and ditch with its back on the bluff.", source: "Artamonov 2020 pp. 374-375; Buturlin's plan of 1819, fitted (topography.md 2.3)", estimate: true, why: "No open source gives its trace; the 1819 plan's outline, about 850 m across, placed to within 300 m" }`);
areas.push(`      - { kind: camp, name: "Swedish baggage", polygons: [${flat(blob([34.4880, 49.5740], 220, 12))}], text: "The Swedish baggage, moved here on the afternoon of 7 July: the wagon-laager against the hills, the guns, and about 2,000 sick.", source: "Artamonov 2020 p. 377; Englund via sv Wikipedia (topography.md 2.8)", estimate: true, why: "South of Pushkarivka in the shelter of the Vilshana ravine; the laager's size is a guess" }`);
for (const p of G.polygons(wetG, 0.5, 15)) areas.push(`      - { kind: marsh, polygons: ${poly(p)}, text: "A slightly marshy stream hollow: passable, but slow for formed troops and horse.", source: "Artamonov 2020 pp. 376, 395, 404; OpenStreetMap streams (ODbL) (topography.md 2.6)", estimate: true, why: "Drawn 40 m either side of today's streams" }`);
for (const p of G.polygons(woodG, 1, 20)) areas.push(`      - { kind: woods, polygons: ${poly(p)}, source: "Buturlin's plan of 1819, fitted (fits/ru-1819-1.json); Englund 1988 and Artamonov 2020 (topography.md 2.5); GEDTM30 for the wooded slopes", estimate: true, why: "The plan's woods, fitted to within about 250 m and moved with the redoubts (geometry.mjs); the slopes steeper than 7 % down to the floodplain east of the town; the Budyshchi wood is gone today" }`);
for (const p of G.polygons(floodG, 5, 25)) areas.push(`      - { kind: marsh, name: "Vorskla floodplain", polygons: ${poly(p)}, text: "The Vorskla's floodplain, two to five kilometres wide below a bluff 70 m high: alder carr, reed and wet meadow cut by many arms of the river, flooded every spring.", source: "GEDTM30 below 88 m; Roos ('morastet i ahlskogen'); Englund via sv Wikipedia; Artamonov 2020 p. 398 (topography.md 2.2)", estimate: true, why: "Today's floodplain below 88 m; its arms and meanders have moved since 1709" }`);

// ---- Features.
// The Vorskla: today's main channel.
features.push(`    - { kind: river, name: "Vorskla", aliases: ["the Vorskla", "the river"], lines: [${river.flatMap((f) => lines(f)).flatMap(clip).map((l) => flat(G.simplify(l, 15))).join(', ')}], width_m: 40, source: "OpenStreetMap (ODbL), ${osmIds(river).join(', ')}", estimate: true, why: "Today's main channel, 0.5-1.5 km from the bluff's foot by the camp as in 1709 (Artamonov p. 398); its course in detail has moved" }`);
// Streams: the named ones whole (their culverts were open brooks in 1709), the unnamed ones west of the bluff where still open.
const STREAM_NAMES = { 'Побиванка': 'Pobyvanka', 'Вільшана': 'Vilshana', 'Тарапунька': 'Tarapunka', 'Панянка': 'Panianka', 'Лтава': 'Ltava', 'Кобищанський': 'Kobyshchanskyi', 'Чорна': 'Chorna', 'Чорненька': 'Chornenka', 'Говтвянчик': 'Hovtvianchyk', 'Очеретянка': 'Ocheretianka', 'Тарапунька Південна': 'South Tarapunka' };
const byStream = new Map();
for (const f of layer('stream')) {
  const n = f.properties.name;
  if (STREAM_NAMES[n]) { if (!byStream.has(n)) byStream.set(n, []); byStream.get(n).push(f); }
}
for (const [n, fs] of byStream) {
  const ls = fs.flatMap(lines).flatMap(clip).map((l) => G.simplify(l, 8)).filter((l) => l.length > 1);
  if (ls.length) features.push(`    - { kind: stream, name: ${q(STREAM_NAMES[n])}, lines: [${ls.map(flat).join(', ')}], source: "OpenStreetMap (ODbL), ${fs.length} ways (notes/osm-features.geojson)", estimate: true, why: "Today's course; the stretches now in culverts and the ponds dammed on it are drawn as the open brook" }`);
}
const unnamed = layer('stream').filter((f) => f.properties.kind === 'stream' && f.properties.name === 'stream' && !f.properties.culvert);
const uls = unnamed.flatMap(lines).flatMap(clip).filter((l) => l.every((p) => p[0] < 34.575)).map((l) => G.simplify(l, 8)).filter((l) => l.length > 1);
if (uls.length) features.push(`    - { kind: stream, name: "Stream", named: false, lines: [${uls.map(flat).join(', ')}], source: "OpenStreetMap (ODbL), unnamed streams west of the bluff (notes/osm-features.geojson)", estimate: true, why: "Today's open courses" }`);

// Roads of 1709 (topography.md 2.11), along today's streets that keep their line.
const ROADS = [
  ['Зіньківська вулиця', 'Opishnia road', ['the road to the Russian camp', 'the camp road'], 'The road from Poltava over the field past the camp to Opishnia, through the Pobyvanka hollow (Artamonov p. 395); the Swedes turned north onto it on the night march'],
  ['Решетилівська вулиця', 'Reshetylivka road', [], "The road west from Poltava, the Swedes' road of flight on the 1819 plan"],
  ['Кременчуцька вулиця', 'Kremenchuk road', [], 'The road south-west from Poltava (1819 plan)'],
  ['Монастирська вулиця', 'Monastery road', [], 'From Poltava to the monastery and on along the bluff to Yakovtsy (1819 plan)'],
  ['Подільський узвіз', 'Podil descent', [], 'Down from the fortress to the bridge over the Vorskla (1819 plan)'],
  ['Пушкарівська вулиця', 'Pushkarivka road', [], 'From Poltava west to Pushkarivka and the baggage'],
  ['Тахтаулівська вулиця', 'Tachtaulovo road', [], 'To Tachtaulovo'],
  ['Жуківська вулиця', 'Zhuki road', [], 'To Zhuki'],
  ['вулиця Охтирський Шлях', 'Okhtyrka road', [], 'The old road north-east to Okhtyrka'],
  ['вулиця Чумацький Шлях', 'Chumak road', [], 'An old carters\' road'],
  ['Яківчанська вулиця', 'Yakovtsy road', [], 'From the monastery up to Yakovtsy'],
];
for (const [osm, name, aliases, text] of ROADS) {
  const fs = layer('old-road').filter((f) => f.properties.name === osm || (osm === 'Подільський узвіз' && f.properties.name === 'провулок Подільський Узвіз') || (osm === 'Яківчанська вулиця' && f.properties.name === 'вулиця Яківчанська'));
  const ls = fs.flatMap(lines).flatMap(clip).map((l) => G.simplify(l, 10)).filter((l) => l.length > 1);
  if (ls.length) features.push(`    - { kind: track, name: ${q(name)}${aliases.length ? `, aliases: ${q(aliases)}` : ''}, lines: [${ls.map(flat).join(', ')}], width_m: 5, text: ${q(text)}, source: "Today's ${osm} (OpenStreetMap, ODbL, ${fs.length} ways); Buturlin's plan of 1819 (topography.md 2.11)", estimate: true, why: "A street that keeps an old road's name and line; where it ran in 1709 to within a hundred metres or so" }`);
}

// Poltava: the fortress, its rampart and the outer town; the monastery and the churches.
features.push(`    - { kind: town, name: "Poltava", aliases: ["the town", "the fortress", "Poltava fortress"], polygon: ${flat(POSAD)}, text: "Poltava, a Cossack regimental town of earth and timber, besieged by the Swedes since May and held by Colonel Kelin with about 4,000 men and the townspeople.", source: "uk Wikipedia, 'Полтавська фортеця'; Trehubov et al. 2020 (topography.md 2.1)", estimate: true, why: "The fortress on today's ring of streets, with a guessed outer town round it; no plan of 1709 is good enough to draw it closer" }`);
features.push(`    - { kind: earthwork, name: "Poltava rampart", named: false, lines: [${flat(FORTRESS)}], text: "The fortress's rampart and ditch on the field side, close to a bastioned trace, with five gates; steep slopes to the east and south.", source: "uk Wikipedia, 'Полтавська фортеця' (topography.md 2.1)", estimate: true, why: "On today's ring of prospekt Hrytsaienka and vul. Panianka, to about 100 m" }`);
features.push(`    - { kind: church, name: "Holy Cross monastery", aliases: ["the monastery", "the monastery church"], at: [34.57705, 49.59563], text: "The Krestovozdvyzhenskyi (Holy Cross) monastery on its height north-east of the town, built 1689-1709; Roos found its church bricked up.", source: "OpenStreetMap way 338170933 (ODbL); Roos (topography.md 2.9)" }`);
features.push(`    - { kind: church, name: "Yakovtsy church", named: false, at: [34.57399, 49.62549], source: "The wooden church of 1702 (uk Wikipedia, Yakivtsi) (topography.md 2.7)", estimate: true, why: "At today's Dalni Yakivtsi" }`);
features.push(`    - { kind: church, name: "Dormition church", named: false, at: [34.56714, 49.58214], source: "Uspenskyi cathedral, OSM relation 1594030 (topography.md 2.1)" }`);
for (const [name, aliases, at, r, src] of VILLAGES) features.push(`    - { kind: village, name: ${q(name)}${aliases.length ? `, aliases: ${q(aliases)}` : ''}, polygon: ${flat(blob(at, r, 10))}, source: ${q(`${src} (topography.md 2.7)`)}, estimate: true, why: "Clay houses with thatch; drawn round today's centre, the village of 1709 to within a few hundred metres" }`);

// The Swedish siege works (topography.md 2.1, 2.9): the approach south-west of the fortress, the line along the floodplain below the monastery, and the great guards' redoubt between them.
features.push(`    - { kind: earthwork, name: "Swedish siege works", aliases: ["the siege works", "the approaches", "the trenches"], lines: [${flat([[34.5590, 49.5725], [34.5610, 49.5745], [34.5600, 49.5755], [34.5630, 49.5762], [34.5655, 49.5768]])}, ${flat([[34.5545, 49.5740], [34.5590, 49.5725], [34.5640, 49.5715], [34.5690, 49.5725]])}, ${flat([[34.5788, 49.5826], [34.5800, 49.5870], [34.5812, 49.5915], [34.5830, 49.5963]])}], text: "The Swedish trenches, opened on 11 May against the fortress's south-west side, and the line along the floodplain below the monastery that cut the town off from the Russians across the river.", source: "Buturlin's plan of 1819, key A and G, fitted (topography.md 2.1)", estimate: true, why: "Placed from the 1819 plan to about 300 m; the trench lines themselves are a sketch" }`);
features.push(`    - { kind: earthwork, name: "Guards' redoubt", aliases: ["the great guards' redoubt", "den stora guardesskantzen"], lines: [${flat([[34.57617, 49.58858], [34.57783, 49.58858], [34.57783, 49.58742], [34.57617, 49.58742], [34.57617, 49.58858]])}], text: "A Swedish redoubt between the town and the monastery, joined to the siege lines by a blind of gabions and fascines. Roos held out here with the last of his men until he surrendered.", source: "Roos, Sanfärdig relation (KKD II, 1903); Artamonov 2020 p. 403 (topography.md 2.9)", estimate: true, why: "Placed from Roos's route at the foot of the slope below the monastery, to within 300 m; about 120 by 140 m (Tacitus)" }`);

// The Russian works: the camp's rampart, the six redoubts across the corridor and the four forward, and the posts at Yakovtsy.
features.push(`    - { kind: earthwork, name: "Russian camp", aliases: ["the camp", "the retrenchment", "the entrenchment"], lines: [${flat(CAMP)}], text: "The camp's rampart and ditch: an irregular work of several bastions and redans, open to the bluff behind it.", source: "Artamonov 2020 p. 375; Buturlin's plan of 1819, fitted (topography.md 2.3)", estimate: true, why: "The 1819 plan's trace is a later, regular drawing; position to within 300 m" }`);
for (const [name, at] of [['Camp battery', [34.5625, 49.6385]], ['Camp battery', [34.5640, 49.6340]], ['Camp battery', [34.5640, 49.6430]]]) features.push(`    - { kind: battery, name: ${q(name)}, named: false, at: ${flat([at]).slice(1, -1)}, text: "Heavy guns on the camp's rampart under Günther: they beat off Lewenhaupt at the south corner.", source: "Peter's Journal; Artamonov 2020 pp. 398-399 (forces.md 4.7)", estimate: true, why: "On the bastions of the camp's west front; how many guns stood where is not known" }`);
/** A redoubt `side` metres square, set corner-on to the south (to the Swedes). */
const redoubt = ([lon, lat], side) => { const r = side / Math.SQRT2; return [[0, r], [r, 0], [0, -r], [-r, 0], [0, r]].map(([e, n]) => [lon + e / G.kx, lat + n / G.ky]); };
const TRANSVERSE = [[34.53592, 49.63013, 1382011353], [34.53903, 49.62936, 1375286393], [34.54223, 49.62854, 512609082], [34.54542, 49.62779, 3491639237], [34.54862, 49.62700, 3491639236], [34.55183, 49.62620, 2346514268]];
const FORWARD = [[34.54115, 49.62690, 1375286396], [34.54023, 49.62515, 1375286397], [34.53924, 49.62345, 1375286394], [34.53822, 49.62172, 1375286395]];
TRANSVERSE.forEach(([lon, lat, id], i) => features.push(`    - { kind: earthwork, name: ${q(`Redoubt ${i + 1}`)}, named: false, aliases: ${q([`transverse redoubt ${i + 1}`])}, lines: [${flat(redoubt([lon, lat], 55))}], text: "One of six redoubts across the clearing between the woods, dug in the days before the battle: a square earthwork about 50 m across, a rampart perhaps 1.5 m high and a ditch no deeper than 2 m, set corner-on to the enemy.", source: "1909 marker, OSM node ${id} (ODbL); Artamonov 2020 pp. 375, 392; Trehubov et al. 2020 (topography.md 2.4)", estimate: true, why: "At the marker set up in 1909 from the plans; not excavated" }`));
// The four forward redoubts were begun on the night of 7-8 July; the two nearest the Swedes were unfinished.
FORWARD.forEach(([lon, lat, id], i) => features.push(`    - { kind: earthwork, name: ${q(`Forward redoubt ${4 - i}`)}, named: false, aliases: ${q(i === 1 ? ['the great redoubt', 'the third redoubt'] : [])}, lines: [${flat(i >= 2 ? redoubt([lon, lat], 45).slice(0, 4) : redoubt([lon, lat], 55))}], from: "1709-07-07T22:00", text: ${q(i >= 2 ? 'One of the four forward redoubts dug at right angles to the line in the night before the battle; this one unfinished when the Swedes came.' : 'One of the four forward redoubts dug at right angles to the line in the night before the battle' + (i === 1 ? ': the "great redoubt" that held Roos up.' : '.'))}, source: "1909 marker, OSM node ${id} (ODbL); Artamonov 2020 p. 378 (topography.md 2.4)", estimate: true, why: "At the marker set up in 1909; drawn from 22:00, when the work began in the dark" }`));
features.push(`    - { kind: earthwork, name: "Yakovtsy posts", named: false, lines: [${flat(redoubt([34.5735, 49.6290], 45))}, ${flat(redoubt([34.5722, 49.6240], 45))}], text: "Two small redoubts on the bluff by Yakovtsy, held by a post of horse and foot over the river road.", source: "Englund 1988 p. 100 via sv Wikipedia; Artamonov 2020 p. 386 (topography.md 2.4)", estimate: true, why: "No source places them; set on the bluff's edge by the village" }`);
features.push(`    - { kind: ditch, name: "Gully", aliases: ["the gully"], lines: [${flat([[34.5620, 49.6318], [34.5650, 49.6310], [34.5695, 49.6300], [34.5700, 49.6280]])}], text: "A gully cut by storm water before the camp's south front, two pikes deep and no wider than a pike's length: it stopped Lewenhaupt's attack on the camp's corner.", source: "Lewenhaupt via Artamonov 2020 p. 398; Artamonov p. 386 (topography.md 2.3)", estimate: true, why: "At the head of today's Yakivchanskyi yar, whose own head the railway cutting has filled; a guess" }`);

// Named ground.
features.push(`    - { kind: hill, name: "Monastery hill", aliases: ["the monastery height", "klosterhöjden"], at: [34.5749, 49.6099], source: "Monastyrska Hora, OSM node 13116747128 (topography.md 2.6, 2.8)" }`);

// ---- Modern works left out of the relief (topography.md 4).
const exG = G.grid();
const half = (m) => Math.max(0, Math.round(m / 2 / G.CELL));
for (const f of geo.filter((f) => f.properties.layer === 'modern')) {
  const k = f.properties.kind;
  if (/^railway-(rail|abandoned|disused)$/.test(k)) for (const l of lines(f)) G.stroke(exG, l, half(60));
  else if (k === 'embankment') for (const l of lines(f)) G.stroke(exG, l, half(50));
  else if (['trunk', 'primary'].includes(k)) for (const l of lines(f)) G.stroke(exG, l, half(30));
  else if (k === 'dam') for (const l of lines(f)) G.stroke(exG, l, half(40));
  else if (/^(pond|reservoir|basin|quarry|landfill|military|levelled-|aeroway-|built-(industrial|construction|garages|railway|brownfield))/.test(k)) { for (const p of polys(f)) G.fill(exG, p, 1); if (/^aeroway-(runway|taxiway|taxilane)$/.test(k)) for (const l of lines(f)) G.stroke(exG, l, half(80)); }
}
// Today's woods on the plateau: GEDTM30 keeps up to 8 m of their canopy.
for (const f of layer('landcover', 'wood')) for (const p of polys(f)) { const g = G.grid(); G.fill(g, p, 1); let n = 0, hi = 0; for (let c = 0; c < g.length; c++) if (g[c]) { n++; if (H[c] > 135) hi++; } if (n && hi / n > 0.5) for (let c = 0; c < g.length; c++) if (g[c]) exG[c] = 1; }
for (const p of G.polygons(exG, 0.05, 15)) excludes.push(`      - { name: "Modern work", polygon: ${flat(p[0])}, source: "OpenStreetMap (ODbL): railways and their cutting across the field, embankments, trunk and main roads, dams, ponds and reservoirs, quarries, landfills, the air base, works and sports grounds, and today's woods on the plateau (notes/osm-features.geojson), on a 20 m grid", why: "Made after 1709, or (the woods) a canopy the bare-earth model keeps; filled in from the ground round it (topography.md 4)" }`);

writeFileSync(here('downloads/geometry.json'), JSON.stringify({ areas, features, excludes }));
// The river as a grid, for units.mjs (a unit standing in the river).
writeFileSync(here('downloads/wet.json'), JSON.stringify({ frame: FRAME, cell: G.CELL, nx: G.NX, ny: G.NY }));
writeFileSync(here('downloads/wet.bin'), Uint8Array.from(riverG));
console.error(`floodplain ${ha(floodG)} ha, woods ${ha(woodG)} ha, wet ${ha(wetG)} ha, orchards ${ha(orchardG)} ha, grain ${ha(grainG)} ha; excludes ${excludes.length}; areas ${areas.length}, features ${features.length}`);

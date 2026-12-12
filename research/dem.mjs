// Today's ground round Poltava, to find heights and sample profiles for
// notes/topography.md, from either of two models:
//  - Copernicus GLO-30 (30 m surface model, what tools/terrain.mjs reads): the
//    tile N49 E034 in ../.terrain-cache/, fetched here if missing (the same
//    file tools/terrain.mjs fetches);
//  - --dtm: GEDTM30 v1.2 (OpenLandMap / OpenGeoHub, Ho et al. 2025, PeerJ
//    13:e19673; CC BY 4.0), a global bare-earth terrain model at 1 arc-second
//    made by machine learning from GLO-30, ALOS AW3D30, ICESat-2 and GEDI with
//    canopy and buildings taken out. The frame's window of it is the grid
//    downloads/topo-dtm.{json,bin} that `fetch-dtm` writes (native cells, no
//    resampling: 1" = 30.9 m north-south, 20.0 m east-west here).
//   node research/dem.mjs at lon,lat [lon,lat ...]          height at each point
//   node research/dem.mjs top lon,lat radius_m [label]       highest cell within radius_m
//   node research/dem.mjs low lon,lat radius_m [label]       lowest cell within radius_m
//   node research/dem.mjs line lon,lat lon,lat [step_m]      heights along a line
//   node research/dem.mjs compare lon,lat [...]              GLO-30 minus GEDTM30 at each point
//   node research/dem.mjs fetch-dtm                          write the GEDTM30 extract
// Add --dtm to at/top/low/line to read GEDTM30 instead of GLO-30.
import { fileURLToPath } from 'node:url';
import { fromFile, fromUrl } from 'geotiff';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const UA = 'battle-map-research/1.0';
export const kx = 111320 * Math.cos((49.62 * Math.PI) / 180), ky = 111230;
const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const cache = here('../.terrain-cache/');
// The ground's frame: Poltava, the battlefield, Pushkarivka, Petrivka and the
// Vorskla floodplain, with a margin (notes/topography.md, "The view").
export const FRAME = { w: 34.42, e: 34.66, s: 49.54, n: 49.72 };
const DTM_URL = 'https://s3.opengeohub.org/global/dtm/v1.2/gedtm_rf_m_30m_s_20060101_20151231_go_epsg.4326.3855_v1.2.tif';

let glo;
async function gloTile() {
  if (glo) return glo;
  const name = 'Copernicus_DSM_COG_10_N49_00_E034_00_DEM', file = `${cache}${name}.tif`;
  if (!existsSync(file)) {
    mkdirSync(cache, { recursive: true });
    const url = `https://copernicus-dem-30m.s3.amazonaws.com/${name}/${name}.tif`;
    console.error(`downloading ${url}`);
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  const img = await (await fromFile(file)).getImage();
  const [w0, , , n0] = img.getBoundingBox(), [rx, ry] = img.getResolution();
  return (glo = { w0, n0, rx, ry, W: img.getWidth(), data: await img.readRasters({ interleave: true }) });
}
let dtm;
function dtmGrid() {
  if (dtm) return dtm;
  const meta = JSON.parse(readFileSync(here('downloads/topo-dtm.json'), 'utf8'));
  const buf = readFileSync(here('downloads/topo-dtm.bin'));
  return (dtm = { ...meta, data: new Float32Array(buf.buffer, buf.byteOffset, buf.length / 4) });
}
export async function height(lon, lat, model = 'glo') {
  if (model === 'dtm') {
    const g = dtmGrid(), i = Math.floor(((lon - g.w) / (g.e - g.w)) * g.nx), j = Math.floor(((g.n - lat) / (g.n - g.s)) * g.ny);
    if (i < 0 || j < 0 || i >= g.nx || j >= g.ny) throw new Error(`${lon},${lat} is outside the GEDTM30 extract`);
    return g.data[j * g.nx + i];
  }
  const t = await gloTile(), i = Math.floor((lon - t.w0) / t.rx), j = Math.floor((lat - t.n0) / t.ry);
  return t.data[j * t.W + i];
}

// The frame's window of the global COG, by HTTP range requests, cell for cell.
async function fetchDtm() {
  const tiff = await fromUrl(DTM_URL, { headers: { 'User-Agent': UA }, allowFullFile: false, blockSize: 1 << 16 });
  const img = await tiff.getImage(0);
  const [x0, , , y1] = img.getBoundingBox(), [rx, ry] = img.getResolution();   // ry < 0
  const px0 = Math.floor((FRAME.w - x0) / rx), px1 = Math.ceil((FRAME.e - x0) / rx);
  const py0 = Math.floor((y1 - FRAME.n) / -ry), py1 = Math.ceil((y1 - FRAME.s) / -ry);
  const nx = px1 - px0, ny = py1 - py0;
  console.error(`GEDTM30: reading ${nx} x ${ny} cells of ${(rx * 3600).toFixed(3)}"`);
  const out = new Float32Array(nx * ny);
  for (let r = py0; r < py1; r += 128) {
    const r1 = Math.min(py1, r + 128);
    for (let tries = 1; ; tries++) {
      try { const [strip] = await img.readRasters({ window: [px0, r, px1, r1] }); out.set(strip, (r - py0) * nx); break; }
      catch (err) { if (tries >= 5) throw err; console.error(`GEDTM30: rows ${r}-${r1} failed (${err.cause?.code ?? err.message}), retry ${tries}`); await new Promise((ok) => setTimeout(ok, 5000 * tries)); }
    }
  }
  const nodata = Number(img.getGDALNoData() ?? 3.4e38);
  let bad = 0;
  for (let k = 0; k < out.length; k++) if (!(out[k] > -100 && out[k] < 1e4) || out[k] === nodata) { out[k] = NaN; bad++; }
  const r8 = (v) => +v.toFixed(8);
  const meta = { w: r8(x0 + px0 * rx), e: r8(x0 + px1 * rx), n: r8(y1 + py0 * ry), s: r8(y1 + py1 * ry), nx, ny,
    cell_arcsec: +(rx * 3600).toFixed(4), nodata_cells: bad, source: DTM_URL,
    licence: 'CC BY 4.0; Ho, Hengl et al. (2025), GEDTM30, PeerJ 13:e19673, doi:10.5281/zenodo.15689805' };
  writeFileSync(here('downloads/topo-dtm.bin'), Buffer.from(out.buffer));
  writeFileSync(here('downloads/topo-dtm.json'), JSON.stringify(meta));
  console.log('downloads/topo-dtm.bin', JSON.stringify(meta));
}

const ll = (s) => s.split(',').map(Number);
async function main() {
  const args = process.argv.slice(2), model = args.includes('--dtm') ? 'dtm' : 'glo';
  const [cmd, ...rest] = args.filter((a) => a !== '--dtm');
  const r1 = (v) => Math.round(v * 10) / 10;
  if (cmd === 'fetch-dtm') return fetchDtm();
  if (cmd === 'at') for (const p of rest) { const [lo, la] = ll(p); console.log(p, r1(await height(lo, la, model))); }
  else if (cmd === 'compare') for (const p of rest) { const [lo, la] = ll(p); const g = await height(lo, la), d = await height(lo, la, 'dtm'); console.log(p, 'GLO', r1(g), 'DTM', r1(d), 'diff', r1(g - d)); }
  else if (cmd === 'top' || cmd === 'low') {
    const [lo, la] = ll(rest[0]), R = Number(rest[1]), st = 15;
    let best = null;
    for (let dy = -R; dy <= R; dy += st) for (let dx = -R; dx <= R; dx += st) {
      if (dx * dx + dy * dy > R * R) continue;
      const p = [lo + dx / kx, la + dy / ky], z = await height(p[0], p[1], model);
      if (!Number.isFinite(z)) continue;
      if (!best || (cmd === 'top' ? z > best.z : z < best.z)) best = { z, p };
    }
    console.log(rest[2] ?? '', cmd, best.p.map((v) => v.toFixed(5)).join(','), r1(best.z));
  } else if (cmd === 'line') {
    const [a, b] = [ll(rest[0]), ll(rest[1])], st = Number(rest[2] ?? 100);
    const L = Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky), N = Math.max(1, Math.round(L / st));
    for (let k = 0; k <= N; k++) { const t = k / N, p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; console.log(Math.round(t * L), p.map((v) => v.toFixed(5)).join(','), r1(await height(p[0], p[1], model))); }
  } else console.error('usage: see the header of research/dem.mjs');
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();

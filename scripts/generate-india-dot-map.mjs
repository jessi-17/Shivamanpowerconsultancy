#!/usr/bin/env node
/**
 * Generates src/components/own/indiaDotMap.data.ts — the dot-matrix India map
 * used by <IndiaNetworkMap />.
 *
 * Source data: Natural Earth (public domain), https://www.naturalearthdata.com
 *   - Country outline: ne_10m_admin_0_countries_ind  (India's official boundary,
 *     incl. all of J&K and Ladakh — required for maps shown in India)
 *   - States/UTs:      ne_50m_admin_1_states_provinces
 *
 * Usage (download both files first):
 *   curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries_ind.geojson
 *   curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_1_states_provinces.geojson
 *   node scripts/generate-india-dot-map.mjs <countries_ind.geojson> <admin1.geojson>
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [countryFile, admin1File] = process.argv.slice(2);
if (!countryFile || !admin1File) {
  console.error("usage: node scripts/generate-india-dot-map.mjs <countries_ind.geojson> <admin1.geojson>");
  process.exit(1);
}

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/components/own/indiaDotMap.data.ts");

// ---- Layout -----------------------------------------------------------------
const MAP_W = 520; // width of India in viewBox units
const PAD = 12; // padding around India inside the viewBox
const COLS = 62; // dots across the widest point — controls density
const HQ = { name: "Nakodar", lon: 75.4741, lat: 31.1277 };

// ---- Geometry helpers ----------------------------------------------------------
const toPolys = (g) => (g.type === "Polygon" ? [g.coordinates] : g.coordinates);

function inRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const inPoly = (x, y, poly) => inRing(x, y, poly[0]) && !poly.slice(1).some((h) => inRing(x, y, h));
const inPolys = (x, y, polys) => polys.some((p) => inPoly(x, y, p));

// Web-Mercator — the projection people are used to seeing India in.
const RAD = Math.PI / 180;
const mx = (lon) => lon * RAD;
const my = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2));
const invLat = (y) => (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / RAD;

// ---- Load data -------------------------------------------------------------------
const country = JSON.parse(fs.readFileSync(countryFile, "utf8")).features.find((f) => f.properties.ADM0_A3 === "IND");
if (!country) throw new Error("IND not found in country file");
const indiaPolys = toPolys(country.geometry);

const states = JSON.parse(fs.readFileSync(admin1File, "utf8"))
  .features.filter((f) => f.properties.adm0_a3 === "IND")
  .map((f) => ({ name: f.properties.name, polys: toPolys(f.geometry) }));

// Bounding box in projected space
let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
for (const poly of indiaPolys)
  for (const [lon, lat] of poly[0]) {
    minX = Math.min(minX, mx(lon)); maxX = Math.max(maxX, mx(lon));
    minY = Math.min(minY, my(lat)); maxY = Math.max(maxY, my(lat));
  }
const scale = MAP_W / (maxX - minX);
const VB_W = Math.round(MAP_W + PAD * 2);
const VB_H = Math.round((maxY - minY) * scale + PAD * 2);
const project = (lon, lat) => [PAD + (mx(lon) - minX) * scale, PAD + (maxY - my(lat)) * scale];
const unproject = (x, y) => [(minX + (x - PAD) / scale) / RAD, invLat(maxY - (y - PAD) / scale)];

// ---- Hex grid -----------------------------------------------------------------------
const S = MAP_W / COLS; // horizontal spacing
const RH = (S * Math.sqrt(3)) / 2; // row height
const dots = new Map(); // key "col,row" -> { x, y, state }
const key = (c, r) => `${c},${r}`;
const nodeXY = (c, r) => [PAD + c * S + (r % 2 ? S / 2 : 0), PAD + r * RH];

const stateAt = (lon, lat) => states.find((s) => inPolys(lon, lat, s.polys))?.name ?? null;

for (let r = 0; PAD + r * RH <= VB_H - PAD + 0.01; r++) {
  for (let c = -1; PAD + c * S <= VB_W - PAD + 0.01; c++) {
    const [x, y] = nodeXY(c, r);
    const [lon, lat] = unproject(x, y);
    if (!inPolys(lon, lat, indiaPolys)) continue;
    dots.set(key(c, r), { x, y, state: stateAt(lon, lat) });
  }
}

// Nearest grid node to a projected point
function nearestNode(x, y) {
  const r = Math.round((y - PAD) / RH);
  const c = Math.round((x - PAD - (r % 2 ? S / 2 : 0)) / S);
  return [c, r];
}

// Polygon centroid (area-weighted, outer ring), in lon/lat
function ringCentroid(ring) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const f = ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
    a += f; cx += (ring[j][0] + ring[i][0]) * f; cy += (ring[j][1] + ring[i][1]) * f;
  }
  if (Math.abs(a) < 1e-12) return ring[0];
  return [cx / (3 * a), cy / (3 * a)];
}

// Islands and other polygons too small to catch a grid dot still get one
// (Andaman & Nicobar, Lakshadweep, small enclaves).
for (const poly of indiaPolys) {
  const hit = [...dots.values()].some((d) => {
    const [lon, lat] = unproject(d.x, d.y);
    return inPoly(lon, lat, poly);
  });
  if (hit) continue;
  const [lon, lat] = ringCentroid(poly[0]);
  const [px, py] = project(lon, lat);
  const [c, r] = nearestNode(px, py);
  if (!dots.has(key(c, r))) {
    const [x, y] = nodeXY(c, r);
    dots.set(key(c, r), { x, y, state: stateAt(lon, lat) });
  }
}

// Every state/UT gets at least one dot (Delhi, Chandigarh, Goa, Puducherry…)
for (const s of states) {
  if ([...dots.values()].some((d) => d.state === s.name)) continue;
  const biggest = s.polys.reduce((a, b) => (b[0].length > a[0].length ? b : a));
  const [lon, lat] = ringCentroid(biggest[0]);
  const [px, py] = project(lon, lat);
  const [c, r] = nearestNode(px, py);
  const [x, y] = nodeXY(c, r);
  dots.set(key(c, r), { x, y, state: s.name });
}

// Land inside India's official outline that the state layer doesn't cover (PoK,
// Gilgit-Baltistan, Aksai Chin, coastline mismatches) joins its nearest state —
// so J&K and Ladakh light up with their full official extent.
{
  const assigned = [...dots.values()].filter((d) => d.state);
  for (const d of dots.values()) {
    if (d.state) continue;
    d.state = assigned.reduce((a, b) => (Math.hypot(b.x - d.x, b.y - d.y) < Math.hypot(a.x - d.x, a.y - d.y) ? b : a)).state;
  }
}

// ---- Anchors: the dot of each state closest to its mean position ----------------------
const byState = new Map();
for (const d of dots.values()) {
  const k = d.state ?? "";
  if (!byState.has(k)) byState.set(k, []);
  byState.get(k).push(d);
}
const anchors = {};
for (const [name, list] of byState) {
  if (!name) continue;
  const ax = list.reduce((s, d) => s + d.x, 0) / list.length;
  const ay = list.reduce((s, d) => s + d.y, 0) / list.length;
  const best = list.reduce((a, b) => (Math.hypot(b.x - ax, b.y - ay) < Math.hypot(a.x - ax, a.y - ay) ? b : a));
  anchors[name] = [+best.x.toFixed(1), +best.y.toFixed(1)];
}

// ---- Emit -------------------------------------------------------------------------------
// Each dot is a zero-length subpath; rendered with a round line cap it becomes a circle.
const toPath = (list) =>
  list
    .sort((a, b) => a.y - b.y || a.x - b.x)
    .map((d) => `M${d.x.toFixed(1)} ${d.y.toFixed(1)}h0`)
    .join("");

const stateDots = {};
for (const [name, list] of [...byState].sort(([a], [b]) => a.localeCompare(b))) stateDots[name || "_unassigned"] = toPath(list);

const [hx, hy] = project(HQ.lon, HQ.lat);

const out = `/* AUTO-GENERATED by scripts/generate-india-dot-map.mjs — do not edit by hand.
 * Dot-matrix map of India (official boundary) from Natural Earth (public domain).
 * Each state's dots are one SVG path of zero-length segments; draw with
 * strokeLinecap="round" and strokeWidth = dot diameter.
 */

export const INDIA_VIEWBOX = { width: ${VB_W}, height: ${VB_H} } as const;

/** Spacing between neighbouring dots, in viewBox units. */
export const INDIA_DOT_SPACING = ${S.toFixed(2)};

/** Nakodar head office, projected into the same viewBox. */
export const INDIA_HQ: [number, number] = [${hx.toFixed(1)}, ${hy.toFixed(1)}];

/** Dots per state/UT, keyed by Natural Earth name. "_unassigned" = land not matched to a state. */
export const INDIA_STATE_DOTS: Record<string, string> = ${JSON.stringify(stateDots, null, 2)};

/** One representative dot per state/UT — used for arcs and labels. */
export const INDIA_STATE_ANCHORS: Record<string, [number, number]> = ${JSON.stringify(anchors)};
`;
fs.writeFileSync(OUT, out);
console.log(`wrote ${OUT}`);
console.log(`viewBox ${VB_W}x${VB_H}, ${dots.size} dots, ${Object.keys(anchors).length} states, ${(out.length / 1024).toFixed(1)} KB`);
console.log("dots per state:", Object.fromEntries([...byState].map(([k, v]) => [k || "_unassigned", v.length])));

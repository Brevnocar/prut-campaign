import { readFileSync, writeFileSync } from 'node:fs';

// Region of the Prut–Danube theatre, roughly 22°–35.6° E, 43°–50.6° N.
const BBOX = { minLon: 22.0, maxLon: 35.6, minLat: 43.0, maxLat: 50.6 };
const WIDTH = 1200;
const HEIGHT = 860;
const PAD = 34;
const MID_LAT = (BBOX.minLat + BBOX.maxLat) / 2;
const KX = Math.cos((MID_LAT * Math.PI) / 180);

const spanX = (BBOX.maxLon - BBOX.minLon) * KX;
const spanY = BBOX.maxLat - BBOX.minLat;
const scale = Math.min((WIDTH - PAD * 2) / spanX, (HEIGHT - PAD * 2) / spanY);
const offsetX = (WIDTH - spanX * scale) / 2;
const offsetY = (HEIGHT - spanY * scale) / 2;

function project(lon, lat) {
  return [
    +(offsetX + (lon - BBOX.minLon) * KX * scale).toFixed(2),
    +(offsetY + (BBOX.maxLat - lat) * scale).toFixed(2),
  ];
}

function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const sq = tolerance * tolerance;
  const sqDistToSegment = (p, a, b) => {
    let x = a[0], y = a[1];
    let dx = b[0] - x, dy = b[1] - y;
    if (dx !== 0 || dy !== 0) {
      const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
      if (t > 1) { x = b[0]; y = b[1]; } else if (t > 0) { x += dx * t; y += dy * t; }
    }
    dx = p[0] - x; dy = p[1] - y;
    return dx * dx + dy * dy;
  };
  const sqSegDist = (p, a, b) => sqDistToSegment(p, a, b);
  const out = [points[0]];
  const recurse = (first, last) => {
    let maxSq = 0, idx = 0;
    for (let i = first + 1; i < last; i++) {
      const d = sqSegDist(points[i], points[first], points[last]);
      if (d > maxSq) { maxSq = d; idx = i; }
    }
    if (maxSq > sq && idx) {
      recurse(first, idx);
      out.push(points[idx]);
      recurse(idx, last);
    }
  };
  recurse(0, points.length - 1);
  out.push(points[points.length - 1]);
  return out;
}

function round(points) {
  return points.map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
}

function pathFrom(points, close = false) {
  const p = round(points).map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join('');
  return p + (close ? 'Z' : '');
}

// Clip a line to the bbox, returning one or more pieces.
function clipLine(line) {
  const inside = ([x, y]) => x >= BBOX.minLon && x <= BBOX.maxLon && y >= BBOX.minLat && y <= BBOX.maxLat;
  const pieces = [];
  let current = [];
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1];
    const ia = inside(a), ib = inside(b);
    if (ia) current.push(a);
    if (ia !== ib) {
      // param intersection with bbox (sample along segment, robust enough)
      let t0 = 0, t1 = 1;
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const tests = [
        [-dx, a[0] - BBOX.minLon], [dx, BBOX.maxLon - a[0]],
        [-dy, a[1] - BBOX.minLat], [dy, BBOX.maxLat - a[1]],
      ];
      let ok = true;
      for (const [p, q] of tests) {
        if (p === 0) { if (q < 0) { ok = false; break; } }
        else {
          const r = q / p;
          if (p < 0) { if (r > t1) { ok = false; break; } if (r > t0) t0 = r; }
          else { if (r < t0) { ok = false; break; } if (r < t1) t1 = r; }
        }
      }
      if (ok && t0 <= t1) {
        const pt = [a[0] + dx * t0, a[1] + dy * t0];
        if (ia) { current.push(pt); pieces.push(current); current = []; }
        else { current = [pt]; }
      } else if (ia) { pieces.push(current); current = []; }
    }
  }
  if (current.length) pieces.push(current);
  return pieces.filter((p) => p.length > 1);
}

function clipRing(ring) {
  const edges = [
    { inside: (p) => p[0] >= BBOX.minLon, intersect: (a, b) => { const t = (BBOX.minLon - a[0]) / (b[0] - a[0]); return [BBOX.minLon, a[1] + t * (b[1] - a[1])]; } },
    { inside: (p) => p[0] <= BBOX.maxLon, intersect: (a, b) => { const t = (BBOX.maxLon - a[0]) / (b[0] - a[0]); return [BBOX.maxLon, a[1] + t * (b[1] - a[1])]; } },
    { inside: (p) => p[1] >= BBOX.minLat, intersect: (a, b) => { const t = (BBOX.minLat - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), BBOX.minLat]; } },
    { inside: (p) => p[1] <= BBOX.maxLat, intersect: (a, b) => { const t = (BBOX.maxLat - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), BBOX.maxLat]; } },
  ];
  let output = ring;
  for (const edge of edges) {
    const input = output;
    output = [];
    if (!input.length) break;
    let prev = input[input.length - 1];
    for (const cur of input) {
      const curIn = edge.inside(cur), prevIn = edge.inside(prev);
      if (curIn) {
        if (!prevIn) output.push(edge.intersect(prev, cur));
        output.push(cur);
      } else if (prevIn) {
        output.push(edge.intersect(prev, cur));
      }
      prev = cur;
    }
  }
  return output;
}

const land = JSON.parse(readFileSync('scripts/geo/land10.geojson', 'utf8'));
const rivers = JSON.parse(readFileSync('scripts/geo/rivers10.geojson', 'utf8'));
const lakes = JSON.parse(readFileSync('scripts/geo/lakes.geojson', 'utf8'));

function allRings(geometry) {
  if (geometry.type === 'Polygon') return geometry.coordinates;
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
  return [];
}

function allLines(geometry) {
  if (geometry.type === 'LineString') return [geometry.coordinates];
  if (geometry.type === 'MultiLineString') return geometry.coordinates;
  return [];
}

const bboxHit = (coords) => {
  let minx = 999, miny = 999, maxx = -999, maxy = -999;
  const walk = (a) => {
    if (typeof a[0] === 'number') {
      minx = Math.min(minx, a[0]); maxx = Math.max(maxx, a[0]);
      miny = Math.min(miny, a[1]); maxy = Math.max(maxy, a[1]);
    } else for (const x of a) walk(x);
  };
  walk(coords);
  return maxx > BBOX.minLon - 1 && minx < BBOX.maxLon + 1 && maxy > BBOX.minLat - 1 && miny < BBOX.maxLat + 1;
};

const landPaths = [];
for (const f of land.features) {
  if (!bboxHit(f.geometry.coordinates)) continue;
  for (const ring of allRings(f.geometry)) {
    if (!bboxHit(ring)) continue;
    const clipped = clipRing(ring);
    if (clipped.length < 3) continue;
    const projected = clipped.map(([lon, lat]) => project(lon, lat));
    const simplified = simplify(projected, 0.55);
    if (simplified.length < 3) continue;
    const d = pathFrom(simplified, true);
    if (d.length > 18) landPaths.push(d);
  }
}

const lakePaths = [];
for (const f of lakes.features) {
  if (!bboxHit(f.geometry.coordinates)) continue;
  for (const ring of allRings(f.geometry)) {
    if (!bboxHit(ring)) continue;
    const clipped = clipRing(ring);
    if (clipped.length < 3) continue;
    const simplified = simplify(clipped.map(([lon, lat]) => project(lon, lat)), 0.4);
    if (simplified.length < 3) continue;
    lakePaths.push(pathFrom(simplified, true));
  }
}

const riverFeatures = [];
const seen = new Set();
for (const f of rivers.features) {
  if (!bboxHit(f.geometry.coordinates)) continue;
  const name = f.properties.name || 'River';
  const rank = f.properties.scalerank ?? 9;
  for (const line of allLines(f.geometry)) {
    for (const piece of clipLine(line)) {
      const projected = piece.map(([lon, lat]) => project(lon, lat));
      const simplified = simplify(projected, 0.4);
      if (simplified.length < 2) continue;
      const d = pathFrom(simplified);
      const key = name + d.slice(0, 60);
      if (seen.has(key)) continue;
      seen.add(key);
      riverFeatures.push({ name, rank, d });
    }
  }
}

const out = `// AUTO-GENERATED by scripts/build-geo.mjs from Natural Earth 1:10m data.
// Public domain: Natural Earth, naturalearthdata.com. Do not edit by hand.
export const MAP_WIDTH = ${WIDTH};
export const MAP_HEIGHT = ${HEIGHT};
export const MAP_BBOX = ${JSON.stringify(BBOX)} as const;
export const MAP_PROJECTION = { kx: ${+KX.toFixed(6)}, scale: ${+scale.toFixed(4)}, offsetX: ${+offsetX.toFixed(2)}, offsetY: ${+offsetY.toFixed(2)} } as const;

export const LAND_PATHS: string[] = ${JSON.stringify(landPaths, null, 0)};

export const LAKE_PATHS: string[] = ${JSON.stringify(lakePaths, null, 0)};

export type RiverPath = { name: string; rank: number; d: string };
export const RIVER_PATHS: RiverPath[] = ${JSON.stringify(riverFeatures, null, 0)};
`;

writeFileSync('src/data/geography.ts', out, 'utf8');
console.log('land', landPaths.length, 'lakes', lakePaths.length, 'rivers', riverFeatures.length);
console.log('project test Soroca', project(28.3, 48.15), 'Stanilesti', project(28.15, 46.62), 'Braila', project(27.97, 45.27));
console.log('bytes', out.length);
